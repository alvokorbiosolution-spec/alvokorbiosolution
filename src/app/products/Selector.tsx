'use client';
import {useState} from 'react';
import catalog from '@/data/enviko-products-91.json';
import Link from 'next/link';
import {Button} from '@/components/ui/button';

function tokens(s:string) {
  return [...new Set(s.toLowerCase().replace(/β/g,'beta').replace(/α/g,'alpha').match(/[a-z0-9]+/g) || [])];
}
const docs=catalog.products.map(p=>({p,words:tokens([p.name,p.inci_name,p.cas,p.group,p.grade,p.appearance_type].join(' '))}));
const weights=new Map([...new Set(docs.flatMap(d=>d.words))].map(word=>
  [word,Math.log((1+docs.length)/(1+docs.filter(d=>d.words.includes(word)).length))]));
const grades=[...new Set(docs.map(d=>d.p.grade))];

export default function Selector(){
 const [query,setQuery]=useState('');
 const [grade,setGrade]=useState('');
 const [show,setShow]=useState(false);
 const words=tokens(query.replace(/natural colou?rs?/gi,'natural pigment').replace(/skincare/gi,'cosmetic'));
 const results=docs.filter(d=>!grade||d.p.grade===grade).map(d=>{
   const matched=words.filter(w=>d.words.includes(w));
   return {...d,matched,score:matched.reduce((n,w)=>n+(weights.get(w)||0),0)};
 }).filter(d=>d.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
 return <details className="border rounded-xl p-5 mb-6">
 <summary className="font-semibold cursor-pointer text-emerald-900">Product selection assistant · Compare ingredients</summary>
 <p className="my-3 text-sm">Ranked by matching catalog terms. Confirm intended use, country, volume and documentation with our team.</p>
 <form className="flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();setShow(true)}}>
 <input className="border rounded p-2 grow" aria-label="Requirements" placeholder="e.g. natural pigment powder or ectoin" required value={query} onChange={e=>{setShow(false);setQuery(e.target.value)}}/>
 <select className="border rounded p-2" aria-label="Required grade" value={grade} onChange={e=>setGrade(e.target.value)}><option value="">Any grade</option>{grades.map(g=><option key={g}>{g}</option>)}</select>
 <Button type="submit">Compare</Button></form>
 {show && <div aria-live="polite">{!results.length && <p>No match. Try a CAS number or contact us for manual review.</p>}
 {results.map(({p,matched})=><div key={p.id} className="border-b py-3"><Link className="underline" href={'/products/'+p.slug}>{p.name}</Link> · {p.grade} · {p.packages}
 <p className="text-sm">CAS {p.cas} · Matched {matched.join(', ')}</p></div>)}
 <Link href="/contact" className="underline">Ask for a specification review</Link></div>}
 </details>
}
