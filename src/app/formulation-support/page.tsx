import Link from 'next/link';
import type { ElementType } from 'react';
import packages from '@/data/formulation-packages.json';
import { ArrowUpRight, Beaker, ClipboardCheck, FlaskConical, PawPrint, Palette, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Formulation Support & Premixes | Alvokor',
  description: 'B2B formulation packages, pet nutrition premixes, colour matching, stability screening and technical documentation support.',
};

const icons: Record<string, ElementType> = {
  'Skin care formulation package': Sparkles,
  'Hair and scalp formulation package': Sparkles,
  'Oral beauty and nutrition blend': Beaker,
  'Nutrition blend': Beaker,
  'Pet supplement premix': PawPrint,
  'Technical service': ClipboardCheck,
};

export default function FormulationSupportPage() {
  return <main className="bg-[#F7F8F6]">
    <section className="border-b border-[#E2E6DE] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#718B58]">Volume 7 · Formulation solutions</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#333333] md:text-5xl">More than ingredients. Practical formulation support.</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#6F746C]">B2B raw-material packages, customer-formula premixes and technical services. Alvokor supplies ingredient sets and technical coordination; customers retain control of their finished products and final labels.</p>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="mb-8"><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#718B58]">Project-based services</p><h2 className="mt-2 text-2xl font-semibold text-[#333333]">Formulation packages and premixes</h2></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {packages.packages.map((item) => {
          const Icon = icons[item.type] || FlaskConical;
          return <article key={item.name} className="flex flex-col rounded-lg border border-[#E0E4DC] bg-white p-6">
            <div className="flex items-start justify-between gap-3"><span className="rounded-sm bg-[#EEF3E8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#617B4A]">{item.type}</span><Icon className="h-5 w-5 shrink-0 text-[#829B68]"/></div>
            <h3 className="mt-5 text-xl font-semibold text-[#333333]">{item.name}</h3>
            <p className="mt-2 text-sm leading-6 text-[#777777]">{item.format}</p>
            {item.actives.length > 0 && <div className="mt-5"><p className="text-xs font-semibold text-[#555B51]">Key ingredients listed in the catalogue</p><ul className="mt-2 space-y-1.5 text-xs leading-5 text-[#777777]">{item.actives.map((a) => <li key={a}>• {a}</li>)}</ul></div>}
            <div className="mt-5 border-t border-[#ECEEE9] pt-4"><p className="text-xs font-semibold text-[#555B51]">Support scope</p><p className="mt-2 text-xs leading-5 text-[#777777]">{item.support.join(' · ')}</p></div>
            <p className="mt-4 text-[11px] leading-5 text-[#8A8F84]">{item.status}</p>
            <Link href={'/contact?subject=formulation&message='+encodeURIComponent('I am interested in '+item.name+'. Please share the available scope, specification, MOQ, pricing and destination-market documentation.')} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#637D4C]">Discuss this solution <ArrowUpRight className="h-4 w-4"/></Link>
          </article>;
        })}
      </div>
    </section>
    <section className="border-t border-[#E2E6DE] bg-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 md:px-8"><div><h2 className="text-xl font-semibold text-[#333333]">How project qualification works</h2><ol className="mt-4 space-y-3 text-sm leading-6 text-[#777777]"><li>1. Share your target application, destination market and batch size.</li><li>2. Confirm ingredient grades, permitted use and supporting documents.</li><li>3. Review formulation scope, sample, MOQ, lead time and quotation.</li><li>4. Approve a defined specification before any production or shipment.</li></ol></div><div className="rounded-lg bg-[#EEF2E9] p-6"><h2 className="text-xl font-semibold text-[#333333]">Important product distinction</h2><p className="mt-3 text-sm leading-7 text-[#6F746C]">These offerings are ingredient sets, premixes and technical services for business customers. They are not finished cosmetics, foods, pet foods or medicines. Claims, ingredient eligibility, formulation performance and regulatory status require product- and market-specific review.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#A1BA80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#879F68]">Send a project brief <ArrowUpRight className="h-4 w-4"/></Link></div></div></section>
  </main>;
}
