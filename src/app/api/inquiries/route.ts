import { z } from 'zod';

const inquiry = z.object({
  email:z.string().trim().email().max(100),
  name:z.string().trim().max(80),
  company:z.string().trim().max(200),
  phone:z.string().trim().max(30),
  draft:z.string().trim().min(5).max(5000),
  consent:z.literal(true),
  id:z.string().uuid(),
}).strict();

// A single warm instance can suppress rapid double clicks. The receiving
// flow must deduplicate by inquiry ID across instances and cold starts.
const recent = new Map<string, {until:number; result:Promise<number>}>();
const reply = (status:number)=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});

async function forward(endpoint:URL, item:z.infer<typeof inquiry>) {
  const {email,name,phone,company,draft,id}=item;
  const fields={
    Email:email,
    Last_Name:name || (company.length<=80 && company) || 'Website buyer',
    ...(phone ? {Phone:phone} : {}),
    ...(company ? {Company:company} : {}),
    Description:'Alvokor website inquiry · '+id+'\n'+draft,
  };
  try {
    const result=await fetch(endpoint,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({inquiry_id:id,lead:fields}),
    });
    if(!result.ok)return 502;
    // A webhook receipt does not establish that a Lead was created.
    if(result.headers.get('content-type')?.includes('application/json')){
      const receipt=await result.json();
      if(receipt?.error||receipt?.success===false||['failure','error','failed'].includes(String(receipt?.status).toLowerCase()))return 502;
    }
    return 202;
  } catch {return 502}
}

export async function POST(req:Request) {
  const url=process.env.ZOHO_FLOW_INQUIRY_URL;
  if(!url||process.env.NEXT_PUBLIC_ZOHO_INQUIRY_ENABLED!=='true')return reply(503);
  let endpoint:URL;
  try {endpoint=new URL(url)} catch {return reply(503)}
  if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password||endpoint.port||
    !/^flow\.zoho\.(com|eu|in|com\.au|jp|ca)$/.test(endpoint.hostname))return reply(503);
  if(req.headers.get('origin')!==new URL(req.url).origin ||
    req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return reply(403);
  const length=Number(req.headers.get('content-length')??Infinity);
  if(!Number.isSafeInteger(length)||length<1||length>24000)return reply(413);
  const data=inquiry.safeParse(await req.json().catch(()=>null));
  if(!data.success)return reply(400);

  const now=Date.now();
  for(const [key,entry] of recent)if(entry.until<=now)recent.delete(key);
  const id=data.data.id;
  const existing=recent.get(id);
  if(existing)return reply(await existing.result);
  if(recent.size>=500)return reply(429);
  const result=forward(endpoint,data.data);
  recent.set(id,{until:now+120000,result});
  const status=await result;
  if(status!==202)recent.delete(id);
  return reply(status);
}
