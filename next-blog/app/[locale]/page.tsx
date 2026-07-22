import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/queries/post";
import BlogList from "@/components/BlogList";
import { Locale } from "@/sanity/lib/locales";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  const posts = await client.fetch(POSTS_QUERY, { locale: activeLocale });

  const getHeroContent = () => {
    switch (activeLocale) {
      case "hi":
        return {
          badge: "तकनीकी ब्लॉग & वास्तुकला",
          title: "आधुनिक कोड और सिस्टम आर्किटेक्चर",
          sub: "नेक्स्ट.जेएस, सैनिटी सीएमएस, और आधुनिक वेब विकास के बारे में गहन लेख और गाइड।",
        };
      case "de":
        return {
          badge: "TECH BLOG & ARCHITEKTUR",
          title: "Moderne Code & Systemarchitektur",
          sub: "Tiefgehende Artikel und Anleitungen zu Next.js, Sanity CMS und moderner Webentwicklung.",
        };
      case "es":
        return {
          badge: "BLOG DE TECNOLOGÍA Y ARQUITECTURA",
          title: "Código Moderno y Arquitectura de Sistemas",
          sub: "Artículos y guías profundas sobre Next.js, Sanity CMS y desarrollo web moderno.",
        };
      default:
        return {
          badge: "TECH BLOG & ARCHITECTURE",
          title: "Exploring Modern Code & System Architecture",
          sub: "Deep dives, production guides, and tutorials on Next.js, Sanity Studio v4, TypeScript, and modern web infrastructure.",
        };
    }
  };

  const hero = getHeroContent();

  return (
    <main className="grow w-full bg-[#18120F] text-[#F2F0ED] min-h-screen">
      {/* Hero Banner */}
      <section className="relative w-full py-20 lg:py-28 overflow-hidden border-b border-[#B08D57]/15">
        {/* Ambient Glow — red core, faint brass ring, no flat radial default */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-[#E31C1C]/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-100 h-40 bg-[#B08D57]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#211A16] border border-[#E31C1C]/30 px-3.5 py-1.5 rounded-full text-[#E31C1C] font-mono text-[10px] font-bold uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E31C1C] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E31C1C]" />
            </span>
            <span>{hero.badge}</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#F2F0ED] font-sans max-w-4xl mx-auto leading-tight">
            {hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-[#a39a8d] font-normal max-w-2xl mx-auto leading-relaxed">
            {hero.sub}
          </p>

          {/* Stat Pills */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-8 font-mono text-xs text-[#8a8175] border-t border-[#B08D57]/15 max-w-lg mx-auto">
            <div>
              <span className="block text-xl font-bold text-[#F2F0ED]">{posts?.length || 0}</span>
              <span className="text-[10px] uppercase text-[#8a8175] tracking-wider">
                {activeLocale === "hi" ? "प्रकाशित लेख" : "ARTICLES"}
              </span>
            </div>
            <div className="h-8 w-px bg-[#B08D57]/20" />
            <div>
              <span className="block text-xl font-bold text-[#F2F0ED]">4</span>
              <span className="text-[10px] uppercase text-[#8a8175] tracking-wider">
                {activeLocale === "hi" ? "समर्थित भाषाएँ" : "LOCALES"}
              </span>
            </div>
            <div className="h-8 w-px bg-[#B08D57]/20" />
            <div>
              <span className="block text-xl font-bold text-[#F2F0ED]">100%</span>
              <span className="text-[10px] uppercase text-[#8a8175] tracking-wider">
                {activeLocale === "hi" ? "डायनामिक सैनिटी सीएमएस" : "DYNAMIC CMS"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dynamic Blog Content Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <BlogList posts={posts} locale={activeLocale} />
      </section>
    </main>
  );
}