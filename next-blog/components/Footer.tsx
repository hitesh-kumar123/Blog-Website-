"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Locale } from "@/sanity/lib/locales";

interface FooterProps {
  locale?: Locale;
}

export default function Footer({ locale: localeProp }: FooterProps) {
  const params = useParams();
  const locale = localeProp || (params?.locale as Locale) || "en";

  const localizedHome = `/${locale}`;

  const content = {
    hi: {
      tagline: "आधुनिक वेब डेवलपमेंट, नेक्स्ट.जेएस 16, और हेडलेस सीएमएस आर्किटेक्चर के लिए डेवलपर प्लेटफॉर्म।",
      newsletterTitle: "डेवलपर न्यूज़लेटर",
      newsletterSub: "नवीनतम सिस्टम डिज़ाइन लेख और ट्यूटोरियल अपने इनबॉक्स में प्राप्त करें।",
      subscribe: "सदस्यता लें",
      emailPlaceholder: "अपना ईमेल दर्ज करें...",
      techStack: "तकनीकी ढांचा",
      navigation: "नेविगेशन",
      rights: "सर्वाधिकार सुरक्षित। Antigravity Engine द्वारा संचालित।",
    },
    de: {
      tagline: "Entwicklerplattform für moderne Webentwicklung, Next.js 16 und Headless CMS-Architektur.",
      newsletterTitle: "Entwickler-Newsletter",
      newsletterSub: "Erhalten Sie die neuesten Artikel und Tutorials direkt in Ihren Posteingang.",
      subscribe: "Abonnieren",
      emailPlaceholder: "Ihre E-Mail eingeben...",
      techStack: "Technologie-Stack",
      navigation: "Navigation",
      rights: "Alle Rechte vorbehalten. Angetrieben von Antigravity Engine.",
    },
    es: {
      tagline: "Plataforma para desarrolladores sobre desarrollo web moderno, Next.js 16 y arquitectura CMS Headless.",
      newsletterTitle: "Boletín para Desarrolladores",
      newsletterSub: "Recibe los últimos artículos y tutoriales de diseño de sistemas en tu bandeja de entrada.",
      subscribe: "Suscribirse",
      emailPlaceholder: "Tu correo electrónico...",
      techStack: "Stack Tecnológico",
      navigation: "Navegación",
      rights: "Todos los derechos reservados. Desarrollado por Antigravity Engine.",
    },
    en: {
      tagline: "Developer platform for modern web architecture, Next.js 16 App Router, and headless CMS ecosystems.",
      newsletterTitle: "Developer Newsletter",
      newsletterSub: "Get weekly production guides, system architecture breakdowns, and framework tutorials in your inbox.",
      subscribe: "SUBSCRIBE",
      emailPlaceholder: "Enter your developer email...",
      techStack: "Tech Stack",
      navigation: "Navigation",
      rights: "All rights reserved. Powered by Antigravity Engine.",
    },
  }[locale];

  return (
    <footer
      id="community"
      className="w-full bg-[#18120F] border-t border-[#B08D57]/20 text-[#DCD7CE]/70 font-mono text-xs"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <Link href={localizedHome} className="flex items-center space-x-3 group">
              <span className="w-8 h-8 rounded-md bg-[#E31C1C] flex items-center justify-center text-[#F2F0ED] font-black text-sm transition-colors group-hover:bg-[#6E0F14]">
                &lt;/&gt;
              </span>
              <span className="text-xl font-black lowercase tracking-tight text-[#F2F0ED]">
                codelab
              </span>
            </Link>
            <p className="text-xs text-[#8a8175] font-sans leading-relaxed">
              {content.tagline}
            </p>
          </div>

          {/* Tech Stack Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[#F2F0ED] font-bold uppercase tracking-wider text-[11px]">
              {content.techStack}
            </h4>
            <ul className="space-y-2 text-[#8a8175] font-mono text-[11px]">
              <li className="hover:text-[#F2F0ED] transition-colors">NEXT.JS 16 (APP ROUTER)</li>
              <li className="hover:text-[#F2F0ED] transition-colors">SANITY STUDIO V4</li>
              <li className="hover:text-[#F2F0ED] transition-colors">TYPESCRIPT 5.x</li>
              <li className="hover:text-[#F2F0ED] transition-colors">TAILWIND CSS V4</li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-5 space-y-4 bg-[#211A16] p-6 rounded-md border border-[#B08D57]/20">
            <div>
              <h4 className="text-[#F2F0ED] font-bold uppercase tracking-wider text-[11px]">
                {content.newsletterTitle}
              </h4>
              <p className="text-xs text-[#8a8175] font-sans mt-1">
                {content.newsletterSub}
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <input
                type="email"
                placeholder={content.emailPlaceholder}
                className="w-full bg-[#18120F] border border-[#B08D57]/20 rounded-md px-3.5 py-2 text-xs text-[#F2F0ED] placeholder-[#5c554c] focus:outline-none focus:border-[#E31C1C] transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#E31C1C] hover:bg-[#6E0F14] text-[#F2F0ED] font-bold text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
              >
                {content.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* Signature brass tick — matches Header + blog page rule */}
        <div className="h-0.5 w-7 bg-[#B08D57]" />

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#B08D57]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#5c554c]">
          <p>© {new Date().getFullYear()} CODELAB ARCHITECTURE. {content.rights}</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-[#DCD7CE] cursor-pointer transition-colors">GITHUB</span>
            <span className="hover:text-[#DCD7CE] cursor-pointer transition-colors">TWITTER</span>
            <span className="hover:text-[#DCD7CE] cursor-pointer transition-colors">DISCORD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}