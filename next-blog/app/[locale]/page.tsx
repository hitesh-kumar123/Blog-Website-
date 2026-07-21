import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/queries/post";
import { urlFor } from "@/sanity/lib/image";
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

  // Fallback hero background image if database is empty
  const heroImage = (posts && posts.length > 0 && posts[0].image) 
    ? urlFor(posts[0].image).width(1920).height(1080).url()
    : null;

  // Localized Hero Titles (Technical Blog Level)
  const getHeroTitle = () => {
    switch (activeLocale) {
      case "hi":
        return (
          <>
            आधुनिक कोड और <br />
            आर्किटेक्चर <br />
            की खोज
          </>
        );
      case "de":
        return (
          <>
            MODERNEN CODE <br />
            & ARCHITEKTUR <br />
            ENTDECKEN
          </>
        );
      case "es":
        return (
          <>
            EXPLORANDO <br />
            CÓDIGO Y <br />
            ARQUITECTURA
          </>
        );
      default:
        return (
          <>
            EXPLORING <br />
            MODERN CODE & <br />
            ARCHITECTURE
          </>
        );
    }
  };

  return (
    <main className="grow w-full bg-white transition-colors duration-150">
      {/* Technical Blog Hero Section */}
      <section className="relative w-full min-h-[70vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-zinc-100">
        {/* Full screen background cover photo */}
        {heroImage && (
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={heroImage}
              alt="Code and Development Background"
              fill
              className="object-cover"
              priority
            />
            {/* Soft overlay filter to match the screenshot look */}
            <div className="absolute inset-0 bg-black/25"></div>
          </div>
        )}

        {/* Hero Title Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-12">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-widest text-[#e31c1c] uppercase leading-tight select-none drop-shadow-sm">
            {getHeroTitle()}
          </h1>
        </div>
      </section>

      {/* Main Blog Asymmetric Grid Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 bg-white">
        <BlogList posts={posts} locale={activeLocale} />
      </section>
    </main>
  );
}
