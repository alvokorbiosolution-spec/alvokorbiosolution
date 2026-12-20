import {notFound} from 'next/navigation';
import Link from 'next/link';
import catalog from '@/data/public-catalog';
import {locales, labels, alternatePaths, type Market} from '@/data/markets';
import MarketLinks from '@/components/MarketLinks';
import PigmentPhoto, {pigmentPhoto} from '@/components/PigmentPhoto';

type Props={params:Promise<{market:Market;slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){
  return locales.flatMap(market=>Array.from(new Set(catalog.products.map(p=>p.slug)),slug=>({market,slug})));
}

async function profile(params:Props['params']){
  const {market,slug}=await params;
  if(!Object.hasOwn(labels,market))notFound();
  const items=catalog.products.filter(p=>p.slug===slug||encodeURIComponent(p.slug)===slug);
  if(!items.length)notFound();
  return {market,t:labels[market],items,paths:alternatePaths(items[0].slug)};
}

export async function generateMetadata({params}:Props){
  const {market,t,items,paths}=await profile(params);
  const title=items[0].name+' · '+t.details;
  const description=items[0].name+' · CAS '+items[0].cas+'. '+t.ask;
  return {title,description,alternates:{canonical:paths[market],languages:paths},
    openGraph:{title,description,url:paths[market],locale:{de:'de_DE',es:'es_ES',fr:'fr_FR'}[market]}};
}

export default async function Product({params}:Props){
  const {market,t,items}=await profile(params);
  return <article lang={market} className="max-w-5xl mx-auto p-5 md:py-14">
    <MarketLinks slug={items[0].slug}/>
    <Link className="mt-6 block text-emerald-800 underline" href={'/'+market}>← {t.back}</Link>
    <h1 className="my-6 font-semibold text-3xl text-emerald-950 break-words">{[...new Set(items.map(p=>p.name))].join(' / ')}</h1>
    {items.map(p=>{
      const grade=t.grades[['Cosmetic Grade','Food Grade','Pharmaceutical Grade','Industrial Grade','Feed Grade'].indexOf(p.grade)];
      const form=t.forms[['Powder','Liquid','Oil'].indexOf(p.appearance_type)];
      const title=t.subject+' · '+p.name+' · '+p.id;
      const body=[title,'CAS '+p.cas,t.ask,'',...t.fields.map(k=>k+' — ')].join('\r\n');
      return <section id={'ref-'+p.id} key={p.id} className="scroll-mt-24 bg-[#f6f8ec] rounded-2xl p-5 md:p-8 mb-8">
        <h2 className="text-xl font-semibold">{t.ref} {p.id} · {p.name}</h2>
        <div className="mt-5 flex flex-wrap gap-6">
          {pigmentPhoto(p.cas)&&<figure className="max-w-full w-64">
            <div className="aspect-square overflow-hidden rounded-xl"><PigmentPhoto cas={p.cas} name={p.name}/></div>
            <figcaption className="text-sm mt-2">{t.figure}</figcaption>
          </figure>}
          <dl className="flex-1 min-w-0 basis-72">{[['CAS',p.cas],[t.grade,grade],[t.form,form],[t.purity,p.purity],[t.pack,p.packages],[t.docs,p.certificates.join(', ')]].map(([key,value])=>
            <div key={key} className="grid grid-cols-2 gap-2 border-b border-emerald-900/15 py-3 break-words"><dt>{key}</dt><dd className="font-semibold">{value||t.unknown}</dd></div>)}</dl>
        </div>
        <p className="my-5 text-sm">{t.note}</p>
        <details className="bg-white rounded-xl p-4">
          <summary className="cursor-pointer text-emerald-900 font-semibold">{t.request}</summary>
          <p className="my-4">{t.hint} <a className="underline" href="mailto:info@alvokorbio.com">info@alvokorbio.com</a>.</p>
          <textarea aria-label={t.subject} className="w-full p-3 rounded-lg border" rows={9} readOnly value={body}/>
          <a className="inline-block mt-3 rounded-full px-5 py-3 bg-emerald-900 text-white" href={'mailto:info@alvokorbio.com?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(body)}>{t.request} →</a>
        </details>
      </section>
    })}
  </article>;
}
