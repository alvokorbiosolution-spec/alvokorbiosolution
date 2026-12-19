'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  FlaskConical, 
  Warehouse, 
  ShieldCheck,
  Globe,
  ArrowRight,
  Star,
  ChevronRight,
  Building2,
  Microscope,
  Award,
  Users,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  FileText,
  CheckCircle2,
  TestTube,
  Leaf,
  Heart,
  Droplets,
  Sparkles
} from 'lucide-react';

export default function HomePage() {
  const t = useTranslations('home');

  const advantages = [
    { icon: Warehouse, title: 'Multi-Supplier Sourcing', desc: 'Aggregated supply from 8+ partner factories, offering competitive pricing and flexible MOQ options' },
    { icon: ShieldCheck, title: 'Quality Control & Compliance', desc: 'All products backed by cGMP, FDA, REACH, KOSHER, HALAL, ISO 22000 — full documentation package' },
    { icon: Globe, title: 'Global Logistics Network', desc: 'Reliable shipping via DHL, FedEx, sea freight; warehouses in Shanghai, Guangzhou & overseas hubs' },
    { icon: MessageCircle, title: 'Technical & Regulatory Support', desc: 'Registration dossiers, spec sheets, MSDS, COA, and customs clearance assistance for all markets' },
  ];

  const productCategories = [
    {
      icon: Leaf,
      title: 'Botanicals & Plant Actives',
      subtitle: 'Plant-Based Bioactives & Extracts',
      products: [
        { name: 'Pomegranate Extract', cas: '84961-57-9' },
        { name: 'Green Tea Extract', cas: '84650-60-2' },
        { name: 'Centella Asiatica', cas: '16830-15-2' },
      ],
      image: '/category-extracts.jpg',
      href: '/products?category=extracts',
    },
    {
      icon: Sparkles,
      title: 'Cosmetic Peptides & Actives',
      subtitle: 'Skin & Hair Active Ingredients',
      products: [
        { name: 'Acetyl Hexapeptide-8', cas: '616204-22-9' },
        { name: 'Palmitoyl Pentapeptide-4', cas: '214047-00-4' },
        { name: 'Copper Tripeptide-1', cas: '89030-95-5' },
      ],
      image: '/category-peptides.jpg',
      href: '/products?category=peptides',
    },
    {
      icon: Droplets,
      title: 'Functional Sugars & Aminos',
      subtitle: 'Sugar & Amino Derivatives',
      products: [
        { name: 'N-Acetylglucosamine', cas: '7512-17-6' },
        { name: 'Hyaluronic Acid', cas: '9004-61-9' },
        { name: 'Sodium Hyaluronate', cas: '9067-32-7' },
      ],
      image: '/category-sugars.jpg',
      href: '/products?category=sugars',
    },
    {
      icon: Heart,
      title: 'Food & Feed Additives',
      subtitle: 'Nutritional & Feed Grade Ingredients',
      products: [
        { name: 'L-Arginine', cas: '74-79-3' },
        { name: 'L-Glutamine', cas: '56-85-9' },
        { name: 'Taurine', cas: '107-35-7' },
      ],
      image: '/category-feed.jpg',
      href: '/products?category=feed',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* ========== Module 1: B2B Hero Banner ========== */}
      <section className="relative min-h-[660px] flex items-center overflow-hidden bg-[#F5F6F4] pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_24%,rgba(161,186,128,0.24),transparent_42%),linear-gradient(115deg,#FFFFFF_0%,#F5F6F4_58%,#E9EDE7_100%)]" />
        <div className="absolute right-[-8rem] top-16 h-[34rem] w-[34rem] rounded-full border border-[#A1BA80]/25" />
        <div className="absolute right-[-3rem] top-28 h-[24rem] w-[24rem] rounded-full border border-[#A1BA80]/30" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A1BA80]/50 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#657B69]">Alvokor Biosolution · Global B2B Ingredient Supply</p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#333333] sm:text-5xl lg:text-[3.65rem]">Advanced Ingredients.<span className="block text-[#657B69]">Reliable Global Supply.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#525B55]">Natural colors, cosmetic ingredients, nutraceutical and food &amp; feed raw materials for manufacturers, formulators and distributors worldwide.</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#66716A]">Ingredient sourcing, supplier coordination and technical documentation support for your B2B procurement needs.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/products"><Button size="lg" className="border border-[#A1BA80] bg-[#A1BA80] px-8 font-semibold text-[#333333] hover:bg-[#91AA70]">Explore Ingredients <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/contact"><Button size="lg" variant="outline" className="border border-[#D9D9D9] bg-white/80 px-8 font-semibold text-[#333333] hover:border-[#A1BA80] hover:bg-[#F5F6F4]">Request a Quote <MessageCircle className="ml-2 h-4 w-4" /></Button></Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#66716A]">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#A1BA80]" /> B2B ingredient sourcing</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#A1BA80]" /> Technical documents</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#A1BA80]" /> Global supply coordination</span>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D9D9D9] pt-5 text-sm text-[#525B55]">
              <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-[#657B69]" /> info@alvokorbio.com</span>
              <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-[#657B69]" /> +86 13918629532</span>
            </div>
          </div>
          <div className="relative hidden min-h-[430px] items-center justify-center lg:flex">
            <div className="absolute inset-8 rounded-[2.5rem] border border-[#A1BA80]/35 bg-white/45 shadow-[0_24px_80px_rgba(51,51,51,0.06)]" />
            <div className="relative w-full max-w-md rounded-[2rem] border border-[#D9D9D9] bg-white/90 p-8 shadow-[0_24px_70px_rgba(51,51,51,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#829477]">Ingredient Portfolio</p>
              <div className="mt-5 space-y-4">
                {[
                  { title: 'Natural Colors', detail: 'Plant-derived color ingredients' },
                  { title: 'Cosmetic Ingredients', detail: 'Functional actives and specialty raw materials' },
                  { title: 'Nutraceutical Ingredients', detail: 'Nutritional and wellness raw materials' },
                  { title: 'Food & Feed Ingredients', detail: 'Ingredients for industrial applications' },
                ].map((item, index) => <div key={item.title} className="flex items-start gap-4 border-b border-[#D9D9D9]/70 pb-4 last:border-0 last:pb-0"><span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A1BA80]/20 text-sm font-semibold text-[#657B69]">0{index + 1}</span><div><p className="font-semibold text-[#333333]">{item.title}</p><p className="mt-1 text-sm text-[#66716A]">{item.detail}</p></div></div>)}
              </div>
              <p className="mt-6 border-t border-[#D9D9D9] pt-4 text-xs leading-6 text-[#66716A]">Product specifications and supply details are confirmed for each inquiry.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== Module 2: Core Advantages (4 Cards) ========== */}
      <section className="py-20 px-4 bg-[#F5F6F4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[32px] font-bold text-center text-[#333333] mb-4 font-[family-name:var(--font-montserrat)]">
            Why Choose Alvokor
          </h2>
          <p className="text-center text-[#525B55] mb-12 max-w-2xl mx-auto">
            Ingredient sourcing and supply coordination for manufacturers, formulators and distributors
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {advantages.map((item, index) => (
              <Card 
                key={index} 
                className="group border-none shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-lg bg-[#A1BA80]/5 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-[#A1BA80]" />
                  </div>
                  <h3 className="text-[22px] font-semibold text-[#333333] mb-3 font-[family-name:var(--font-montserrat)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#525B55] leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <span className="text-xs text-[#657B69] font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-3 h-3" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Module 3: Product Categories ========== */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] font-bold text-[#333333] mb-4 font-[family-name:var(--font-montserrat)]">
              Core Product Categories
            </h2>
            <p className="text-[#525B55]">4 major product lines covering cosmetic, nutraceutical & feed applications</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.map((category, index) => (
              <Link key={index} href={category.href} className="group">
                <Card className="border-none shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <div className="h-48 bg-[#F5F6F4] relative overflow-hidden rounded-t-lg">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#A1BA80]/10 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <category.icon className="w-8 h-8 text-[#A1BA80]" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-[22px] font-semibold text-[#333333] mb-1 font-[family-name:var(--font-montserrat)]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#7C847D] mb-4">{category.subtitle}</p>
                      <div className="space-y-2 mb-4">
                        {category.products.map((product, pIndex) => (
                          <div key={pIndex} className="flex items-center justify-between text-sm">
                            <span className="text-[#333333]">{product.name}</span>
                            <span className="text-[13px] text-[#657B69] font-mono">{product.cas}</span>
                          </div>
                        ))}
                      </div>
                      <span className="text-sm text-[#A1BA80] font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Category <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Module 4: Supplier Network & Quality Support ========== */}
      <section className="py-20 px-4 bg-[#F5F6F4] text-[#333333]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#829477]">Sourcing &amp; Supply</p>
            <h2 className="mb-5 text-[32px] font-bold font-[family-name:var(--font-montserrat)]">A Practical Partner for Ingredient Procurement</h2>
            <p className="mb-8 leading-7 text-[#525B55]">We coordinate with ingredient manufacturers and specialist suppliers to help global B2B buyers evaluate raw materials, obtain product documentation and discuss supply requirements.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="border-l-2 border-[#A1BA80] pl-4"><h3 className="font-semibold">Supplier Coordination</h3><p className="mt-2 text-sm leading-6 text-[#66716A]">Product and supplier communication for sourcing enquiries.</p></div>
              <div className="border-l-2 border-[#A1BA80] pl-4"><h3 className="font-semibold">Quality Documentation</h3><p className="mt-2 text-sm leading-6 text-[#66716A]">Product-specific specifications and available quality documents.</p></div>
              <div className="border-l-2 border-[#A1BA80] pl-4"><h3 className="font-semibold">Sample Coordination</h3><p className="mt-2 text-sm leading-6 text-[#66716A]">Discuss sample availability, quantities and shipping arrangements.</p></div>
              <div className="border-l-2 border-[#A1BA80] pl-4"><h3 className="font-semibold">Export Support</h3><p className="mt-2 text-sm leading-6 text-[#66716A]">Coordinate logistics and documentation according to each order.</p></div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#D9D9D9] bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#829477]">For B2B Buyers</p>
            <h3 className="mt-3 text-2xl font-semibold text-[#333333]">From Product Enquiry to Supply Discussion</h3>
            <ol className="mt-7 space-y-5">
              {['Share the ingredient name, grade and intended application','Review available specifications and technical documents','Discuss sample requirements, MOQ and target quantity','Confirm quotation, lead time and shipping details'].map((step, index) => <li key={step} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A1BA80]/25 text-sm font-semibold text-[#526B4B]">0{index + 1}</span><span className="pt-1 text-sm leading-6 text-[#525B55]">{step}</span></li>)}
            </ol>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#526B4B] hover:gap-3">Discuss Your Requirements <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ========== Module 5: Technical Documentation ========== */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#829477]">Technical Support</p>
            <h2 className="mb-4 text-[32px] font-bold text-[#333333] font-[family-name:var(--font-montserrat)]">Documentation for Informed Sourcing</h2>
            <p className="text-[#525B55]">Request product-specific technical and quality documents as part of your ingredient evaluation.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Product Specifications', detail: 'Product identity, grade and key parameters', icon: FileText },
              { title: 'COA', detail: 'Certificate of Analysis, subject to product and batch availability', icon: ShieldCheck },
              { title: 'TDS', detail: 'Technical Data Sheet for product evaluation', icon: TestTube },
              { title: 'SDS', detail: 'Safety Data Sheet for handling and review', icon: CheckCircle2 },
            ].map((item) => <div key={item.title} className="rounded-xl border border-[#D9D9D9] bg-[#F5F6F4] p-6"><item.icon className="mb-4 h-6 w-6 text-[#657B69]" /><h3 className="font-semibold text-[#333333]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#66716A]">{item.detail}</p></div>)}
          </div>
        </div>
      </section>

      {/* ========== Module 6: Bottom CTA / Inquiry Section ========== */}
      <section className="py-20 px-4 bg-[#A1BA80] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[32px] font-bold mb-4 font-[family-name:var(--font-montserrat)]">
            Discuss Your Ingredient Requirements
          </h2>
          <p className="text-[#525B55] mb-8 max-w-2xl mx-auto">
            Contact our team to discuss product specifications, target grades, sample availability and bulk supply requirements.
          </p>
          <Link href="/contact">
            <Button 
              size="lg" 
              className="bg-[#333333] text-white hover:bg-[#525B55] font-semibold px-10 py-6 text-lg"
            >
              Request a B2B Quote
              <MessageCircle className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-[#66716A]">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> info@alvokorbio.com
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +86 13918629532
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Shanghai, China
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}