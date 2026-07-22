"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { Locale } from "@/sanity/lib/locales";

interface HeaderProps {
  locale?: Locale;
  translations?: Array<{ language: string; slug: string }>;
  isBlogPost?: boolean;
}

export default function Header({ locale: localeProp, translations = [], isBlogPost = false }: HeaderProps) {
  const params = useParams();
  const pathname = usePathname();
  const locale = localeProp || (params?.locale as Locale) || "en";
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const navLinks = [
    { href: localizedHome, label: content.articles, key: "articles" },
    { href: `/${locale}/translator`, label: content.translator, key: "translator", badge: "FREE" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <div className="sticky top-0 z-50 w-full px-4 pt-4">
      <header className="mx-auto max-w-6xl rounded-xl border border-[#B08D57]/20 bg-[#18120F]/85 backdrop-blur-md shadow-[0_8px_30px_-16px_rgba(0,0,0,0.6)] transition-colors duration-200">
        <div className="flex h-14 items-center justify-between px-5 font-mono text-xs uppercase tracking-widest text-[#DCD7CE]/80">
          {/* Left Brand / Logo */}
          <Link href={localizedHome} className="flex items-center space-x-3 group shrink-0">
            <span className="w-8 h-8 rounded-md bg-[#E31C1C] flex items-center justify-center text-[#F2F0ED] font-black text-sm transition-colors group-hover:bg-[#6E0F14]">
              &lt;/&gt;
            </span>
            <span className="text-xl font-black lowercase tracking-tight text-[#F2F0ED] group-hover:text-[#E31C1C] transition-colors">
              {content.brand}
            </span>
          </Link>

          {/* Center Nav Items */}
          <nav className="hidden md:flex items-center space-x-1 font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors ${
                  isActive(link.href) ? "text-[#F2F0ED]" : "hover:text-[#F2F0ED]"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="bg-transparent text-[#E31C1C] text-[9px] px-1.5 py-0.5 rounded-full border border-[#E31C1C]/50">
                    {link.badge}
                  </span>
                )}
                {isActive(link.href) && (
                  <span className="absolute left-3 right-3 -bottom-px h-0.5 bg-[#E31C1C] rounded-full" />
                )}
              </Link>
            ))}
            <a href="#community" className="px-3 py-2 rounded-md hover:text-[#F2F0ED] transition-colors">
              {content.community}
            </a>
          </nav>

          {/* Right: language switcher + mobile toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher
                currentLocale={locale}
                translations={translations}
                isBlogPost={isBlogPost}
              />
            </div>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-[#DCD7CE] hover:text-[#F2F0ED] transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#B08D57]/15 px-5 py-4 space-y-1 font-mono text-xs uppercase tracking-widest text-[#DCD7CE]/80">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-md transition-colors ${
                  isActive(link.href) ? "bg-[#211A16] text-[#F2F0ED]" : "hover:bg-[#211A16] hover:text-[#F2F0ED]"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[#E31C1C] text-[9px] px-1.5 py-0.5 rounded-full border border-[#E31C1C]/50">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <a
              href="#community"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-[#211A16] hover:text-[#F2F0ED] transition-colors"
            >
              {content.community}
            </a>
            <div className="sm:hidden pt-2 px-3">
              <LanguageSwitcher
                currentLocale={locale}
                translations={translations}
                isBlogPost={isBlogPost}
              />
            </div>
          </div>
        )}
      </header>
    </div>
  );
}