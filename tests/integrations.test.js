import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCSV, mapRows, fetchHubspot } from '../src/integrations.js';

test('CSV handles BOM, commas, escaped quotes, multiline fields, and CRLF', () => {
  assert.deepEqual(parseCSV('\uFEFFid,text\r\n1,"a,b"\r\n2,"say ""yes""\nnow"\r\n'), [{id:'1',text:'a,b'}, {id:'2',text:'say "yes"\nnow'}]);
});
test('CSV rejects malformed structure', () => {
  for (const csv of ['a,a\n1,2', 'a,b\n1', 'a,b\n1,2,3', 'a,b\n1,"x', 'a,b\n1,"x"z', 'a,\n1,2']) assert.throws(() => parseCSV(csv));
});
test('mapping preserves IDs and rejects missing columns', () => {
  assert.deepEqual(mapRows([{'Campaign ID':'001',Stage:'qualified'}], {campaign_id:'Campaign ID', stage:'Stage'})[0].campaign_id, '001');
  assert.throws(() => mapRows([{id:'1'}],{campaign_id:'missing'}));
});
const response = (body, status = 200, retry = null) => ({ok:status === 200,status,headers:{get:()=>retry},json:async()=>body});
test('HubSpot paginates and requests contacts and deals with read-only headers', async () => {
  const calls=[];
  const result = await fetchHubspot({token:'private',fetchImpl:async(url, opts)=>{
    calls.push(String(url)); assert.equal(opts.method,'GET'); assert.equal(opts.redirect,'error');
    assert.equal(opts.headers.Authorization,'Bearer private');
    if (url.pathname.endsWith('deals')) return response({results:[{id:'d',properties:{dealstage:'qualified'}}]});
    return response({results:[{id:url.searchParams.get('after') || 'first',properties:{}}], ...(url.searchParams.has('after') ? {} : {paging:{next:{after:'second',link:'https://evil.example'}}})});
  }});
  assert.equal(result.contacts.length,2); assert.equal(result.deals.length,1);
  assert.equal(calls.length,3); assert.ok(calls.every(x=>x.startsWith('https://api.hubapi.com/')));
});
test('bounded rate-limit retries respect delay cap', async () => {
  let count=0; const delays=[];
  const result=await fetchHubspot({token:'private',sleep:async ms=>delays.push(ms),fetchImpl:async()=>++count === 1 ? response({},429,'90') : response({results:[]})});
  assert.deepEqual(delays,[30000]); assert.deepEqual(result.contacts,[]);
});
test('auth and network errors do not expose secrets or response bodies', async () => {
  await assert.rejects(fetchHubspot({token:'secret',fetchImpl:async()=>response({message:'secret'},401)}),e=>!e.message.includes('secret') && e.message.includes('401'));
  let count=0;
  await assert.rejects(fetchHubspot({token:'secret',maxRetries:2,sleep:async()=>{},fetchImpl:async()=>{count++;throw new Error('secret');}}),/connection failed/);
  assert.equal(count,3);
});
test('rejects incomplete export, repeated cursors, and unsafe live origin', async () => {
  await assert.rejects(fetchHubspot({token:'x',baseUrl:'http://api.hubapi.com'}),/HTTPS/);
  await assert.rejects(fetchHubspot({token:'x',baseUrl:'https://evil.example'}),/api.hubapi.com/);
  const fetchImpl=async()=>response({results:[],paging:{next:{after:'same'}}});
  await assert.rejects(fetchHubspot({token:'x',fetchImpl,maxPages:1}),/incomplete/);
  await assert.rejects(fetchHubspot({token:'x',fetchImpl}),/repeated/);
});
