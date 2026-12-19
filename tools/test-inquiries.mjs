// Node 24. Exercise the handler with in-memory requests. Never use a real endpoint.
import assert from 'node:assert/strict';
import {POST} from '../src/app/api/inquiries/route.ts';

const origin='https://supplier.example';
const endpoint='https://flow.zoho.com/unused-test-address';
process.env.ZOHO_FLOW_INQUIRY_URL=endpoint;
delete process.env.NEXT_PUBLIC_ZOHO_INQUIRY_ENABLED;
let calls=0;
let sent;
let behavior='accept';
globalThis.fetch=async (url,options)=>{
  calls++;
  assert.equal(String(url),endpoint);
  assert.equal(options.redirect,'error');
  sent=JSON.parse(options.body);
  if(behavior==='timeout')throw Error('timeout');
  if(behavior==='error')return Response.json({status:'error'});
  if(behavior==='rejected')return new Response(null,{status:403});
  return Response.json({success:true});
};
const item={id:crypto.randomUUID(),consent:true,email:'buyer@example.invalid',name:'Test Buyer',
  company:'Example',phone:'',draft:'Request for supplier documents'};
async function submit(change={},headers={}){
  const body=JSON.stringify({...item,...change});
  const req=new Request(origin+'/api/inquiries',{method:'POST',body,headers:{
    origin,'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(body)),...headers}});
  const res=await POST(req);
  assert.equal(await res.text(),'');
  return res.status;
}
assert.equal(await submit(),503);
process.env.NEXT_PUBLIC_ZOHO_INQUIRY_ENABLED='true';
assert.equal(await submit({consent:false}),400);
assert.equal(await submit({phone:'1'.repeat(31)}),400);
assert.equal(await submit({company:'A'.repeat(201)}),400);
assert.equal(await submit({name:'B'.repeat(81)}),400);
assert.equal(await submit({email:'a'.repeat(90)+'@example.invalid'}),400);
assert.equal(await submit({}, {origin:'https://other.example'}),403);
assert.equal(await submit({}, {'Content-Length':'25000'}),413);
assert.equal(calls,0);
assert.deepEqual(await Promise.all([submit(),submit()]),[202,202]);
assert.equal(await submit(),202);
assert.equal(calls,1);
assert.equal(sent.inquiry_id,item.id);
assert.equal(sent.lead.Last_Name,item.name);
assert.ok(sent.lead.Description.includes(item.id));
assert.deepEqual(Object.keys(sent.lead).sort(),['Company','Description','Email','Last_Name']);
for(behavior of ['timeout','error','rejected']){
  assert.equal(await submit({id:crypto.randomUUID()}),502);
}
behavior='accept';
assert.equal(await submit({id:crypto.randomUUID(),name:'',company:'',phone:'123'}),202);
assert.equal(sent.lead.Last_Name,'Website buyer');
assert.equal(sent.lead.Phone,'123');
assert.equal(calls,5);
console.log('PASS · 5 simulated webhook calls · 0 external requests');
