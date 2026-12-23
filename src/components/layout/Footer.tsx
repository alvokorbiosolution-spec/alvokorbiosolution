import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#D9D9D9] bg-[#333333] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <div className="text-lg font-semibold tracking-[0.16em]">ALVOKOR</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#A1BA80]">Biosolution</div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">B2B ingredient sourcing and supply coordination for cosmetic, food, nutrition and specialty applications.</p>
        </div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1BA80]">Explore</h2><ul className="mt-5 space-y-3 text-sm text-white/75"><li><Link href="/about" className="hover:text-white">About Alvokor</Link></li><li><Link href="/products" className="hover:text-white">Ingredient catalogue</Link></li><li><Link href="/natural-colors" className="hover:text-white">Natural colors</Link></li><li><Link href="/solutions" className="hover:text-white">Solutions</Link></li><li><Link href="/formulation-support" className="hover:text-white">Formulation support</Link></li><li><Link href="/blog" className="hover:text-white">Insights</Link></li></ul></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1BA80]">Applications</h2><ul className="mt-5 space-y-3 text-sm text-white/75"><li>Cosmetics & personal care</li><li>Food & beverages</li><li>Nutrition</li><li>Feed ingredients</li><li>Natural color applications</li></ul></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1BA80]">Contact</h2><ul className="mt-5 space-y-4 text-sm text-white/75"><li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A1BA80]" /><a href="mailto:info@alvokorbio.com" className="hover:text-white">info@alvokorbio.com</a></li><li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A1BA80]" /><a href="https://wa.me/8613918629532" className="hover:text-white">WhatsApp +86 139 1862 9532</a></li><li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A1BA80]" />Shanghai, China</li></ul><Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C5D5B0] hover:text-white">Send an inquiry <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
      <div className="border-t border-white/15"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-8"><span>© {new Date().getFullYear()} Shanghai Alvokor Biotechnology Co., Ltd.</span><span>Product specifications, documents and availability are confirmed per inquiry.</span></div></div>
    </footer>
  );
}
