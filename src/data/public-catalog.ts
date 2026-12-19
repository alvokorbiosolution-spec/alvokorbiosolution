import source from './enviko-products-91.json';

// A few supplier records place physical forms in the documentation column.
// Keep the import unchanged and omit these values from all document lists.
const catalog = {
  products: source.products.map(p => ({
    ...p,
    appearance_type: p.appearance_type.includes('/')
      ? p.certificates.find(label=>/^(powder|liquid)$/i.test(label.trim())) || ''
      : p.appearance_type,
    certificates: p.certificates.filter(label => !/^(powder|liquid)$/i.test(label.trim())),
  })),
};
export default catalog;
