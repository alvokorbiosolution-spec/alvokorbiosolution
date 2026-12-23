import source from './master-products.json';

export type PublicProduct = typeof source.products[number];
export type AlvokorProduct = PublicProduct;

const catalog = {
  products: source.products.filter((product) => product.publication_status !== 'Hold for IP / claims review') as PublicProduct[],
};

export default catalog;
