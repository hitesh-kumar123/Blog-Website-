"use client";

import { useState } from "react";
import Link from "next/link";
import { Locale } from "../sanity/lib/locales";

interface FooterProps {
  locale: Locale;
}

export default function Footer({ locale }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const localizedHome = `/${locale}`;

  // Footer translations matching a tech blog
  const content = {
    hi: {
      brands: "तकनीकी स्टैक",
      social: "सोशल मीडिया",
      newsletterHeader: "हमारे डेवलपर समुदाय से जुड़ें",
      placeholder: "अपना ईमेल दर्ज करें",
      subscribe: "सदस्यता लें",
      done: "पूर्ण",
      policyConsent: "मैंने गोपनीयता नीति पढ़ ली है और स्वीकार करता हूँ",
      menu: "मेनू",
      products: "ट्यूटोरियल",
      about: "हमारे बारे में",
      designers: "योगदानकर्ता",
      attitude: "चर्चा",
      contact: "संपर्क",
      downloads: "दस्तावेज़",
      credit: "next.js और sanity के साथ निर्मित",
      privacy: "गोपनीयता नीति",
      legal: "कानूनी नोटिस",
      cookies: "कुकी नीति",
      group: "तकनीकी और विकास कहानियां",
    },
    de: {
      brands: "Technologien",
      social: "Soziale Medien",
      newsletterHeader: "Werden Sie Teil unserer Entwickler-Community",
      placeholder: "SCHREIBEN SIE IHRE E-MAIL",
      subscribe: "ABONNIEREN",
      done: "ERLEDIGT",
      policyConsent: "ICH HABE DIE DATENSCHUTZERKLÄRUNG GELESEN UND AKZEPTIERE SIE",
      menu: "Menü",
      products: "Tutorials",
      about: "Über uns",
      designers: "Autoren",
      attitude: "Diskurs",
      contact: "Kontakt",
      downloads: "Docs",
      credit: "erstellt mit next.js & sanity",
      privacy: "Datenschutzerklärung",
      legal: "Impressum",
      cookies: "Cookie-Richtlinie",
      group: "tech & dev stories",
    },
    es: {
      brands: "Tecnologías",
      social: "Redes sociales",
      newsletterHeader: "Únete a nuestra comunidad de desarrolladores",
      placeholder: "ESCRIBE TU EMAIL",
      subscribe: "SUSCRIBIRSE",
      done: "HECHO",
      policyConsent: "HE LEÍDO Y ACEPTO LA POLÍTICA DE PRIVACIDAD",
      menu: "Menú",
      products: "Tutoriales",
      about: "Nosotros",
      designers: "Autores",
      attitude: "Discusión",
      contact: "Contacto",
      downloads: "Docs",
      credit: "creado con next.js & sanity",
      privacy: "Política de privacidad",
      legal: "Aviso legal",
      cookies: "Política de cookies",
      group: "historias de desarrollo y tecnología",
    },
    en: {
      brands: "Technologies",
      social: "Social Media",
      newsletterHeader: "Join our developer community",
      placeholder: "WRITE YOUR EMAIL",
      subscribe: "SUBSCRIBE",
      done: "DONE",
      policyConsent: "I HAVE READ AND ACCEPT THE PRIVACY POLICY",
      menu: "Menu",
      products: "Tutorials",
      about: "About Us",
      designers: "Authors",
      attitude: "Discussions",
      contact: "Contact",
      downloads: "Docs",
      credit: "built with next.js & sanity",
      privacy: "Privacy Policy",
      legal: "Legal Notice",
      cookies: "Cookie Policy",
      group: "tech & dev stories",
    },
  }[locale];

  return (
    <footer className="w-full bg-white border-t border-[#e31c1c] transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-8 py-16 text-[10px] font-black uppercase tracking-[0.18em] text-[#e31c1c]">
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          {/* Column 1: Technologies */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-gray-400 font-bold select-none text-[9px]">{content.brands}</h3>
            <div className="flex flex-col space-y-2 font-bold lowercase tracking-wider text-black">
              <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">next.js</a>
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">react</a>
              <a href="https://www.sanity.io" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">sanity cms</a>
              <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">typescript</a>
            </div>
          </div>

          {/* Column 2: Social */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-gray-400 font-bold select-none text-[9px]">{content.social}</h3>
            <div className="flex flex-col space-y-2">
              <a href="#" className="hover:opacity-70 transition-opacity">GitHub</a>
              <a href="#" className="hover:opacity-70 transition-opacity">Twitter</a>
              <a href="#" className="hover:opacity-70 transition-opacity">LinkedIn</a>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-black text-[#e31c1c] text-xs tracking-widest">
              {content.newsletterHeader}
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3 max-w-md">
              <div className="flex items-center border-b border-[#e31c1c] py-2">
                <input
                  type="email"
                  placeholder={content.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="appearance-none bg-transparent border-none w-full text-[#e31c1c] placeholder:opacity-50 mr-3 py-1 px-2 text-[10px] font-black uppercase tracking-[0.18em] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-2 border border-[#e31c1c] text-[#e31c1c] bg-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] hover:bg-[#e31c1c] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  {subscribed ? content.done : content.subscribe}
                </button>
              </div>
              
              <label className="flex items-start space-x-2 text-[8px] font-bold text-gray-500 cursor-pointer select-none">
                <input type="checkbox" required className="mt-0.5 accent-[#e31c1c]" />
                <span className="leading-tight">{content.policyConsent}</span>
              </label>
            </form>
          </div>

          {/* Column 4: Menu */}
          <div className="lg:col-span-3 space-y-4 lg:text-right">
            <h3 className="text-gray-400 font-bold select-none text-[9px] lg:hidden">{content.menu}</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 lg:flex lg:flex-col lg:space-y-2">
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.products}</Link>
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.about}</Link>
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.designers}</Link>
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.attitude}</Link>
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.contact}</Link>
              <Link href={localizedHome} className="hover:opacity-70 transition-opacity">{content.downloads}</Link>
            </div>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          {/* Left copyright / credits */}
          <div className="flex flex-col space-y-1.5 text-center md:text-left">
            <p className="text-[8px] text-gray-400 font-semibold lowercase leading-normal tracking-wider">
              {content.credit}
            </p>
            <div className="flex flex-wrap gap-4 text-[8px] text-gray-400 font-semibold tracking-wider justify-center md:justify-start">
              <a href="#" className="hover:text-[#e31c1c] transition-colors">{content.privacy}</a>
              <a href="#" className="hover:text-[#e31c1c] transition-colors">{content.legal}</a>
              <a href="#" className="hover:text-[#e31c1c] transition-colors">{content.cookies}</a>
            </div>
          </div>

          {/* Right Brand info & logo */}
          <div className="flex items-center space-x-6">
            <Link href={localizedHome} className="text-[26px] font-black tracking-[-0.06em] lowercase text-[#e31c1c] leading-none -mb-1">
              codelab
            </Link>
            <div className="text-right text-[8px] text-gray-400 font-semibold tracking-wider leading-relaxed">
              <p>&copy; 2026 codelab stories</p>
              <p className="text-gray-300">{content.group}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
