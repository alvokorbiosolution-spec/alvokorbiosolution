import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import MarketLinks from '@/components/MarketLinks';
import InquiryForm from '../../InquiryForm';
import catalog from '@/data/public-catalog';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = catalog.products.find((item) => item.slug === slug);
  if (!product) notFound();

  const specs = [
    ['CAS number', product.cas],
    ['INCI name', product.inci_name],
    ['Grade', product.grade],
    ['Purity / assay', product.purity],
    ['Appearance', product.appearance_type],
    ['Packaging', product.packages],
    ['Shelf life', product.shelf_life],
    ['Indicative MOQ', product.catalogue_moq_options?.join(' / ') || product.packages],
    ['Catalogue grade options', product.catalogue_grade_options?.join(' · ')],
    ['Catalogue volumes', product.catalogue_volumes?.join(' · ')],
  ].filter(([, value]) => Boolean(value));

  return <main className="bg-[#F7F8F6]">
    <section className="border-b border-[#E2E6DE] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <MarketLinks slug={product.slug} />
        <Link href="/products" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#718B58]"><ArrowLeft className="h-4 w-4" /> Back to ingredient catalogue</Link>
        <div className="mt-8 max-w-4xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#718B58]">{product.category} · {product.group}</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#333333] md:text-5xl">{product.name}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#777777]">Review the catalogue information below and share your target application, destination market and quantity so we can confirm the relevant grade and current supporting documents.</p>
        </div>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_.8fr] md:px-8 md:py-14">
      <div className="space-y-7">
        <section className="overflow-hidden rounded-lg border border-[#E0E4DC] bg-white">
          <div className="border-b border-[#E8EBE5] px-6 py-5"><h2 className="text-lg font-semibold text-[#333333]">Product information</h2><p className="mt-1 text-xs text-[#8A8F84]">2027 catalogue grade options and indicative MOQ, where listed</p></div>
          <dl className="grid gap-px bg-[#E8EBE5] sm:grid-cols-2">{specs.map(([label, value]) => <div key={label} className="bg-white px-6 py-4"><dt className="text-xs text-[#92978D]">{label}</dt><dd className="mt-1 text-sm font-medium text-[#3F443D]">{value}</dd></div>)}</dl>
        </section>
        {product.certificates?.length > 0 && <section className="rounded-lg border border-[#E0E4DC] bg-white p-6"><h2 className="text-lg font-semibold text-[#333333]">Documents listed in source record</h2><p className="mt-2 text-xs leading-6 text-[#8A8F84]">These are document labels recorded in the catalogue, not a confirmation of current validity or applicability to your market.</p><div className="mt-4 flex flex-wrap gap-2">{product.certificates.map((item) => <span key={item} className="inline-flex items-center gap-2 rounded-sm bg-[#EEF3E8] px-3 py-2 text-xs font-medium text-[#617B4A]"><FileText className="h-3.5 w-3.5" />{item}</span>)}</div></section>}
        <section className="rounded-lg border border-[#E0E4DC] bg-white p-6"><h2 className="text-lg font-semibold text-[#333333]">Before qualification</h2><ul className="mt-4 space-y-3 text-sm leading-6 text-[#73786F]"><li>• Confirm the grade and assay against your purchase specification.</li><li>• Check permitted uses and import requirements in the destination country.</li><li>• Request the current batch COA and relevant technical documents.</li><li>• Confirm sample availability, MOQ, lead time and freight before ordering.</li></ul></section>
      </div>
      <aside id="sample" className="h-fit rounded-lg border border-[#DDE4D5] bg-white p-6 shadow-[0_8px_30px_rgba(35,50,30,0.04)] md:sticky md:top-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#718B58]">Product inquiry</p>
        <h2 className="mt-3 text-2xl font-semibold text-[#333333]">Request specifications or a sample.</h2>
        <p className="mt-3 text-sm leading-6 text-[#777777]">Please include your company, application, destination market and estimated quantity.</p>
        <InquiryForm product={product.name} className="mt-6 grid gap-3">
          <label className="grid gap-1 text-xs font-medium text-[#555B51]">Company name<input name="company" required className="h-11 rounded-md border border-[#D9D9D9] px-3 text-sm" /></label>
          <label className="grid gap-1 text-xs font-medium text-[#555B51]">Business email<input type="email" name="email" required className="h-11 rounded-md border border-[#D9D9D9] px-3 text-sm" /></label>
          <label className="grid gap-1 text-xs font-medium text-[#555B51]">WhatsApp / phone<input name="phone" className="h-11 rounded-md border border-[#D9D9D9] px-3 text-sm" /></label>
          <label className="grid gap-1 text-xs font-medium text-[#555B51]">Requirements<textarea name="message" rows={4} placeholder="Application, destination, quantity, required documents..." className="rounded-md border border-[#D9D9D9] p-3 text-sm" /></label>
          <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#A1BA80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#879F68]">Prepare inquiry <ArrowUpRight className="h-4 w-4" /></button>
        </InquiryForm>
      </aside>
    </section>
    <section className="border-t border-[#E2E6DE] bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-9 md:flex-row md:items-center md:justify-between md:px-8"><div><h2 className="text-lg font-semibold text-[#333333]">Looking for another ingredient?</h2><p className="mt-1 text-sm text-[#777777]">Search the full Alvokor ingredient catalogue.</p></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C]">Browse all ingredients <ArrowUpRight className="h-4 w-4" /></Link></div></section>
  </main>;
}
