import PigmentPhoto from '@/components/PigmentPhoto';
import IngredientSpotlight from '@/components/IngredientSpotlight';
import Link from 'next/link';
import catalog from '@/data/enviko-products-91.json';

export const metadata = {
  title: 'Natural Color Sourcing | Pigment Catalog',
  description: 'Compare pigment grades, CAS numbers and packaging. Request origin documentation and samples for your target market.',
};

const pigments = catalog.products.filter(p => p.group === 'Natural Pigment(c2411)');

export default function Colors() {
  return <article className="mx-auto max-w-6xl px-6 py-14 text-slate-800">
    <Link href="/products" className="text-sm underline">← Ingredient catalog</Link>
    <header className="mt-6 rounded-3xl bg-[#16392f] text-white p-8 md:p-14">
      <p className="uppercase tracking-widest text-sm text-lime-200">Pigments / Sourcing guide</p>
      <h1 className="text-4xl md:text-6xl font-semibold my-5">Natural color sourcing</h1>
      <p className="max-w-2xl leading-7">Looking for a natural source? These pigment listings are a starting point. Ask for the source organism or feedstock, production method and batch documents before making a natural-origin claim.</p>
    </header>
    <IngredientSpotlight />
    <h2 className="text-2xl font-semibold mt-10 mb-5">Compare catalog entries</h2>
    <div className="grid md:grid-cols-2 gap-5">{pigments.map(p =>
      <section key={p.id} className="rounded-xl border overflow-hidden grid sm:grid-cols-[38%_1fr]">
        <Link href={'/products/'+p.slug} className="block aspect-square sm:aspect-auto"><PigmentPhoto cas={p.cas} name={p.name}/></Link>
        <div className="p-5"><h3 className="font-semibold text-xl"><Link href={'/products/'+p.slug}>{p.name}</Link></h3>
        <p className="my-2">CAS {p.cas} · {p.grade}</p><p>{p.appearance_type} · {p.packages}</p>
        <Link className="inline-block mt-4 text-emerald-800 underline" href={'/products/'+p.slug+'#sample'}>Request a sample →</Link></div>
      </section>)}</div>
    <p className="text-sm mt-3">Images are illustrative. A listed grade does not establish authorization for a specific use or country.</p>
    <section className="bg-stone-100 p-8 rounded-2xl mt-9">
      <h2 className="text-2xl font-semibold">What should I include in a color brief?</h2>
      <p className="my-4">Tell us the destination market, application, target shade, pH, heat treatment, light exposure and order volume. Request a specification, origin declaration and batch COA. Verify performance in your own formulation.</p>
      <Link href="/contact" className="underline">Discuss your requirements →</Link>
    </section>
  </article>;
}
