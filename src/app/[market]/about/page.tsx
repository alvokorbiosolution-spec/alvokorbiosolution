import Link from 'next/link';
import {notFound} from 'next/navigation';
import {company, companyPaths} from '@/data/company';
import {labels, locales, type Market} from '@/data/markets';

type Props = {params: Promise<{market: Market}>};
export const dynamicParams = false;
export const generateStaticParams = () => locales.map(market => ({market}));

export async function generateMetadata({params}: Props) {
  const {market} = await params;
  if (!locales.includes(market)) notFound();
  return {
    title: company[market].title,
    description: company[market].summary,
    alternates: {canonical: companyPaths[market], languages: companyPaths},
  };
}

export default async function CompanyPage({params}: Props) {
  const {market} = await params;
  if (!locales.includes(market)) notFound();
  const t = company[market];
  const l = labels[market];
  const body = [l.ask, '', ...[t.product, ...l.fields].map(field => field+' — ')].join('\r\n');
  const email = 'mailto:info@alvokorbio.com?subject='+encodeURIComponent(l.subject)+'&body='+encodeURIComponent(body);
  return <article lang={market} className="mx-auto max-w-6xl p-6 md:py-14">
    <nav className="flex flex-wrap gap-5 text-sm underline underline-offset-4">
      {(['en', ...locales] as const).map(lang => <Link key={lang} href={companyPaths[lang]}
        lang={lang} aria-current={market===lang?'page':undefined}>
        {{en:'English',de:'Deutsch',es:'Español',fr:'Français'}[lang]}</Link>)}
    </nav>
    <h1 className="mt-10 text-4xl font-semibold">{t.title}</h1>
    <p className="my-6 max-w-3xl text-lg leading-relaxed">{t.summary}</p>
    <Link href={'/'+market} className="underline underline-offset-4">{l.back} →</Link>
    <h2 className="mt-12 text-2xl font-medium">{t.heading}</h2>
    <ol className="my-6 grid gap-4 md:grid-cols-3">
      {t.steps.map(([title, text], i) => <li key={title} className="min-w-0 rounded-2xl bg-[#f6f8ec] p-6 [overflow-wrap:anywhere]">
        <span className="text-sm text-emerald-800">0{i+1}</span>
        <h3 className="my-3 text-xl font-medium">{title}</h3><p>{text}</p>
      </li>)}
    </ol>
    <p className="my-4">{t.hint}</p>
    <a href={email} className="inline-block rounded-3xl bg-emerald-900 px-6 py-3 text-white">{t.action} →</a>
  </article>;
}
