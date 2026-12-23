import { alternatePaths } from '@/data/markets';
import productData from '@/data/public-catalog';

export async function generateStaticParams() {
  return productData.products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productData.products.find((item) => item.slug === slug);

  if (!product) return { title: 'Product Not Found | Alvokor Bio' };

  return {
    alternates: { canonical: alternatePaths(product.slug).en, languages: alternatePaths(product.slug) },
    title: [product.name, product.grade, product.purity].filter(Boolean).join(' · '),
    description: [product.name, product.cas ? 'CAS ' + product.cas : '', 'Request specifications, sample availability and batch documentation.'].filter(Boolean).join('. '),
    keywords: [product.name, product.cas, product.inci_name, product.grade, 'B2B ingredient supplier'].filter(Boolean).join(','),
  };
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return children;
}
