import {alternatePaths} from '@/data/markets';
import productData from '@/data/enviko-products-91.json';

interface ProductItem {
  slug: string;
  cas: string;
  name: string;
  inci_name: string;
  grade: string;
  purity: string;
  certificates: string[];
}

// Generate static params for all 90+ products
export async function generateStaticParams() {
  const products = (productData as { products: ProductItem[] }).products;
  
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const products = (productData as { products: ProductItem[] }).products;
  const product = products.find((p) => p.slug === resolvedParams.slug || encodeURIComponent(p.slug) === resolvedParams.slug);
  
  if (!product) {
    return {
      title: 'Product Not Found | Alvokor Bio',
    };
  }

  return {
    alternates: { canonical: alternatePaths(product.slug).en, languages: alternatePaths(product.slug) },
    title: [product.name, product.grade, product.purity].filter(Boolean).join(' '),
    description: product.name + ' CAS ' + product.cas + '. Request specifications, sample availability and documentation.',
    keywords: [product.name, product.cas, product.inci_name, product.grade, 'cosmetic raw material', 'India customs', 'free sample'].join(','),
  };
}

// Empty layout - just pass children through
export default function ProductLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return children;
}