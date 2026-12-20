import {alternatePaths} from '@/data/markets';
import Catalog from './Catalog';

export const metadata = {alternates:{canonical:'/products',languages:alternatePaths()}};
import catalog from '@/data/public-catalog';

export default function ProductsPage() {
  return <Catalog products={catalog.products} />;
}
