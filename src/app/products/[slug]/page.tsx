import MarketLinks from '@/components/MarketLinks';
import PigmentPhoto, { pigmentPhoto } from '@/components/PigmentPhoto';
import InquiryForm from '../../InquiryForm';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft,
  Beaker,
  MessageCircle,
  CheckCircle,
  ShieldCheck,
  Truck,
  HelpCircle,
  FileText,
} from 'lucide-react';

// Import standardized templates
import {
  seoTitleTemplate,
  applicationScenarios,
  documentDownloadText,
  samplePolicy,
  faqItems,
  ctaButtons,
  appearanceTypes,
  categoryToScenario,
  AlvokorProduct,
} from '@/data/standard-templates';

// Import product data
import productDataJson from '@/data/public-catalog';

// Client cases (standardized)
const clientCases = [
  { region: 'India', client: 'Mumbai Cosmetic Factory', feedback: 'Stable quality, full customs support, delivery within 7 days', orderQty: '50kg/month' },
  { region: 'Vietnam', client: 'Ho Chi Minh Skincare Brand', feedback: 'Excellent quality, competitive pricing, seamless import', orderQty: '20kg/batch' },
  { region: 'Thailand', client: 'Bangkok Personal Care', feedback: 'High purity, great customer service', orderQty: '30kg/order' },
];

// Comparison table (standardized)
const comparisonFeatures = [
  { feature: 'Purity', weBenefit: 'Verified by in-house lab batch inspection' },
  { feature: 'Batch Consistency', weBenefit: 'Stable batch-to-batch quality' },
  { feature: 'Customs Documents', weBenefit: 'Full COA/TDS/MSDS for India/SEA' },
  { feature: 'Sample Policy', weBenefit: '10-50g free sample available' },
  { feature: 'Certifications', weBenefit: 'REACH/HALAL/ISO certified' },
];

