'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, SlidersHorizontal, PackageSearch } from 'lucide-react';
import type { PublicProduct } from '@/data/public-catalog';

const PAGE_SIZE = 24;
const categories = [
  'Natural Colors',
  'Botanical Extracts',
  'Cosmetic Ingredients',
  'Food Ingredients',
  'Nutrition Ingredients',
  'Amino Acids',
  'Sweeteners',
  'Vitamins',
  'Food Enzymes',
  'Feed Ingredients',
  'Minerals',
  'Bio-Based Materials',
  'Pharmaceutical Ingredients',
];

const gradeLabel = (value: string) => value || 'Grade on request';

export default function Catalog({ products }: { products: PublicProduct[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [grade, setGrade] = useState('All grades');
  const [page, setPage] = useState(1);

  const categoryOptions = useMemo(() => ['All categories', ...Array.from(new Set(products.map((p) => p.category))).sort()], [products]);
  const grades = useMemo(() => ['All grades', ...Array.from(new Set(products.map((p) => p.grade).filter(Boolean))).sort()], [products]);
  const filtered = useMemo(() => products.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || [p.name, p.inci_name, p.cas, p.group].some((v) => (v || '').toLowerCase().includes(q));
    return matchesQuery && (category === 'All categories' || p.category === category) && (grade === 'All grades' || p.grade === grade);
  }), [products, query, category, grade]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => { setQuery(''); setCategory('All categories'); setGrade('All grades'); setPage(1); };

  return (
    <main className="min-h-screen bg-[#F7F8F6]">
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#6E8956]">Alvokor · Ingredient sourcing</p>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#333333] md:text-5xl">Ingredient catalogue</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#666666]">Explore our B2B ingredient range by application, grade and CAS number. Share your target market and specification to request a product review.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="border-l-2 border-[#A1BA80] pl-4"><div className="text-3xl font-semibold text-[#333333]">{products.length}</div><div className="mt-1 text-xs text-[#777777]">Catalogue entries</div></div>
              <div className="border-l-2 border-[#A1BA80] pl-4"><div className="text-3xl font-semibold text-[#333333]">{new Set(products.map((p) => p.category)).size}</div><div className="mt-1 text-xs text-[#777777]">Application groups</div></div>
              <div className="col-span-2 border-l-2 border-[#A1BA80] pl-4 sm:col-span-1"><div className="text-3xl font-semibold text-[#333333]">B2B</div><div className="mt-1 text-xs text-[#777777]">Sourcing support</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="rounded-xl border border-[#E3E6DF] bg-white p-4 shadow-[0_8px_30px_rgba(35,50,30,0.04)] md:p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#333333]"><SlidersHorizontal className="h-4 w-4 text-[#78945F]" /> Refine catalogue</div>
          <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
            <label className="relative block">
              <span className="sr-only">Search ingredients</span>
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8F84]" />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search ingredient, INCI or CAS..." className="h-11 w-full rounded-md border border-[#D9D9D9] bg-white pl-10 pr-3 text-sm text-[#333333] outline-none transition focus:border-[#A1BA80] focus:ring-2 focus:ring-[#A1BA80]/20" />
            </label>
            <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="h-11 rounded-md border border-[#D9D9D9] bg-white px-3 text-sm text-[#444444] outline-none focus:border-[#A1BA80]">
              <option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={grade} onChange={(e) => { setGrade(e.target.value); setPage(1); }} className="h-11 rounded-md border border-[#D9D9D9] bg-white px-3 text-sm text-[#444444] outline-none focus:border-[#A1BA80]">
              {grades.map((item) => <option key={item}>{item}</option>)}
            </select>
            <button onClick={reset} className="h-11 rounded-md border border-[#D9D9D9] px-4 text-sm font-medium text-[#555555] transition hover:border-[#A1BA80] hover:text-[#526B3F]">Reset</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-6">
          <p className="text-sm text-[#666666]">Showing <strong className="text-[#333333]">{filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong className="text-[#333333]">{filtered.length}</strong> matching ingredients</p>
          <p className="text-xs text-[#858A80]">Specifications and availability are confirmed per inquiry.</p>
        </div>

        {visible.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((product) => (
            <article key={product.id} className="group flex min-h-[218px] flex-col rounded-lg border border-[#E1E4DE] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#A1BA80] hover:shadow-[0_12px_32px_rgba(45,60,35,0.08)]">
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="rounded-sm bg-[#EEF3E8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#617B4A]">{product.category}</span>
                <span className="text-[11px] text-[#92978D]">#{String(product.id).padStart(3, '0')}</span>
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#333333]">{product.name}</h2>
              <p className="mt-2 text-xs text-[#888D83]">{product.inci_name ? 'INCI: ' + product.inci_name : 'Ingredient specification available on request'}</p>
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#ECEEE9] pt-4 text-xs">
                <div><dt className="text-[#999E95]">CAS</dt><dd className="mt-1 font-medium text-[#454A42]">{product.cas || 'On request'}</dd></div>
                <div><dt className="text-[#999E95]">Grade</dt><dd className="mt-1 font-medium text-[#454A42]">{gradeLabel(product.grade)}</dd></div>
              </dl>
              <Link href={`/products/${product.slug}`} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#637D4C] transition group-hover:gap-3">View product details <ArrowUpRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div> : <div className="rounded-xl border border-dashed border-[#C9D1C1] bg-white px-6 py-16 text-center"><PackageSearch className="mx-auto h-9 w-9 text-[#A1BA80]" /><h2 className="mt-4 text-lg font-semibold text-[#333333]">No matching ingredients</h2><p className="mt-2 text-sm text-[#777777]">Try a different name, CAS number or category.</p><button onClick={reset} className="mt-5 text-sm font-semibold text-[#637D4C] underline underline-offset-4">Clear filters</button></div>}

        {pageCount > 1 && <nav aria-label="Catalogue pagination" className="mt-9 flex items-center justify-center gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded-md border border-[#D9D9D9] px-4 py-2 text-sm disabled:opacity-40">Previous</button>
          <span className="px-3 text-sm text-[#666666]">Page {page} of {pageCount}</span>
          <button disabled={page === pageCount} onClick={() => setPage((p) => Math.min(pageCount, p + 1))} className="rounded-md border border-[#D9D9D9] px-4 py-2 text-sm disabled:opacity-40">Next</button>
        </nav>}
      </section>
      <section className="border-t border-[#E2E5DF] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div><h2 className="text-xl font-semibold text-[#333333]">Need a specific grade or document?</h2><p className="mt-2 text-sm text-[#777777]">Send us your target application, destination market and required quantity.</p></div>
          <Link href="/contact" className="inline-flex items-center justify-center rounded-md bg-[#A1BA80] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#879F68]">Send an ingredient inquiry <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
