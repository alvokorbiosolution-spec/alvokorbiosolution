import Link from 'next/link';
import {alternatePaths} from '@/data/markets';

export default function MarketLinks({slug}:{slug?:string}) {
  const paths=alternatePaths(slug);
  return <nav aria-label="Languages" className="flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
    <Link href={paths.en} lang="en">English</Link>
    <Link href={paths.de} lang="de">Deutsch</Link>
    <Link href={paths.es} lang="es">Español</Link>
    <Link href={paths.fr} lang="fr">Français</Link>
  </nav>;
}
