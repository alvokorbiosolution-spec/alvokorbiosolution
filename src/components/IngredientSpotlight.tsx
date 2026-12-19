import Image from 'next/image';
import Link from 'next/link';

const ingredients = [
  {name:'Lutein', source:'Marigold extract (Tagetes erecta)', appearance:'Yellow to orange powder',alt:'Golden lutein powder with orange marigold flowers'},
  {name:'Lycopene',source:'Tomato extract',appearance:'Red powder',alt:'Red lycopene powder with fresh tomatoes'},
];

export default function IngredientSpotlight({compact=false}:{compact?:boolean}) {
  return <section aria-label="Ingredient spotlight" className="bg-[#f6f8ec] px-5 py-12">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div><p className="text-xs font-bold tracking-[0.19em] uppercase text-[#457322]">Ingredient spotlight</p>
        <h2 className="mt-2 text-3xl font-bold text-[#06452b]">Natural colors &amp; active ingredients</h2></div>
        {compact && <Link className="font-semibold text-[#00633d] underline underline-offset-4" href="/natural-colors">Explore natural colors →</Link>}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">{ingredients.map(p=>
        <article key={p.name} className="relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#dbe6cd]">
          <div className="grid sm:grid-cols-[42%_1fr]">
            <div className="relative min-h-64 sm:min-h-80">
              <Image src={'/'+p.name.toLowerCase()+'.webp'} fill sizes="(max-width:640px) 94vw, (max-width:1024px) 42vw, 250px" alt={p.alt} className="object-cover"/>
            </div>
            <div className="p-6 pb-12">
              <h3 className="text-3xl font-bold text-[#034927]">{p.name}</h3>
              <dl className="text-sm mt-4 text-[#203f34]">
                {[['Source',p.source],['Appearance',p.appearance],...(!compact?[['Applications to assess','Food & beverages, nutraceuticals, cosmetics']]:[])].map(([term,value])=>
                  <div key={term} className="border-t border-[#dae7d4] py-2"><dt className="font-semibold">{term}</dt><dd>{value}</dd></div>)}
              </dl>
              <a className="mt-3 inline-block text-sm font-semibold underline underline-offset-4 text-[#00633d]" href={'mailto:info@alvokorbio.com?subject='+encodeURIComponent(p.name+' specification request')}>Request specifications →</a>
            </div>
          </div>
          <svg aria-hidden="true" className="absolute bottom-0 left-0 w-full h-8 pointer-events-none" viewBox="0 0 500 45" preserveAspectRatio="none">
            <path fill="#a4cd38" d="M0 12 Q90 -16 245 14 T500 6 V45 H0Z"/>
            <path fill="#00683d" d="M0 23 Q90 -6 245 23 T500 16 V45 H0Z"/>
          </svg>
        </article>)}</div>
      <p className="mt-5 text-sm text-[#496351]">Illustrative images. Confirm grade, origin and permitted applications for your market before ordering.</p>
    </div>
  </section>
}
