'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Ingredients', href: '/products' },
  { name: 'Natural Colors', href: '/natural-colors' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Formulation Support', href: '/formulation-support' },
  { name: 'Insights', href: '/blog' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E6E9E2] bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" aria-label="Alvokor home">
          <span className="relative block h-12 w-12 shrink-0"><Image src="/logo.jpg" alt="Alvokor" fill priority sizes="48px" className="object-contain" /></span>
          <span className="hidden sm:block"><span className="block text-[17px] font-semibold tracking-[0.12em] text-[#333333]">ALVOKOR</span><span className="mt-0.5 block text-[9px] uppercase tracking-[0.2em] text-[#8B9284]">Biosolution</span></span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="text-[13px] font-medium text-[#4C5149] transition hover:text-[#718B58]">{item.name}</Link>)}
        </div>
        <Link href="/contact" className="hidden items-center gap-2 rounded-md bg-[#A1BA80] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#879F68] lg:inline-flex">Request a quote <ArrowUpRight className="h-4 w-4" /></Link>
        <button type="button" className="inline-flex items-center justify-center rounded-md p-2 text-[#333333] lg:hidden" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
      </nav>
      {mobileMenuOpen && <div className="border-t border-[#E6E9E2] bg-white px-5 py-4 shadow-lg lg:hidden"><div className="mx-auto max-w-7xl space-y-1">{navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-md px-3 py-3 text-sm font-medium text-[#454A42] hover:bg-[#F3F5F0]">{item.name}</Link>)}<Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#A1BA80] px-4 py-3 text-sm font-semibold text-white">Request a quote <ArrowUpRight className="h-4 w-4" /></Link></div></div>}
    </header>
  );
}
