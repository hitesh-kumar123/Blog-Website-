"use client";

import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import BlogCard from "./BlogCard";
import { Locale } from "../sanity/lib/locales";

type BlogListProps = {
  posts: any[];
  locale: Locale;
};

export default function BlogList({ posts, locale }: BlogListProps) {
  if (!posts || posts.length === 0) return null;

  // Make sure we have at least 6 posts for index mapping safety
  const safePosts = [...posts];
  while (safePosts.length < 6) {
    safePosts.push(...posts);
  }

  // Formatting helpers
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "RECENT";
    return new Date(dateStr).toLocaleDateString(
      locale === "hi" ? "hi-IN" : locale === "es" ? "es-ES" : locale === "de" ? "de-DE" : "en-US",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    ).toUpperCase();
  };

  // Localized Titles & Content
  const getBannerTitle = () => {
    switch (locale) {
      case "hi":
        return (
          <>
            भविष्य का <br />
            निर्माण
          </>
        );
      case "de":
        return (
          <>
            DIE ZUKUNFT <br />
            BAUEN
          </>
        );
      case "es":
        return (
          <>
            CONSTRUYENDO <br />
            EL FUTURO
          </>
        );
      default:
        return (
          <>
            BUILDING <br />
            THE FUTURE
          </>
        );
    }
  };

  const getSubtext = () => {
    switch (locale) {
      case "hi":
        return "विकास 2026: अगली पीढ़ी के संक्षेपण";
      case "de":
        return "ENTWICKLUNG 2026: ABSTRAKTIONEN DER NÄCHSTEN GENERATION";
      case "es":
        return "DESARROLLO 2026: ABSTRACCIONES DE PRÓXIMA GENERACIÓN";
      default:
        return "DEVELOPMENT 2026: NEXT-GENERATION ABSTRACTIONS";
    }
  };

  const getAuthorBio = () => {
    switch (locale) {
      case "hi":
        return "एलेक्स रिवेरा एक लीड इंजीनियर हैं जो रिएक्ट, नेक्स्ट.जेएस और हेडलेस आर्किटेक्चर में विशेषज्ञता रखते हैं। कंप्यूटर साइंस की डिग्री के साथ स्नातक होने के बाद, वह आधुनिक वेब अनुप्रयोगों का निर्माण कर रहे हैं।";
      case "de":
        return "ALEX RIVERA IST EIN LEAD-ENGINEER, DER SICH AUF REACT, NEXT.JS UND HEADLESS-ARCHITEKTUREN SPEZIALISIERT HAT. ER ENTWICKELT MODERNE WEB-ANWENDUNGEN UND OPEN-SOURCE-LÖSUNGEN.";
      case "es":
        return "ALEX RIVERA ES UN INGENIERO DE DESARROLLO ESPECIALIZADO EN REACT, NEXT.JS Y ARQUITECTURAS HEADLESS. TRAS GRADUARSE EN INFORMÁTICA, HA ESTADO DESARROLLANDO APLICACIONES WEB MODERNAS.";
      default:
        return "ALEX RIVERA IS A LEAD ENGINEER SPECIALIZING IN REACT, NEXT.JS, AND HEADLESS ARCHITECTURES. AFTER GRADUATING WITH A COMPUTER SCIENCE DEGREE, HE HAS BEEN SHAPING MODERN WEB APPLICATIONS AND OPEN-SOURCE SOLUTIONS.";
    }
  };

  const getAuthorQuote = () => {
    switch (locale) {
      case "hi":
        return '"मैं स्केलेबल, उच्च-प्रदर्शन वाले वेब अनुभव बनाने का प्रयास करता हूं जो शक्तिशाली बैकएंड सिस्टम और स्वच्छ फ्रंटएंड आर्किटेक्चर के बीच की दूरी को पाटकर वास्तविक समस्याओं को हल करते हैं।"';
      case "de":
        return '"ICH STREBE DANACH, SKALIERBARE, HOCHLEISTUNGSFÄHIGE WEB-ERLEBNISSE ZU SCHAFFEN, DIE REALITÄTSNAHE PROBLEME LÖSEN, INDEM SIE LEISTUNGSSTARKE BACKEND-SYSTEME MIT SAUBEREN FRONTEND-ARCHITEKTUREN VERBINDEN."';
      case "es":
        return '"ME ESFUERZO POR CREAR EXPERIENCIAS WEB ESCALABLES Y DE ALTO RENDIMIENTO QUE RESUELVAN PROBLEMAS REALES CONECTANDO SISTEMAS BACKEND POTENTES Y ARQUITECTURAS FRONTEND LIMPIAS."';
      default:
        return '"I STRIVE TO BUILD SCALABLE, HIGH-PERFORMANCE WEB EXPERIENCES THAT SOLVE REAL-WORLD PROBLEMS BY BRIDGING THE GAP BETWEEN POWERFUL BACKEND SYSTEMS AND CLEAN FRONTEND ARCHITECTURES."';
    }
  };

  const getSeatingText = () => {
    switch (locale) {
      case "hi":
        return { cat: "वास्तुकला", btn: "सभी वास्तुकला" };
      case "de":
        return { cat: "ARCHITEKTUR", btn: "ALLE ARCHITEKTUREN" };
      case "es":
        return { cat: "ARQUITECTURA", btn: "TODAS LAS ARQUITECTURAS" };
      default:
        return { cat: "ARCHITECTURE", btn: "ALL ARCHITECTURES" };
    }
  };

  const getStack1Cat = () => {
    switch (locale) {
      case "hi": return "उद्यम विकास";
      case "de": return "ENTERPRISE ENTWICKLUNG";
      case "es": return "DESARROLLO ENTERPRISE";
      default: return "ENTERPRISE DEV";
    }
  };

  const getStack2Cat = () => {
    switch (locale) {
      case "hi": return "ओपन सोर्स";
      case "de": return "OPEN-SOURCE";
      case "es": return "CÓDIGO ABIERTO";
      default: return "OPEN SOURCE";
    }
  };

  const seating = getSeatingText();

  // Author Portrait Photo Logic: Use Sanity Author Image, or fall back to the 4th post's cover image
  const authorPortraitUrl = safePosts[0]?.author?.image 
    ? urlFor(safePosts[0].author.image).width(500).height(625).url()
    : (safePosts[3]?.image 
        ? urlFor(safePosts[3].image).width(500).height(625).url()
        : null);

  return (
    <div className="space-y-24 text-[10px] font-black uppercase tracking-[0.18em] text-[#e31c1c]">
      {/* Row 1 Grid: Columns 1, 2, 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Column 1: Lace Card */}
        <div className="w-full">
          {safePosts[0] && (
            <BlogCard post={safePosts[0]} locale={locale} buttonText="DEV" />
          )}
        </div>

        {/* Column 2: Collage / Building the Future */}
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-black tracking-wider text-[#e31c1c] leading-none mb-6">
            {getBannerTitle()}
          </h2>

          {/* Overlapping collage images */}
          <div className="relative w-full aspect-square max-w-[320px] mx-auto lg:mx-0">
            {/* Background image */}
            <div className="absolute top-8 left-8 w-[80%] aspect-square overflow-hidden bg-gray-50 border border-[#e31c1c]/20">
              {safePosts[1]?.image ? (
                <Image
                  src={urlFor(safePosts[1].image).width(400).height(400).url()}
                  alt="Collage 1"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-zinc-200" />
              )}
            </div>
            {/* Foreground overlapping image */}
            <div className="absolute top-0 left-0 w-[70%] aspect-3/4 overflow-hidden bg-gray-50 border-2 border-white shadow-lg">
              {safePosts[2]?.image ? (
                <Image
                  src={urlFor(safePosts[2].image).width(400).height(500).url()}
                  alt="Collage 2"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-zinc-200" />
              )}
              <div className="absolute bottom-4 left-4 bg-black/80 text-white text-[8px] font-bold px-2 py-1 tracking-widest z-10">
                {locale === "hi" ? "तकनीकी माहौल" : locale === "de" ? "TECH STIMMUNG" : locale === "es" ? "VIBRAS TECNOLÓGICAS" : "TECH VIBES"}
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div className="text-[9px] text-[#e31c1c]/70 font-black">
              {getSubtext()}
            </div>
            <div className="text-gray-400 font-bold text-[8px]">
              {formatDate(safePosts[1]?.publishedAt)}
            </div>
            <div className="pt-2">
              <Link href={`/${locale}/blog/${safePosts[1]?.slug}`}>
                <span className="inline-block px-8 py-2 border border-[#e31c1c] text-[#e31c1c] rounded-full text-[9px] font-black uppercase tracking-[0.2em] bg-white hover:bg-[#e31c1c] hover:text-white transition-colors cursor-pointer">
                  {locale === "hi" ? "अधिक जानकारी" : locale === "de" ? "MEHR INFOS" : locale === "es" ? "MÁS INFORMACIÓN" : "MORE INFORMATION"}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Column 3: Engineer Card (Alex Rivera style) */}
        <div className="space-y-6">
          {/* Portrait Photo */}
          <div className="w-full aspect-4/5 bg-gray-100 overflow-hidden relative">
            {authorPortraitUrl ? (
              <Image
                src={authorPortraitUrl}
                alt="Developer Profile"
                width={500}
                height={625}
                className="w-full h-full object-cover grayscale contrast-110"
              />
            ) : (
              <div className="w-full h-full bg-zinc-200 animate-pulse" />
            )}
          </div>

          {/* Dual text columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[9px] font-bold uppercase tracking-wider text-justify leading-relaxed text-[#e31c1c]">
            <div className="space-y-2">
              <p className="font-black text-black">
                {safePosts[0]?.author?.name || "ALEX RIVERA"}
              </p>
              <p className="text-gray-500 font-bold leading-relaxed">
                {getAuthorBio()}
              </p>
            </div>
            <div className="space-y-2 font-black italic text-red-600 pt-5 sm:pt-0">
              <p>
                {getAuthorQuote()}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start">
            <span className="px-5 py-1.5 border border-[#e31c1c] rounded-full text-[8px] font-black tracking-widest text-[#e31c1c] select-none">
              NEXTJS
            </span>
            <span className="px-5 py-1.5 border border-[#e31c1c] rounded-full text-[8px] font-black tracking-widest text-[#e31c1c] select-none">
              SANITY
            </span>
            <span className="px-5 py-1.5 border border-[#e31c1c] rounded-full text-[8px] font-black tracking-widest text-[#e31c1c] select-none">
              TYPESCRIPT
            </span>
          </div>
        </div>
      </div>

      {/* Row 2 Grid: Columns 4, 5, 6 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start pt-12 border-t border-[#e31c1c]/10">
        {/* Column 4: Architecture Card */}
        <Link href={`/${locale}/blog/${safePosts[3]?.slug}`} className="group block w-full">
          <div className="space-y-6">
            <div className="w-full aspect-square bg-[#fff0f2] flex items-center justify-center p-12 transition-transform duration-200 group-hover:scale-[1.01]">
              <div className="relative w-[70%] aspect-square">
                {safePosts[3]?.image ? (
                  <Image
                    src={urlFor(safePosts[3].image).width(400).height(400).url()}
                    alt="Architecture Blueprint"
                    width={400}
                    height={400}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-100" />
                )}
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="text-[10px] font-black tracking-[0.2em] text-[#e31c1c]">
                {seating.cat}
              </div>
              <h3 className="text-sm font-black tracking-wider uppercase leading-snug text-[#e31c1c] max-w-xs mx-auto">
                {safePosts[3]?.title}
              </h3>
              <div className="pt-2">
                <span className="inline-block px-8 py-2 border border-[#e31c1c] text-[#e31c1c] rounded-full text-[9px] font-black uppercase tracking-[0.2em] bg-white group-hover:bg-[#e31c1c] group-hover:text-white transition-colors cursor-pointer">
                  {seating.btn}
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Column 5: Code Card */}
        <div className="w-full">
          {safePosts[4] && (
            <BlogCard post={safePosts[4]} locale={locale} buttonText="CODE" />
          )}
        </div>

        {/* Column 6: Stacked double column (highlights) */}
        <div className="space-y-16">
          {/* Stack 1 */}
          <Link href={`/${locale}/blog/${safePosts[1]?.slug}`} className="group grid grid-cols-12 gap-4 items-start">
            <div className="col-span-5 aspect-square bg-gray-50 overflow-hidden">
              {safePosts[1]?.image ? (
                <Image
                  src={urlFor(safePosts[1].image).width(200).height(200).url()}
                  alt="Highlight Stack 1"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-zinc-200" />
              )}
            </div>
            <div className="col-span-7 space-y-3">
              <div className="text-[8px] font-black tracking-[0.2em] text-[#e31c1c]">
                {getStack1Cat()}
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-wider text-[#e31c1c] leading-tight line-clamp-2">
                {safePosts[1]?.title}
              </h4>
              <div className="text-gray-400 font-bold text-[8px]">
                {formatDate(safePosts[1]?.publishedAt)}
              </div>
              <div className="pt-1">
                <span className="inline-block px-4 py-1.5 border border-[#e31c1c] text-[#e31c1c] rounded-full text-[8px] font-black uppercase tracking-[0.2em] bg-white group-hover:bg-[#e31c1c] group-hover:text-white transition-colors cursor-pointer">
                  {locale === "hi" ? "अधिक जानकारी" : locale === "de" ? "MEHR INFOS" : locale === "es" ? "MÁS INFORMACIÓN" : "MORE INFORMATION"}
                </span>
              </div>
            </div>
          </Link>

          {/* Stack 2 */}
          <Link href={`/${locale}/blog/[slug]`} as={`/${locale}/blog/${safePosts[3]?.slug}`} className="group grid grid-cols-12 gap-4 items-start">
            <div className="col-span-5 aspect-square bg-gray-50 overflow-hidden">
              {safePosts[3]?.image ? (
                <Image
                  src={urlFor(safePosts[3].image).width(200).height(200).url()}
                  alt="Highlight Stack 2"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-zinc-200" />
              )}
            </div>
            <div className="col-span-7 space-y-3">
              <div className="text-[8px] font-black tracking-[0.2em] text-[#e31c1c]">
                {getStack2Cat()}
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-wider text-[#e31c1c] leading-tight line-clamp-2">
                {safePosts[3]?.title}
              </h4>
              <div className="text-gray-400 font-bold text-[8px]">
                {formatDate(safePosts[3]?.publishedAt)}
              </div>
              <div className="pt-1">
                <span className="inline-block px-4 py-1.5 border border-[#e31c1c] text-[#e31c1c] rounded-full text-[8px] font-black uppercase tracking-[0.2em] bg-white group-hover:bg-[#e31c1c] group-hover:text-white transition-colors cursor-pointer">
                  {locale === "hi" ? "अधिक जानकारी" : locale === "de" ? "MEHR INFOS" : locale === "es" ? "MÁS INFORMACIÓN" : "MORE INFORMATION"}
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
