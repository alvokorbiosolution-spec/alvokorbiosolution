import {labels,alternatePaths} from '@/data/markets';
import MarketLinks from '@/components/MarketLinks';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import catalog from '@/data/enviko-products-91.json';

const languages = {
 de:['Rohstoffe für Ihre Produktentwicklung','Vergleichen Sie die Produktvarianten anhand von CAS-Nummer und Verpackung. Für ein Angebot benötigen wir Einsatzgebiet, Zielland, Menge und gewünschte Nachweise.','Natürliche Farbstoffe','Alle Rohstoffe','Verpackung','Produkt anfragen','Bitte bestätigen Sie Herkunft, Spezifikation und Verfügbarkeit für','Die Produktnamen stammen aus dem englischen Katalog. Die Herkunft und die Zulässigkeit im Zielland sind vor dem Kauf zu prüfen.'],
 es:['Ingredientes para el desarrollo de productos','Compare las opciones por número CAS y envase. Para solicitar una oferta, indique el uso, país de destino, cantidad y documentación requerida.','Colorantes naturales','Todos los ingredientes','Envase','Solicitar información','Confirmen el origen, las especificaciones y la disponibilidad de','Los nombres proceden del catálogo en inglés. Verifique el origen y la autorización para el uso previsto en el país de destino.'],
 fr:['Matières premières pour vos formulations','Comparez les références par numéro CAS et conditionnement. Pour un devis, précisez l’application, le pays de destination, la quantité et les justificatifs souhaités.','Colorants naturels','Toutes les références','Conditionnement','Demander un devis','Merci de confirmer l’origine, la fiche technique et la disponibilité de','Les noms proviennent du catalogue anglais. Vérifiez l’origine et les usages autorisés dans le pays de destination.']
};
type Locale = keyof typeof languages;
type Props = {params: Promise<{market:Locale}>};
export const dynamicParams = false;
export function generateStaticParams(){return Object.keys(languages).map(market=>({market}))}
export async function generateMetadata({params}:Props){
 const {market}=await params;
 if(!Object.hasOwn(languages,market)) notFound();
 return {title:languages[market][0],description:languages[market][1],alternates:{
 canonical:'/'+market,languages:alternatePaths()}};
}
export default async function Market({params}:Props){
 const {market}=await params;
 if(!Object.hasOwn(languages,market)) notFound();
 const t=languages[market];
 return <article lang={market} className="max-w-6xl mx-auto p-6 md:py-14">
 <MarketLinks/>
 <h1 className="text-3xl sm:text-4xl hyphens-auto break-words font-semibold mt-10 text-emerald-950">{t[0]}</h1>
 <p className="max-w-3xl my-5">{t[1]}</p><p>{t[7]}</p>
 <a href="#colors" className="inline-block mt-6 rounded-full bg-emerald-900 px-5 py-3 text-white">{t[2]} ↓</a>
 {[true,false].map(colors=><section key={String(colors)} id={colors?'colors':'catalog'} className="scroll-mt-24">
 <h2 className="my-6 text-2xl">{colors?t[2]:t[3]}</h2>
 <div className="grid gap-4 md:grid-cols-3">{catalog.products.filter(p=>p.group.startsWith('Natural Pigment')===colors).map(p=>
 <div key={p.id} className="rounded-xl border p-5 min-w-0 break-words"><h3 className="font-semibold">{p.name}</h3>
 <p>CAS {p.cas}</p><p>{t[4]} · {p.packages||'—'}</p>
 <Link prefetch={false} className="block mt-3 font-medium text-emerald-900 underline" href={alternatePaths(p.slug)[market]+'#ref-'+p.id}>{labels[market].details} · {p.id} →</Link>
 <a className="mt-3 inline-block text-emerald-800 underline" href={'mailto:info@alvokorbio.com?subject='+encodeURIComponent(p.name)+'&body='+encodeURIComponent(t[6]+' '+p.name+' (CAS '+p.cas+').')}>{t[5]}</a></div>)}</div>
 </section>)}
 </article>
}
