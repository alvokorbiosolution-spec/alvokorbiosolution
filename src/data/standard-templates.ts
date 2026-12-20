// Shared English product copy. Keep commercial terms specific to a quote.
export const seoTitleTemplate = (name: string, grade: string, purity: string) =>
  [name, grade, purity].filter(Boolean).join(' · ');

export const applicationScenarios = {
  cosmetic: {
    title: 'Cosmetic formulation review',
    content: 'Include the formulation type, target pH and processing temperature. Ask for the INCI declaration and confirm compatibility with your base before running a pilot batch.',
  },
  food: {
    title: 'Food formulation review',
    content: 'Specify the food category, destination country and processing conditions. Check permitted uses, limits and labelling requirements for that market before ordering.',
  },
  pharmaceutical: {
    title: 'Pharmaceutical qualification',
    content: 'Identify the required monograph, analytical methods and impurity limits. Have your quality team review the grade and supporting records before qualification.',
  },
  general: {
    title: 'Application review',
    content: 'Share your intended use and destination market so the grade and supporting documents can be checked against your requirements.',
  },
};

export const documentDownloadText = {
  title: 'Request technical documents',
  content: 'Specify the grade, destination and documents you need. Ask which records are available for the proposed batch.',
};

export const samplePolicy = {
  title: 'Planning a sample evaluation',
  content: 'Include the quantity needed for your trial, the destination and any required test methods.\n\nConfirm sample availability, fees, freight and dispatch date before arranging shipment.',
};

export const faqItems = [
  {
    question: 'How do I check a batch against my specification?',
    answer: 'Request the batch certificate of analysis (COA). Compare the assay, units, test methods and acceptance limits with your purchase specification.',
  },
  {
    question: 'Which import documents should I request?',
    answer: 'Check the requirements with your customs broker for the destination and intended use. Include that list in your inquiry.',
  },
  {
    question: 'How do I get a minimum order quantity and lead time?',
    answer: 'Provide the grade, trial and bulk quantities, pack size and delivery location. Ask for a written quote with the minimum order and dispatch date.',
  },
];

export const ctaButtons = {
  downloadCOA: {
    text: 'Download Full COA & TDS',
    variant: 'outline',
  },
  requestSample: {
    text: 'Request a Sample',
    variant: 'default',
  },
  whatsapp: {
    text: 'Chat Via WhatsApp Instantly',
    phoneNumber: '+8613918629532', // 替换为实际WhatsApp号码
  },
};

// ==================== 分组映射：产品分类到应用场景 ====================
export const categoryToScenario: Record<string, 'cosmetic' | 'food' | 'pharmaceutical'> = {
  'Cosmetic Raw Material': 'cosmetic',
  'Food Additive(c2111)': 'food',
  'Food Enzymes(c2613)': 'food',
  'Nutritional Enhancer(c2111)': 'food',
  'Natural Pigment(c2411)': 'food',
  'Vitamin(c2111)': 'food',
  'Pharmaceutical API': 'pharmaceutical',
  'Amino Acid(c2111)': 'food',
  'Sweetener(c2111)': 'food',
};

// ==================== 品级分类映射 ====================
export const gradeTypes = {
  cosmetic: 'Cosmetic Grade',
  food: 'Food Grade',
  pharmaceutical: 'Pharmaceutical Grade',
};

// ==================== 外观类型映射 ====================
export const certificateIcons: Record<string, string> = {
  'REACH': '🇪🇺 REACH',
  'HALAL': '🕌 HALAL',
  'KOSHER': '✡️ KOSHER',
  'FSSC22000': '🍽️ FSSC22000',
  'ISO': '📋 ISO 9001',
  'SGS': '🔬 SGS',
  'GMP': '🏭 GMP',
  'COA': '📄 COA',
  'MSDS': '📋 MSDS',
};

// ==================== 完整产品页面数据接口 ====================
export interface StandardProductPage {
  // SEO首屏
  seoTitle: string;
  heroSubtitle: string;
  
  // 差异化优势（3条）
  advantages: [string, string, string];
  
  // 参数表格
  inciName: string;
  casNo: string;
  purity: string;
  appearance: string;
  packing: string;
  shelfLife: string;
  grade: string;
  
  // 应用场景
  applicationScenario: 'cosmetic' | 'food' | 'pharmaceutical';
  
  // 固定模块（直接引用上方常量）
  documentDownload: typeof documentDownloadText;
  samplePolicy: typeof samplePolicy;
  faq: typeof faqItems;
  cta: typeof ctaButtons;
}

// ==================== 产品数据接口 ====================
export interface AlvokorProduct {
  id: number;
  slug: string;
  cas: string;
  name: string;
  inci_name: string;
  group: string;
  grade: string;
  purity: string;
  packages: string;
  certificates: string[];
  appearance_type: string;
  supplier?: string;
  app_scenario: 'cosmetic' | 'food' | 'pharmaceutical';
  shelf_life: string;
}

export type { StandardProductPage as StandardProductPageType, AlvokorProduct as AlvokorProductType };