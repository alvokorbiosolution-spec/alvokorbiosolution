import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Beaker, Leaf, Palette, Sparkles } from 'lucide-react';

export const metadata = { title: 'Ingredient Solutions', description: 'B2B ingredient sourcing and application support for natural colors, cosmetics, food and nutrition.' };

const solutions = [
  { id: 'colors', icon: Palette, title: 'Natural color applications', text: 'Source and compare natural pigment ingredients by shade target, application, processing conditions and destination market.', image: '/product-botanicals.jpg' },
  { id: 'cosmetics', icon: Sparkles, title: 'Cosmetic ingredient sourcing', text: 'Explore functional actives, emollients, peptides and specialty ingredients for personal care formulation briefs.', image: '/cosmetic-ingredients.jpeg' },
  { id: 'food', icon: Leaf, title: 'Food & nutrition ingredients', text: 'Identify food ingredients, nutritional enhancers, amino acids, sweeteners and enzymes for technical review.', image: '/category-sugars.jpg' },
  { id: 'technical', icon: Beaker, title: 'Technical sourcing support', text: 'Coordinate specifications, batch documentation, sample requests and supplier follow-up around your project needs.', image: '/analytics-equipment.jpeg' },
];

export default function SolutionsPage() {
  return <main className="bg-white pt-[76px]">
    <section className="bg-[#F7F8F6]"><div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24"><p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#718B58]">Solutions</p><h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#333333] md:text-5xl">Ingredient sourcing shaped around your application.</h1><p className="mt-6 max-w-2xl text-base leading-8 text-[#6F746C]">From natural color briefs to cosmetic and food ingredient requirements, Alvokor helps B2B buyers define the right product and documentation questions before requesting a quote.</p></div></section>
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20"><div className="grid gap-5 md:grid-cols-2">{solutions.map((item) => <article id={item.id} key={item.id} className="grid overflow-hidden rounded-lg border border-[#E1E5DE] bg-white sm:grid-cols-[42%_1fr]"><div className="relative min-h-[220px] bg-[#E9EDE5]"><Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" /></div><div className="p-6"><item.icon className="h-6 w-6 text-[#829B68]" /><h2 className="mt-4 text-xl font-semibold text-[#333333]">{item.title}</h2><p className="mt-3 text-sm leading-6 text-[#777777]">{item.text}</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#637D4C]">Discuss a requirement <ArrowUpRight className="h-4 w-4" /></Link></div></article>)}</div></section>
    <section className="border-t border-[#E5E8E1] bg-[#F7F8F6]"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8"><div><h2 className="text-2xl font-semibold text-[#333333]">Have a product brief?</h2><p className="mt-2 text-sm text-[#777777]">Tell us your target application, grade and destination market.</p></div><Link href="/contact" className="inline-flex items-center gap-2 rounded-md bg-[#A1BA80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#879F68]">Send an inquiry <ArrowUpRight className="h-4 w-4" /></Link></div></section>
  </main>;
}
