"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { Locale } from "@/sanity/lib/locales";

interface HeaderProps {
  locale?: Locale;
  translations?: Array<{ language: string; slug: string }>;
  isBlogPost?: boolean;
}

export default function Header({ locale: localeProp, translations = [], isBlogPost = false }: HeaderProps) {
  const params = useParams();
  const locale = localeProp || (params?.locale as Locale) || "en";

  const localizedHome = `/${locale}`;

  const content = {
    hi: {
      brand: "codelab",
      articles: "लेख",
      translator: "लाइव अनुवादक",
      authors: "लेखक",
      community: "समुदाय",
    },
    de: {
      brand: "codelab",
      articles: "ARTIKEL",
      translator: "LIVE-ÜBERSETZER",
      authors: "AUTOREN",
      community: "COMMUNITY",
    },
    es: {
      brand: "codelab",
      articles: "ARTÍCULOS",
      translator: "TRADUCTOR",
      authors: "AUTORES",
      community: "COMUNIDAD",
    },
    en: {
      brand: "codelab",
      articles: "ARTICLES",
      translator: "LIVE TRANSLATOR",
      authors: "Authors",
      community: "Community",
    },
  }[locale];

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-zinc-300">
        {/* Left Brand / Logo */}
        <Link href={localizedHome} className="flex items-center space-x-3 group">
          <span className="w-8 h-8 rounded-lg bg-linear-to-tr from-red-600 via-red-500 to-rose-400 flex items-center justify-center text-white font-black text-sm shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
            &lt;/&gt;
          </span>
          <span className="text-xl font-black lowercase tracking-tight text-white group-hover:text-red-500 transition-colors">
            {content.brand}
          </span>
        </Link>

        {/* Center Nav Items */}
        <nav className="hidden md:flex items-center space-x-8 font-semibold">
          <Link href={localizedHome} className="hover:text-white transition-colors">
            {content.articles}
          </Link>
          <Link href={`/${locale}/translator`} className="hover:text-white transition-colors flex items-center gap-1.5">
            <span>{content.translator}</span>
            <span className="bg-red-500/20 text-red-400 text-[9px] px-1.5 py-0.5 rounded border border-red-500/30">
              FREE
            </span>
          </Link>
          <a href="#community" className="hover:text-white transition-colors">
            {content.community}
          </a>
        </nav>

        {/* Right Language Selector */}
        <div className="flex items-center space-x-4">
          <LanguageSwitcher
            currentLocale={locale}
            translations={translations}
            isBlogPost={isBlogPost}
          />
        </div>
      </div>
    </header>
  );
}
