import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { POST_QUERY, RELATED_POSTS_QUERY } from "@/sanity/queries/post";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import BlogCard from "@/components/BlogCard";
import { Locale } from "@/sanity/lib/locales";
import TranslationSetter from "../../../../components/TranslationSetter";

type Props = {
  params: Promise<{
    slug: string;
    locale: string;
  }>;
};

export default async function BlogDetails({ params }: Props) {
  const { slug, locale } = await params;
  const activeLocale = locale as Locale;

  const post = await client.fetch(POST_QUERY, { slug, locale: activeLocale });
  const relatedPosts = await client.fetch(RELATED_POSTS_QUERY, { slug, locale: activeLocale });

  // If the post is not found in the current language, check if it exists in any other language
  if (!post) {
    // Check if the slug exists in English first (default locale)
    const englishPost = await client.fetch(POST_QUERY, { slug, locale: "en" });
    if (englishPost) {
      redirect(`/en/blog/${slug}`);
    }

    // Otherwise, check if it exists in any language
    const anyLanguagePost = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{ "language": language }`,
      { slug }
    );
    if (anyLanguagePost?.language) {
      redirect(`/${anyLanguagePost.language}/blog/${slug}`);
    }

    // If it doesn't exist at all, redirect to the feed for the current locale
    redirect(`/${activeLocale}`);
  }

  const wordCount = post.description?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(
        activeLocale === "hi" ? "hi-IN" : activeLocale === "es" ? "es-ES" : activeLocale === "de" ? "de-DE" : "en-US",
        {
          month: "long",
          day: "numeric",
          year: "numeric",
        }
      )
    : activeLocale === "hi" ? "हाल ही में प्रकाशित" : activeLocale === "es" ? "PUBLICADO RECIENTEMENTE" : activeLocale === "de" ? "KÜRZLICH VERÖFFENTLICHT" : "RECENTLY PUBLISHED";

  return (
    <main className="flex-1 w-full bg-white dark:bg-black pb-24 transition-colors duration-150">
      {/* Set page-specific translations dynamically for the Header language switcher */}
      <TranslationSetter translations={post.translations || []} />

      {/* Scroll indicator */}
      <ReadingProgressBar />

      {/* Hero Section Container */}
      <div className="max-w-4xl mx-auto px-6 pt-10">
        {/* Back Button */}
        <Link
          href={`/${activeLocale}`}
          className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-widest border-2 border-black dark:border-white px-4 py-2 bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors mb-10"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="square" strokeLinejoin="miter" d="M15 19l-7-7 7-7" />
          </svg>
          <span>{activeLocale === "hi" ? "फ़ीड" : activeLocale === "es" ? "INICIO" : activeLocale === "de" ? "FEED" : "FEED"}</span>
        </Link>

        {/* Article Metadata */}
        <div className="space-y-4 mb-10">
          <div className="inline-flex items-center space-x-3 text-xs font-black uppercase tracking-widest text-red-600 dark:text-red-500">
            <span>{activeLocale === "hi" ? "तकनीक" : activeLocale === "es" ? "TECNOLOGÍA" : activeLocale === "de" ? "TECHNOLOGIE" : "TECHNOLOGY"}</span>
            <span className="w-1.5 h-1.5 bg-black dark:bg-white"></span>
            <span>{readTime} {activeLocale === "hi" ? "मिनट पठन" : activeLocale === "es" ? "MIN DE LECTURA" : activeLocale === "de" ? "MIN LESEZEIT" : "MIN READ"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-wide uppercase leading-tight text-black dark:text-white">
            {post.title}
          </h1>

          {/* Author info bar */}
          <div className="flex items-center space-x-4 pt-4 border-t-2 border-black dark:border-white">
            <div className="w-9 h-9 rounded-none border-2 border-black dark:border-white bg-red-600 flex items-center justify-center text-xs font-black text-white uppercase">
              {post.author?.name ? post.author.name.slice(0, 2) : "AU"}
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-black dark:text-white">
                {post.author?.name || "ANONYMOUS"}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-0.5">
                {formattedDate.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Large Cover Image */}
        {post.image && (
          <div className="relative aspect-21/9 w-full rounded-none overflow-hidden border-4 border-black dark:border-white bg-gray-50 dark:bg-zinc-950 mb-12">
            <Image
              src={urlFor(post.image).width(1200).height(514).url()}
              alt={post.title}
              width={1200}
              height={514}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        )}

        {/* Body content with Editorial Dropcap */}
        <div className="prose dark:prose-invert max-w-none text-gray-800 dark:text-zinc-300 text-base font-semibold tracking-wide leading-relaxed space-y-6">
          {post.description?.split("\n\n").map((paragraph: string, index: number) => {
            const isFirst = index === 0;
            return (
              <p key={index} className={`leading-relaxed uppercase ${isFirst ? "dropcap" : ""}`}>
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Author Bio Card (at bottom) */}
        {post.author && (
          <div className="mt-16 p-6 sm:p-8 rounded-none border-2 border-black dark:border-white bg-white dark:bg-black flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 shrink-0 rounded-none border-2 border-black dark:border-white bg-red-600 flex items-center justify-center text-lg font-black text-white uppercase">
              {post.author.name.slice(0, 2)}
            </div>
            <div className="text-center sm:text-left space-y-2">
              <h3 className="text-xs font-black uppercase tracking-widest text-black dark:text-white">
                {activeLocale === "hi" ? "द्वारा लिखित" : activeLocale === "es" ? "ESCRITO POR" : activeLocale === "de" ? "GESCHRIEBEN VON" : "WRITTEN BY"} {post.author.name.toUpperCase()}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 leading-relaxed">
                {post.author.bio?.toUpperCase() || (
                  activeLocale === "hi" ? "डिज़ाइन, इंजीनियरिंग और डिजिटल खोज के बारे में ज्ञान साझा करने वाला एक उत्साही लेखक।" :
                  activeLocale === "es" ? "UN ESCRITOR APASIONADO QUE COMPARTE CONOCIMIENTOS SOBRE DISEÑO, INGENIERÍA Y DESCUBRIMIENTOS DIGITALES CON LA ACTITUD DIABLA." :
                  activeLocale === "de" ? "EIN LEIDENSCHAFTLICHER AUTOR, DER SEIN WISSEN ÜBER DESIGN, ENGINEERING UND DIGITALE ENTDECKUNGEN MIT DIABLA-ATTITÜDE TEILT." :
                  "A PASSIONATE WRITER SHARING KNOWLEDGE ABOUT DESIGN, ENGINEERING, AND DIGITAL DISCOVERY WITH THE DIABLA ATTITUDE."
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Related Posts Section */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="mt-24 border-t-4 border-black dark:border-white pt-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-black tracking-wider uppercase text-black dark:text-white mb-10">
              {activeLocale === "hi" ? "संबंधित कहानियां" : activeLocale === "es" ? "HISTORIAS RELACIONADAS" : activeLocale === "de" ? "VERWANDTE BEITRÄGE" : "RELATED STORIES"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {relatedPosts.map((relatedPost: any) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} locale={activeLocale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
