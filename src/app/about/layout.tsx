import {companyPaths} from '@/data/company';

export const metadata = {
  title: 'About Alvokor',
  description: 'Shanghai Alvokor Biotechnology Co., Ltd. works with manufacturers in China to source ingredients for cosmetics, nutraceuticals and animal nutrition.',
  alternates: {canonical: companyPaths.en, languages: companyPaths},
};

export default function AboutLayout({children}: {children: React.ReactNode}) {
  return children;
}
