"use client";

import { useState } from "react";
import Link from "next/link";
import { Locale } from "../sanity/lib/locales";
import { useGlobalTranslations } from "../sanity/lib/translationStore";
import LanguageSwitcher from "./LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { translations, isBlogPost } = useGlobalTranslations();

  const localizedHome = `/${locale}`;

  // Localized Navigation Labels matching the technical dev theme
  const content = {
    hi: {
      contacto: "संपर्क",
      buscar: "खोजें",
      distribucion: "संसाधन",
      productos: "ट्यूटोरियल",
      nosotros: "हमारे बारे में",
      disenadores: "योगदानकर्ता",
      attitude: "चर्चा",
      usuario: "प्रोफ़ाइल",
      descargas: "दस्तावेज़",
    },
    de: {
      contacto: "Kontakt",
      buscar: "Suchen",
      distribucion: "Ressourcen",
      productos: "Tutorials",
      nosotros: "Über uns",
      disenadores: "Autoren",
      attitude: "Diskurs",
      usuario: "Profil",
      descargas: "Docs",
    },
    es: {
      contacto: "Contacto",
      buscar: "Buscar",
      distribucion: "Recursos",
      productos: "Tutoriales",
      nosotros: "Nosotros",
      disenadores: "Autores",
      attitude: "Discusión",
      usuario: "Perfil",
      descargas: "Docs",
    },
    en: {
      contacto: "Contact",
      buscar: "Search",
      distribucion: "Resources",
      productos: "Tutorials",
      nosotros: "About Us",
      disenadores: "Authors",
      attitude: "Discussions",
      usuario: "Profile",
      descargas: "Docs",
    },
  }[locale];

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent transition-colors duration-150">
      {/* Desktop Navigation */}
      <div className="hidden lg:grid grid-cols-12 items-start max-w-7xl mx-auto px-8 py-8 text-[11px] font-black uppercase tracking-[0.18em] text-[#e31c1c]">
        {/* Left Section */}
        <div className="col-span-3 flex flex-col space-y-1 items-start">
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.contacto}</Link>
          <div className="flex items-center space-x-1 hover:opacity-75 cursor-pointer">
            <span className="w-2.5 h-2.5 border border-[#e31c1c] rounded-full inline-block"></span>
            <span className="uppercase">{content.buscar}</span>
          </div>
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.distribucion}</Link>
        </div>

        {/* Mid-Left Section */}
        <div className="col-span-2 flex flex-col space-y-1 items-start">
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.productos}</Link>
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.nosotros}</Link>
        </div>

        {/* Center Logo Section */}
        <div className="col-span-2 flex justify-center">
          <Link href={localizedHome} className="flex flex-col items-center -mt-2">
            <span className="text-[34px] font-black tracking-[-0.06em] lowercase text-[#e31c1c] leading-none select-none">
              codelab
            </span>
          </Link>
        </div>

        {/* Mid-Right Section */}
        <div className="col-span-2 flex flex-col space-y-1 items-end">
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.disenadores}</Link>
          <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.attitude}</Link>
        </div>

        {/* Right Section */}
        <div className="col-span-3 flex flex-col space-y-2 items-end">
          <div className="flex flex-col space-y-1 items-end">
            <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.usuario}</Link>
            <Link href={localizedHome} className="hover:opacity-75 transition-opacity">{content.descargas}</Link>
          </div>
          <div className="mt-1">
            <LanguageSwitcher
              currentLocale={locale}
              translations={translations}
              isBlogPost={isBlogPost}
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden flex items-center justify-between px-6 py-6 bg-transparent">
        <Link href={localizedHome} className="text-2xl font-black tracking-[-0.06em] lowercase text-[#e31c1c] leading-none">
          codelab
        </Link>
        <div className="flex items-center gap-4">
          <LanguageSwitcher
            currentLocale={locale}
            translations={translations}
            isBlogPost={isBlogPost}
          />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 border border-[#e31c1c] text-[#e31c1c] bg-white/10 backdrop-blur-sm transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" strokeLinejoin="miter" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden absolute top-17.5 left-0 w-full bg-white border-b-2 border-[#e31c1c] transition-all duration-150 overflow-hidden ${
          isOpen ? "max-h-80 opacity-100 py-6" : "max-h-0 opacity-0 py-0"
        }`}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      >
        <nav className="flex flex-col items-center space-y-4 text-xs font-black uppercase tracking-widest text-[#e31c1c]">
          <Link href={localizedHome} onClick={() => setIsOpen(false)}>{content.productos}</Link>
          <Link href={localizedHome} onClick={() => setIsOpen(false)}>{content.nosotros}</Link>
          <Link href={localizedHome} onClick={() => setIsOpen(false)}>{content.disenadores}</Link>
          <Link href={localizedHome} onClick={() => setIsOpen(false)}>{content.attitude}</Link>
          <Link href={localizedHome} onClick={() => setIsOpen(false)}>{content.contacto}</Link>
        </nav>
      </div>
    </header>
  );
}
