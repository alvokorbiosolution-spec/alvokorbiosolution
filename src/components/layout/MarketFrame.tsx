'use client';

import Image from 'next/image';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, type ReactNode} from 'react';
import {locales} from '@/data/markets';

const menus = {
  de: ['Katalog', 'Farbstoffe', 'Kontakt', 'Datenschutzhinweise anfordern', 'Hauptmenü'],
  es: ['Catálogo', 'Colorantes', 'Contacto', 'Solicitar la política de privacidad', 'Menú principal'],
  fr: ['Catalogue', 'Colorants', 'Contact', 'Demander la politique de confidentialité', 'Menu principal'],
};

export default function MarketFrame({children, header, footer}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const segment = usePathname().split('/')[1];
  const market = locales.find(code => code === segment);
  useEffect(() => {
    document.documentElement.lang = market || 'en';
  }, [market]);

  if (!market) return <>{header}<main className="flex-grow pt-16">{children}</main>{footer}</>;
  const [catalog, colors, contact, privacy, menu] = menus[market];
  const home = '/' + market;
  return <div lang={market} className="flex min-h-screen flex-col text-emerald-950">
    <header className="sticky top-0 z-50 border-b bg-white">
      <nav aria-label={menu} className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 text-xs font-medium sm:px-6 sm:text-base">
        <Link href={home}><Image src="/logo.jpg" width={48} height={48} alt="Alvokor" /></Link>
        <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-7">
          <Link href={home}>{catalog}</Link>
          <Link href={home+'#colors'}>{colors}</Link>
          <a className="rounded-full bg-emerald-900 px-3 py-2 text-white" href="#contact">{contact}</a>
        </div>
      </nav>
    </header>
    <main className="grow">{children}</main>
    <footer id="contact" className="bg-emerald-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
        <div><h2 className="mb-3 font-semibold">Alvokor · {contact}</h2>
          <a className="underline" href="mailto:info@alvokorbio.com">info@alvokorbio.com</a>
        </div>
        <div className="flex flex-col gap-3 underline">
          <a href={'mailto:info@alvokorbio.com?subject='+encodeURIComponent(privacy)}>{privacy}</a>
          <Link href={home+"/about"}>{{de:"Über Alvokor",es:"Sobre Alvokor",fr:"À propos d’Alvokor"}[market]}</Link>
          <Link href="/" lang="en">Alvokor · English ↗</Link>
        </div>
      </div>
    </footer>
  </div>;
}
