import PigmentPhoto from '@/components/PigmentPhoto';
import IngredientSpotlight from '@/components/IngredientSpotlight';
import Link from 'next/link';
import catalog from '@/data/public-catalog';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Natural Colors | Alvokor Ingredient Sourcing',
  description: 'Explore natural pigment ingredients and discuss source, grade, application and batch documentation with Alvokor.',
};

const pigments = catalog.products.filter((product) => product.category === 'Natural Colors');

export default function Colors() {
  return <main className="bg-white">
    <section className="border-b border-[#E3E7DF] bg-[#F7F8F6]">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <Link href="/products" className="text-sm font-medium text-[#718B58] underline underline-offset-4">← Ingredient catalogue</Link>
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#718B58]">Natural color sourcing</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#333333] md:text-5xl">Natural colors for formulation evaluation.</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#6F746C]">Compare listed pigment ingredients by source, grade and intended application. Confirm origin, processing method, permitted use and batch documentation before making a natural-origin or performance claim.</p>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-8"><IngredientSpotlight /><div className="mb-7 mt-12 flex flex-wrap items-end justify-between gap-3"><div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#718B58]">Ingredient range</p><h2 className="mt-2 text-2xl font-semibold text-[#333333]">Natural pigment catalogue</h2></div><span className="text-sm text-[#777777]">{pigments.length} listed entries</span></div>
      <div className="grid gap-5 md:grid-cols-2">{pigments.map((p) => <article key={p.id} className="grid overflow-hidden rounded-lg border border-[#E1E5DE] sm:grid-cols-[38%_1fr]"><Link href={'/products/'+p.slug} className="relative block min-h-[220px] bg-[#F0F2ED]"><PigmentPhoto cas={p.cas} name={p.name}/></Link><div className="p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#829B68]">{p.grade || 'Grade on request'}</p><h3 className="mt-3 text-xl font-semibold text-[#333333]"><Link href={'/products/'+p.slug}>{p.name}</Link></h3><p className="mt-3 text-sm text-[#777777]">CAS {p.cas || 'On request'}</p><p className="mt-1 text-sm text-[#777777]">{p.appearance_type || 'Form to confirm'} · {p.packages || 'Packaging on request'}</p><Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C]" href={'/products/'+p.slug+'#sample'}>Request a sample <ArrowUpRight className="h-4 w-4"/></Link></div></article>)}</div>
      <p className="mt-5 text-xs leading-6 text-[#888D83]">Images are illustrative. Verify identity, shade, stability, permitted use and suitability against a representative batch sample and current documents.</p>
    </section>
    <section className="border-t border-[#E3E7DF] bg-[#EEF2E9]"><div className="mx-auto max-w-7xl px-5 py-12 md:px-8"><h2 className="text-2xl font-semibold text-[#333333]">Preparing a natural color brief?</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#6F746C]">Tell us the destination market, food or cosmetic application, target shade, pH, heat exposure, light conditions and estimated volume.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#A1BA80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#879F68]">Discuss your requirements <ArrowUpRight className="h-4 w-4"/></Link></div></section>
  </main>;
}
