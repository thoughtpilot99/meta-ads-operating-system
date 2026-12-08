#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {defaultConfig,read,write,assert,validateConfig,normalizeAds,normalizeCRM,analyze,validatePlan,action} from '../src/core.js';
import {parseCSV,mapRows,fetchHubspot} from '../src/integrations.js';
import {render,report} from '../src/output.js';
import {demo} from '../src/demo.js';
const [command,...rest]=process.argv.slice(2),args={};
for(let i=0;i<rest.length;i++){assert(rest[i].startsWith('--')&&rest[i+1]&&!rest[i+1].startsWith('--'),'Options require --name value');args[rest[i].slice(2)]=rest[++i];}
const root=path.resolve(args.workspace||'.meta-os');
const file=()=>{assert(args.file,'--file required');return JSON.parse(fs.readFileSync(args.file,'utf8'));};
try{let result;
if(command==='init'){assert(!fs.existsSync(path.join(root,'config.json')),'Workspace already initialized');result=write(root,'config.json',defaultConfig);}
else if(command==='demo'){assert(!fs.existsSync(root)||fs.readdirSync(root).length===0,'Demo requires a new empty workspace');result=await demo(root);}
else if(command==='doctor'){let config='missing';try{validateConfig(read(root,'config.json'));config='valid';}catch(e){config=e.message;}result={node:process.version,workspace:root,config,meta:'Authenticate through Claude Code /mcp; inspect discovered tools before use',hubspotTokenConfigured:!!process.env.HUBSPOT_ACCESS_TOKEN,liveVerification:'Not verified; no live Meta account tested'};}
else if(command==='import'){assert(['ads','crm'].includes(args.type),'--type ads|crm required');assert(args.file,'--file required');let rows=parseCSV(fs.readFileSync(args.file,'utf8'));if(args.mapping)rows=mapRows(rows,JSON.parse(fs.readFileSync(args.mapping,'utf8')));const c=validateConfig(read(root,'config.json'));const data=args.type==='ads'?normalizeAds(rows,c):normalizeCRM(rows);assert(data.length,'Import contains no records');result={file:write(root,args.type+'.json',data),records:data.length,mode:'Replace snapshot, deduplicate identical rows'};}
else if(command==='analyze'){const c=validateConfig(read(root,'config.json'));let crm=null;try{crm=read(root,'crm.json');}catch(e){if(e.code!=='ENOENT')throw e;}result=analyze(read(root,'ads.json'),crm,c,{from:args.from,to:args.to});write(root,'analysis.json',result);}
else if(command==='plan'){const p=validatePlan(file(),validateConfig(read(root,'config.json')));result=write(root,'plan.json',p);}
else if(command==='render'){result=await render(root,validatePlan(read(root,'plan.json'),validateConfig(read(root,'config.json'))),read(root,'config.json'));}
else if(command==='report'){result=report(root,read(root,'analysis.json'));}
else if(command==='hubspot'){assert(process.env.HUBSPOT_ACCESS_TOKEN,'Set HUBSPOT_ACCESS_TOKEN privately');const data=await fetchHubspot({token:process.env.HUBSPOT_ACCESS_TOKEN});result={file:write(root,'hubspot-raw.json',data),note:'Map raw HubSpot properties to CRM schema before analysis. Pipeline definitions and campaign attribution are account-specific.'};}
else if(command==='action'){const data=args.file?file():undefined;result=action(root,args.stage,{payload:args.stage==='prepare'?data:undefined,id:args.id,approvalHash:args.hash,result:args.stage!=='prepare'?data:undefined});}
else result={usage:'node bin/meta.js <init|demo|doctor|import|analyze|plan|render|report|hubspot|action> --workspace <path>',note:'Live Meta operations are performed by Claude through discovered MCP tools. CLI actions record approval and results only.'};
console.log(JSON.stringify(result,null,2));}catch(e){console.error('Error: '+e.message);process.exitCode=1;}
