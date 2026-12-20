'use client';
import {recordBuyerAction} from '@/components/BuyerEvents';
import LocalReview from './LocalReview';
import {useState, useMemo} from 'react';
import type {PublicProduct} from '@/data/public-catalog';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import InquiryForm from '../InquiryForm';

function tokens(s:string) {
  return [...new Set(s.toLowerCase().replace(/β/g,'beta').replace(/α/g,'alpha')
    .replace(/natural colou?rs?/g,'natural pigment').replace(/ectoine/g,'ectoin')
    .replace(/skincare/g,'cosmetic').match(/[a-z0-9]+/g) || [])];
}
function buildIndex(products: PublicProduct[]) {
const docs=products.map(p=>({
  p,words:tokens([p.name,p.inci_name,p.group,p.grade,p.appearance_type].join(' ')),
  names:tokens([p.name,p.inci_name].join(' ')),
}));
const weights=new Map([...new Set(docs.flatMap(d=>d.words))].map(word=>
  [word,Math.log((1+docs.length)/(1+docs.filter(d=>d.words.includes(word)).length))]));
const grades=[...new Set(docs.map(d=>d.p.grade))];
const certificates=[...new Set(docs.flatMap(d=>d.p.certificates))].filter(Boolean);

function compare(query:string,grade:string,min:string,certificate:string){
  const cas:string[]=query.match(/\b\d{2,7}-\d{2}-\d\b/g)??[];
  const numbers=Array.from(query.matchAll(/(\d+(?:\.\d+)?)\s*%/g),m=>Number(m[1]));
  const minimum=Math.max(Number(min),...numbers);
  const words=tokens(query.replace(/\d+(?:\.\d+)?\s*%/g,'').replace(/\d{2,7}-\d{2}-\d/g,''));
  const required=grades.filter(g=>g===grade||query.toLowerCase().includes(g.toLowerCase()));
  const requested=certificates.filter(c=>certificate===c||words.includes(c.toLowerCase()));
  const specific=words.filter(w=>w.length>2 && docs.some(d=>d.names.includes(w)) &&
    !['grade','food','cosmetic','powder','feed','for','the','and','with','natural'].includes(w));
  return docs.filter(({p,names})=>{
    if(words.includes('pigment') && !p.group.startsWith('Natural Pigment'))return false;
    if(['powder','liquid','oil'].some(form=>words.includes(form)&&p.appearance_type.toLowerCase()!==form))return false;
    if(cas.length&&!cas.includes(p.cas))return false;
    if(!cas.length && specific.length && !specific.some(w=>names.includes(w)))return false;
    if(!required.every(g=>p.grade===g)||!requested.every(c=>p.certificates.includes(c)))return false;
    const assay=p.purity.match(/^≥(\d+(?:\.\d+)?)%$/);
    return !minimum || (!!assay && Number(assay[1])>=minimum);
  }).map(({p,words:terms})=>{
    const matched=words.filter(w=>terms.includes(w));
    const score=matched.reduce((n,w)=>n+(weights.get(w)||0),0);
    return {p,score};
  }).filter(d=>cas.length||d.score>0).sort((a,b)=>b.score-a.score);
}

return {grades, certificates, compare};
}

const field='min-w-0 w-full border rounded-lg p-3 bg-white';
export default function Selector({products}: {products: PublicProduct[]}){
  const {grades,certificates,compare}=useMemo(()=>buildIndex(products),[products]);
  const [query,setQuery]=useState('');
  const [grade,setGrade]=useState('');
  const [min,setMin]=useState('');
  const [certificate,setCertificate]=useState('');
  const [show,setShow]=useState(false);
  const [chosen,setChosen]=useState<number[]>([]);
  const results=show?compare(query,grade,min,certificate):[];
  const selected=results.filter(({p})=>chosen.includes(p.id));
  const brief=[
    'Requirements: '+query,
    ...selected.map(({p})=>p.name+' | CAS '+p.cas+' | '+p.grade+' | Ref. '+p.id),
    grade&&'Grade: '+grade,min&&'Minimum purity: '+min+'%',certificate&&'Document: '+certificate,
    'Please confirm the current specification, MOQ, lead time and documentation.'
  ].filter(Boolean).join('\n');
  return <details id="selector" className="border rounded-xl p-5 mb-6 scroll-mt-20">
    <summary className="font-semibold cursor-pointer text-emerald-900">Product selection assistant · Compare ingredients</summary>
    <p className="my-3 text-sm">Search by catalog terms or exact CAS number. Percentages are treated as minimum purity. Only explicit minimum assays qualify. Verify documents, packing and local suitability before ordering.</p>
    <form className="grid sm:grid-cols-2 gap-3" onChange={()=>{setShow(false);setChosen([])}} onSubmit={e=>{
      e.preventDefault();
      setShow(true);
      recordBuyerAction({event:'catalog_compare',kind:compare(query,grade,min,certificate).length?'results':'no_results'});
    }}>
      <label className="sm:col-span-2">Ingredient or CAS
        <input className={field} aria-label="Requirements" placeholder="e.g. Ectoin or 96702-03-3" required maxLength={200} value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <label>Required grade<select className={field} value={grade} onChange={e=>setGrade(e.target.value)}><option value="">Any grade</option>{grades.map(g=><option key={g}>{g}</option>)}</select></label>
      <label>Minimum purity (%)<input className={field} type="number" min="0" max="100" step="any" value={min} onChange={e=>setMin(e.target.value)}/></label>
      <label>Listed document<select className={field} value={certificate} onChange={e=>setCertificate(e.target.value)}><option value="">Any document</option>{certificates.map(c=><option key={c}>{c}</option>)}</select></label>
      <Button type="submit" className="self-end h-12 bg-emerald-900">Compare</Button>
    </form>
    {show && <section className="mt-5">
      <p role="status">{results.length?results.length+' matches. Select up to three for your inquiry.':'No match. Check the CAS number or ask for manual review.'}</p>
      <div className="max-h-96 overflow-y-auto">{results.map(({p})=>
        <div key={p.id} className="border-b py-3 flex gap-3">
          <input type="checkbox" aria-label={'Include '+p.name} checked={chosen.includes(p.id)} disabled={chosen.length>=3&&!chosen.includes(p.id)}
            onChange={e=>setChosen(e.target.checked?[...chosen,p.id]:chosen.filter(id=>id!==p.id))}/>
          <div><Link className="underline font-semibold" href={'/products/'+p.slug}>{p.name}</Link> · {p.grade}
          <p className="text-sm">CAS {p.cas} · {p.purity||'Assay on request'} · {p.packages||'Packaging on request'}</p>
          <p className="text-sm">Listed documents · {p.certificates.join(', ')||'Confirm with supplier'}</p></div>
        </div>)}</div>
      {(!results.length||selected.length>0)&&<div className="mt-5 bg-stone-50 rounded-xl p-4">
        <LocalReview key={brief} brief={brief}/>
        <InquiryForm key={brief} subject="Ingredient sourcing inquiry" className="grid gap-3">
          <label>Request summary<textarea name="request" className={field} rows={5} readOnly value={brief}/></label>
          <label>Destination market<input className={field} required name="market"/></label>
          <label>Application<input className={field} required name="application"/></label>
          <label>Quantity and unit<input className={field} name="quantity" required placeholder="e.g. 25 kg"/></label>
          <label>Company<input name="company" className={field} required/></label>
          <label>Email<input name="email" className={field} type="email" required/></label>
          <Button type="submit">Prepare inquiry</Button>
        </InquiryForm>
      </div>}
    </section>}
  </details>;
}
