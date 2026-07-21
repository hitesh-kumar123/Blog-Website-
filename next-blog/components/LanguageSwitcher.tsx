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
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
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
          className="inline-flex justify-between items-center w-full px-4 py-2 text-sm font-medium text-black bg-zinc-50 border border-zinc-200 rounded-md hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 cursor-pointer"
          id="menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            {languageNames[currentLocale]}
          </span>
          <svg
            className={`-mr-1 ml-2 h-5 w-5 text-zinc-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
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
          className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 divide-y divide-zinc-100"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1" role="none">
            {locales.map((locale) => {
              const isSelected = locale === currentLocale;
              
              // If it's a blog post page, check if translation exists
              let targetHref = `/${locale}`;
              let isDisabled = false;

              if (isBlogPost) {
                const foundTranslation = translations.find((t) => t.language === locale);
                if (foundTranslation?.slug) {
                  targetHref = `/${locale}/blog/${foundTranslation.slug}`;
                } else {
                  isDisabled = true;
                }

                // If this is the active locale, it's not disabled (it is the current page)
                if (isSelected) {
                  isDisabled = false;
                  targetHref = '#';
                }
              }

              if (isDisabled) {
                return (
                  <span
                    key={locale}
                    className="flex px-4 py-2.5 text-sm text-zinc-400 cursor-not-allowed bg-zinc-50 items-center justify-between"
                    title={`Translation not available in ${languageNames[locale]}`}
                  >
                    <span>{languageNames[locale]}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 bg-zinc-200/60 px-1.5 py-0.5 rounded">
                      N/A
                    </span>
                  </span>
                );
              }

              return (
                <Link
                  key={locale}
                  href={targetHref}
                  onClick={() => setIsOpen(false)}
                  className={`flex px-4 py-2.5 text-sm transition-colors duration-150 items-center justify-between ${
                    isSelected
                      ? 'bg-zinc-100 text-black font-semibold'
                      : 'text-zinc-700 hover:bg-red-50 hover:text-red-600'
                  }`}
                  role="menuitem"
                >
                  <span>{languageNames[locale]}</span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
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
