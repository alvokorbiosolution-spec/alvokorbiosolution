import source from './master-products.json';

export type PublicProduct = {
  id: number;
  slug: string;
  name: string;
  inci_name?: string;
  cas?: string;
  group: string;
  category: string;
  grade?: string;
  purity?: string;
  packages?: string;
  certificates?: string[];
  appearance_type?: string;
  app_scenario?: string;
  shelf_life?: string;
  source?: string;
  data_status?: string;
  catalogue_volumes?: string[];
  catalogue_grade_options?: string[];
  catalogue_moq_options?: string[];
  applications?: string[];
  publication_status?: string;
};

export type AlvokorProduct = PublicProduct;

const catalog = {
  products: source.products.filter((product) => product.publication_status !== 'Hold for IP / claims review') as PublicProduct[],
};

export default catalog;
