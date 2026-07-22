'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Locale, locales, languageNames } from '../sanity/lib/locales';

interface TranslationInfo {
  language: string;
  slug: string;
}

interface LanguageSwitcherProps {
  currentLocale: Locale;
  translations?: TranslationInfo[];
  isBlogPost?: boolean;
}

export default function LanguageSwitcher({
  currentLocale,
  translations = [],
  isBlogPost = false,
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPathSlug, setCurrentPathSlug] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside & extract current post slug from window location
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (typeof window !== 'undefined') {
      const parts = window.location.pathname.split('/blog/');
      if (parts[1]) {
        setCurrentPathSlug(parts[1]);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex justify-between items-center w-full px-4 py-2 text-xs font-mono font-bold text-white bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 cursor-pointer shadow-sm"
          id="menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            {languageNames[currentLocale]}
          </span>
          <svg
            className={`-mr-1 ml-2 h-4 w-4 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-56 rounded-xl shadow-2xl bg-zinc-900 border border-zinc-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50 divide-y divide-zinc-800 font-mono text-xs"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1.5" role="none">
            {locales.map((locale) => {
              const isSelected = locale === currentLocale;
              
              // Target URL generation
              let targetHref = `/${locale}`;

              if (isBlogPost) {
                const foundTranslation = translations.find((t) => t.language === locale);
                const activeSlug = foundTranslation?.slug || currentPathSlug || (translations[0]?.slug ?? '');

                if (activeSlug) {
                  targetHref = `/${locale}/blog/${activeSlug}`;
                } else {
                  targetHref = `/${locale}`;
                }

                if (isSelected) {
                  targetHref = '#';
                }
              }

              return (
                <Link
                  key={locale}
                  href={targetHref}
                  onClick={() => setIsOpen(false)}
                  className={`flex px-4 py-2.5 transition-colors duration-150 items-center justify-between ${
                    isSelected
                      ? 'bg-zinc-800 text-white font-bold'
                      : 'text-zinc-300 hover:bg-red-500/10 hover:text-red-400'
                  }`}
                  role="menuitem"
                >
                  <span>{languageNames[locale]}</span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