export default async function StandardProductPage({ params }: { params: Promise<{slug: string}> }) {
  const { slug } = await params;
  const product = (productDataJson.products as AlvokorProduct[]).find(p => p.slug === slug || encodeURIComponent(p.slug) === slug);
  if (!product) notFound();

  if (pigmentPhoto(product.cas)) {
    const variants = productDataJson.products.filter(p => p.cas === product.cas && p.slug !== product.slug);
    return <article className="mx-auto max-w-5xl px-5 py-12">
      <MarketLinks slug={product.slug}/>
      <Link href="/natural-colors" className="text-emerald-800 underline">← Natural colors</Link>
      <div className="mt-6 grid md:grid-cols-2 rounded-3xl overflow-hidden bg-[#f6f8ec]">
        <figure className="relative">
          <PigmentPhoto cas={product.cas} name={product.name} large/>
          <figcaption className="absolute bottom-0 w-full bg-[#06452b] text-white px-5 py-3 text-sm border-t-4 border-lime-400">
            Illustrative image · Confirm shade with a batch sample
          </figcaption>
        </figure>
        <section className="p-6 md:p-10">
          <p className="uppercase tracking-widest text-sm text-emerald-800">Ingredient spotlight</p>
          <h1 className="my-5 text-3xl font-bold text-[#06452b]">{product.name}</h1>
          <dl>{[['CAS',product.cas],['Grade',product.grade],['Listed purity',product.purity],['Form',product.appearance_type],['Packaging',product.packages]].map(([key,value])=>
            <div className="flex justify-between gap-3 border-t border-[#d1dbca] py-3" key={key}><dt>{key}</dt><dd className="font-semibold">{value}</dd></div>)}</dl>
          <p className="my-5 text-sm">Confirm origin, assay basis, permitted uses and market requirements against current documents.</p>
          {variants.map(v=><Link className="block underline text-emerald-800 mb-4" href={'/products/'+v.slug} key={v.id}>Compare {v.name}</Link>)}
          <Button asChild className="bg-emerald-900"><a href="#sample">Request a sample</a></Button>
        </section>
      </div>
      <section id="sample" className="scroll-mt-20 max-w-2xl mx-auto py-10">
        <h2 className="mb-4 text-2xl font-semibold">Samples &amp; specifications</h2>
        <InquiryForm product={product.name} className="grid gap-3">
          <label>Company<input className="mt-1 border rounded-lg p-3 w-full" name="company" required /></label>
          <label>Email<input type="email" className="mt-1 border rounded-lg p-3 w-full" name="email" required /></label>
          <label>Requirements<textarea className="mt-1 border rounded-lg p-3 w-full" name="message" placeholder="Destination, application, quantity and requested documents"/></label>
          <Button type="submit">Prepare sample request</Button>
        </InquiryForm>
      </section>
    </article>;
  }

  // Generate SEO title
  const seoTitle = seoTitleTemplate(
    product.name,
    product.grade,
    product.purity,
    product.certificates
  );

  // Get application scenario
  const scenario = categoryToScenario[product.group] || product.app_scenario || 'cosmetic';
  const appContent = applicationScenarios[scenario];

  // Get appearance description
  const appearanceDesc = appearanceTypes[product.appearance_type] || 'White to off-white powder';

  // Generate advantages based on product
  const advantages = [
    `${product.purity || 'High purity'} verified by in-house lab full batch inspection`,
    `Confirm listed documentation (${product.certificates.slice(0, 3).join('/')}) for the destination market`,
    `In stock, fast delivery within 3-7 working days`,
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Block 1: SEO Hero Banner */}
      <section className="bg-gradient-to-b from-green-50 to-white py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MarketLinks slug={product.slug}/>
          <Link href="/products" className="inline-flex items-center text-gray-600 hover:text-green-600 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>

          {/* Trust Bar */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {product.certificates.slice(0, 4).map((cert, index) => (
              <div key={index} className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-full shadow-sm border">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-gray-700">{cert}</span>
              </div>
            ))}
          </div>

          {/* SEO Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-gray-900 text-center mb-4">
            {seoTitle}
          </h1>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm">
              <CheckCircle className="w-4 h-4" /> India Customs Ready
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">
              <Truck className="w-4 h-4" /> Fast Delivery 3-7 Days
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-orange-50 text-orange-700 rounded-lg text-sm">
              <Beaker className="w-4 h-4" /> Free 10-50g Sample
            </span>
          </div>

          {/* Dual CTA */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700"><a href="#sample">
              <Beaker className="mr-2 h-5 w-5" />
              {ctaButtons.requestSample.text}
            </a></Button>
            <Button asChild variant="outline" size="lg"><a href={`mailto:info@alvokorbio.com?subject=Document%20request%3A%20${encodeURIComponent(product.name)}`}>Request Documents by Email</a></Button>
          </div>
        </div>
      </section>

      {/* Block 2: Core Advantages */}
      <section className="py-8 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Core Advantages</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {advantages.map((adv, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                  <p className="text-gray-700">{adv}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Block 3: Standard Parameter Table */}
      <section className="py-8 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Standard Parameters</h2>
          <Card className="border-0 shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">INCI Name</th>
                  <th className="py-3 px-4 text-left">CAS No.</th>
                  <th className="py-3 px-4 text-left">Purity</th>
                  <th className="py-3 px-4 text-left">Appearance</th>
                  <th className="py-3 px-4 text-left">Packing</th>
                  <th className="py-3 px-4 text-left">Shelf Life</th>
                  <th className="py-3 px-4 text-left">Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-3 px-4 font-medium">{product.inci_name}</td>
                  <td className="py-3 px-4">{product.cas}</td>
                  <td className="py-3 px-4 text-green-700 font-medium">{product.purity}</td>
                  <td className="py-3 px-4">{appearanceDesc}</td>
                  <td className="py-3 px-4">{product.packages}</td>
                  <td className="py-3 px-4">{product.shelf_life}</td>
                  <td className="py-3 px-4 text-green-700">{product.grade}</td>
                </tr>
              </tbody>
            </table>
          </Card>
        </div>
      </section>

      {/* Block 4: Application Scenario */}
      <section className="py-8 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-medium text-gray-900 mb-6">{appContent.title}</h2>
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="prose prose-sm max-w-none text-gray-700">
                {appContent.content.split('\n').map((line, i) => (
                  <p key={i} className="mb-2">{line}</p>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Block 5: Document Download */}
      <section className="py-8 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">{documentDownloadText.title}</h2>
          <p className="text-gray-600 mb-6">{documentDownloadText.content}</p>
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            {['COA', 'TDS', 'MSDS', 'Certificate'].map((doc, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4 text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="font-medium text-gray-900">{doc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button asChild size="lg" className="bg-green-600 hover:bg-green-700"><a href={`mailto:info@alvokorbio.com?subject=Document%20request%3A%20${encodeURIComponent(product.name)}`}>Request Documents by Email</a></Button>
        </div>
      </section>

      {/* Block 6: Unified Sample Policy */}
      <section className="py-8 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-4">{samplePolicy.title}</h2>
              <div className="space-y-3 text-gray-700">
                {samplePolicy.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4" id="sample">Request Your Free Sample</h3>
              <InquiryForm product={product.name} className="space-y-3">
                <input type="text" name="company" required aria-label="Company" placeholder="Company Name" className="w-full px-4 py-3 border rounded-lg" />
                <input type="email" name="email" required aria-label="Email" placeholder="Email Address" className="w-full px-4 py-3 border rounded-lg" />
                <input type="text" name="phone" aria-label="WhatsApp" placeholder="WhatsApp Number" className="w-full px-4 py-3 border rounded-lg" />
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <Beaker className="mr-2 h-5 w-5" />
                  Prepare Sample Email
                </Button>
              </InquiryForm>
            </div>
          </div>
        </div>
      </section>

      {/* Block 7: FAQ + Dual CTA */}
      <section className="py-8 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {faqItems.map((faq, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <HelpCircle className="w-5 h-5 text-green-600 mt-1" />
                    <p className="font-medium text-gray-900">{faq.question}</p>
                  </div>
                  <p className="text-gray-600 ml-7">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Final Dual CTA */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700"><a href="#sample">
              <Beaker className="mr-2 h-5 w-5" />
              {ctaButtons.requestSample.text}
            </a></Button>
            <Button asChild variant="outline" size="lg"><a href={`mailto:info@alvokorbio.com?subject=Document%20request%3A%20${encodeURIComponent(product.name)}`}>Request Documents by Email</a></Button>
          </div>

          {/* WhatsApp CTA */}
          <div className="text-center">
            <a 
              href={`https://wa.me/${ctaButtons.whatsapp.phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              {ctaButtons.whatsapp.text}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}