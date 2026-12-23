import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FlaskConical, Leaf, Microscope, PackageCheck, Search, ShieldCheck } from 'lucide-react';
import catalog from '@/data/public-catalog';

const categoryCards = [
  { title: 'Natural Colors', description: 'Pigment ingredients, color systems and application-oriented sourcing.', href: '/natural-colors', image: '/product-botanicals.jpg', count: 'Natural color range' },
  { title: 'Cosmetic Ingredients', description: 'Functional actives, emollients, peptides and specialty ingredients.', href: '/products?category=Cosmetic%20Ingredients', image: '/cosmetic-ingredients.jpeg', count: 'Personal care' },
  { title: 'Food & Nutrition', description: 'Food ingredients, nutritional enhancers, amino acids and sweeteners.', href: '/products?category=Food%20Ingredients', image: '/category-sugars.jpg', count: 'Food-grade sourcing' },
  { title: 'Specialty Ingredients', description: 'Enzymes, feed ingredients and selected pharmaceutical materials.', href: '/products', image: '/fermentation-tech.jpeg', count: 'Technical sourcing' },
];

const categoryCount = catalog.products.reduce<Record<string, number>>((acc, product) => {
  acc[product.category] = (acc[product.category] || 0) + 1;
  return acc;
}, {});

export default function HomePage() {
  return (
    <main className="pt-[76px]">
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#343A32] md:min-h-[700px]">
        <Image src="/hero-lab.jpeg" alt="Laboratory environment for ingredient research and quality evaluation" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#202720]/90 via-[#283027]/70 to-[#283027]/20" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 md:min-h-[700px] md:px-8">
          <div className="max-w-3xl text-white">
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6D7B2]"><span className="h-px w-9 bg-[#A1BA80]" /> Ingredient sourcing · Technical support</p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight md:text-6xl">Ingredient sourcing, built around your formulation.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">Alvokor supports international B2B buyers with ingredient discovery, supplier coordination and technical documentation across personal care, food and nutrition applications.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="inline-flex items-center gap-3 rounded-md bg-[#A1BA80] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#879F68]">Explore ingredients <ArrowRight className="h-4 w-4" /></Link><Link href="/contact" className="inline-flex items-center gap-3 rounded-md border border-white/50 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15">Discuss your requirement <ArrowUpRight className="h-4 w-4" /></Link></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs tracking-wide text-white/65"><span>Cosmetics & personal care</span><span>Food & nutrition</span><span>Natural color applications</span><span>Specialty ingredients</span></div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E8E1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4 md:px-8">
          <div><div className="text-3xl font-semibold text-[#333333]">{catalog.products.length}</div><div className="mt-1 text-xs text-[#777777]">Ingredient catalogue records</div></div>
          <div><div className="text-3xl font-semibold text-[#333333]">{Object.keys(categoryCount).length}</div><div className="mt-1 text-xs text-[#777777]">Ingredient categories</div></div>
          <div><div className="text-3xl font-semibold text-[#333333]">B2B</div><div className="mt-1 text-xs text-[#777777]">Buyer-focused sourcing</div></div>
          <div><div className="text-3xl font-semibold text-[#333333]">Global</div><div className="mt-1 text-xs text-[#777777]">International inquiries</div></div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#718B58]">What we source</p><h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#333333] md:text-4xl">Ingredient categories for real-world formulation work.</h2></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C] hover:text-[#3F542F]">Browse full catalogue <ArrowUpRight className="h-4 w-4" /></Link></div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{categoryCards.map((item) => <Link key={item.title} href={item.href} className="group overflow-hidden rounded-lg border border-[#E0E4DC] bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(45,60,35,0.08)]"><div className="relative h-52 overflow-hidden bg-[#E9EDE5]"><Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" /></div><div className="p-6"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#83966F]">{item.count}</p><h3 className="mt-3 text-xl font-semibold text-[#333333]">{item.title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-[#777777]">{item.description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C]">Explore category <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></div></Link>)}</div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center md:px-8">
          <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-[#E8ECE4]"><Image src="/analytics-equipment.jpeg" alt="Analytical laboratory equipment" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
          <div><p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#718B58]">How we work</p><h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#333333] md:text-4xl">Clear specifications. Practical documentation. Responsive sourcing.</h2><p className="mt-6 text-sm leading-7 text-[#6F746C]">We help buyers structure ingredient inquiries around grade, application, destination market, quantity and required documents. Product-specific details are confirmed against current supplier records before quotation.</p><div className="mt-8 space-y-5">{[{icon:Search,title:'Ingredient discovery',desc:'Find a suitable ingredient and grade for your application.'},{icon:ShieldCheck,title:'Document review',desc:'Request available specifications and batch documents for review.'},{icon:PackageCheck,title:'Sample and supply coordination',desc:'Confirm sample options, MOQ, lead time and shipping before proceeding.'}].map((item) => <div key={item.title} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#EEF3E8] text-[#718B58]"><item.icon className="h-5 w-5" /></span><div><h3 className="text-sm font-semibold text-[#333333]">{item.title}</h3><p className="mt-1 text-sm leading-6 text-[#777777]">{item.desc}</p></div></div>)}</div><Link href="/about" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C]">Learn about Alvokor <ArrowUpRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="bg-[#EEF2E9] py-16 md:py-20"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8"><div><p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#718B58]">Start a conversation</p><h2 className="mt-3 text-2xl font-semibold text-[#333333] md:text-3xl">Tell us what your formulation needs.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6F746C]">Include the ingredient, grade, target application, destination market and estimated quantity.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#333333] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4D5846]">Send an inquiry <ArrowUpRight className="h-4 w-4" /></Link></div></section>
    </main>
  );
}
