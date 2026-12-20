import source from './enviko-products-91.json';

// A few supplier records place physical forms in the documentation column.
// Keep the import unchanged and omit these values from all document lists.
const catalog = {
  products: source.products.map(p => ({
    id: p.id, name: p.name, slug: p.slug, cas: p.cas, inci_name: p.inci_name,
    group: p.group, grade: p.grade, purity: p.purity, packages: p.packages,
    app_scenario: p.app_scenario, shelf_life: p.shelf_life,
    appearance_type: p.appearance_type.includes('/')
      ? p.certificates.find(label=>/^(powder|liquid)$/i.test(label.trim())) || ''
      : p.appearance_type,
    certificates: p.certificates.filter(label => !/^(powder|liquid)$/i.test(label.trim())),
  })),
};
export type PublicProduct = typeof catalog.products[number];
export default catalog;
