import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import {demo} from '../src/demo.js';
import {read} from '../src/core.js';
test('complete offline demo generates usable assets and checked metrics',async()=>{const root=fs.mkdtempSync(path.join(os.tmpdir(),'meta-demo-'));try{await demo(root);const a=read(root,'analysis.json');assert.equal(a.campaigns[0].costPerQualified,500);assert.equal(a.campaigns[1].costPerQualified,400/6);assert.equal(a.campaigns[0].cpl,5);assert.equal(a.campaigns[1].cpl,20);for(const h of [1080,1350]){const m=await sharp(path.join(root,'creatives',`workflow-${h}.png`)).metadata();assert.equal(m.width,1080);assert.equal(m.height,h);}assert.match(fs.readFileSync(path.join(root,'report.html'),'utf8'),/Example|DEMO/);}finally{fs.rmSync(root,{recursive:true,force:true});}});
