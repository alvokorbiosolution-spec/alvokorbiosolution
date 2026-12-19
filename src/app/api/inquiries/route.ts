import { z } from 'zod';

const inquiry = z.object({
  email:z.string().email().max(200),
  name:z.string().trim().max(100),
  company:z.string().trim().max(150),
  phone:z.string().max(60),
  draft:z.string().trim().min(5).max(5000),
  consent:z.literal(true),
  id:z.string().uuid(),
}).strict();

export async function POST(req:Request) {
  const url=process.env.ZOHO_FLOW_INQUIRY_URL;
  if(!url) return new Response(null,{status:503});
  if(req.headers.get('origin')!==new URL(req.url).origin ||
    req.headers.get('content-type')!=='application/json') return new Response(null,{status:403});
  if(Number(req.headers.get('content-length')??Infinity)>24000) return new Response(null,{status:413});
  const data=inquiry.safeParse(await req.json().catch(()=>null));
  if(!data.success) return new Response(null,{status:400});
  const {email,name,phone,company,draft,id}=data.data;
  try {
    const endpoint=new URL(url);
    if(endpoint.protocol!=='https:' || !/^flow\.zoho\.(com|eu|in|com\.au|jp|ca)$/.test(endpoint.hostname)) throw Error();
    const r=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({Email:email,Last_Name:name||company||'Website buyer',Phone:phone,Company:company||'Not supplied',Description:draft,Inquiry_ID:id,Lead_Source:'Web Site'})});
    if(!r.ok) throw Error();
    return new Response(null,{status:202});
  } catch {return new Response(null,{status:502})}
}
