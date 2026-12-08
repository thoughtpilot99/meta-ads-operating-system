import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
let failures=0;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(['node_modules','.meta-os','.git'].includes(e.name))continue;const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.js')){const r=spawnSync(process.execPath,['--check',p],{encoding:'utf8'});if(r.status){console.error(r.stderr);failures++;}}else if(e.name==='SKILL.md'){const t=fs.readFileSync(p,'utf8');if(!/^---\r?\nname: .+\r?\ndescription: .+/m.test(t)){console.error('Missing skill metadata',p);failures++;}}}}
walk('.');if(failures)process.exitCode=1;else console.log('Syntax and skill metadata checks passed.');
