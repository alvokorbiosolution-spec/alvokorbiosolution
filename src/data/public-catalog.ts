import source from './master-products.json';

export type PublicProduct = typeof source.products[number];
export type AlvokorProduct = PublicProduct;

const catalog = {
  products: source.products as PublicProduct[],
};

export default catalog;
