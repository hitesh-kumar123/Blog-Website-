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

  // If the post is not found in the current language, check fallback options
  if (!post || !post._id || !post.title) {
    const englishPost = await client.fetch(POST_QUERY, { slug, locale: "en" });
    if (englishPost && englishPost._id && englishPost.title) {
      redirect(`/en/blog/${slug}`);
    }

    const anyLanguagePost = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{ "language": language }`,
      { slug }
    );
    if (anyLanguagePost?.language) {
      redirect(`/${anyLanguagePost.language}/blog/${slug}`);
    }

    redirect(`/${activeLocale}`);
  }

  const wordCount = post.description?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 180));

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(
        activeLocale === "hi" ? "hi-IN" : activeLocale === "es" ? "es-ES" : activeLocale === "de" ? "de-DE" : "en-US",
        { month: "long", day: "numeric", year: "numeric" }
      )
    : "RECENTLY PUBLISHED";

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(120).height(120).url()
    : null;

  return (
    <main className="flex-1 w-full bg-[#18120F] text-[#F2F0ED] pb-24 transition-colors duration-150">
      {/* Dynamic translations for Language Switcher */}
      <TranslationSetter translations={post.translations || []} />

      {/* Progress Bar */}
      <ReadingProgressBar />

      {/* Hero Section Container */}
      <div className="max-w-4xl mx-auto px-6 pt-12">
        {/* Back Link */}
        <Link
          href={`/${activeLocale}`}
          className="inline-flex items-center space-x-2 font-mono text-xs font-bold uppercase tracking-widest text-[#8a8175] hover:text-[#F2F0ED] transition-colors mb-8"
        >
          <span>&larr;</span>
          <span>{activeLocale === "hi" ? "वापस लेखों पर जाएं" : "BACK TO ARTICLES"}</span>
        </Link>

        {/* Header Metadata */}
        <div className="space-y-6 mb-12">
          <div className="flex items-center space-x-3 font-mono text-xs font-bold text-[#E31C1C] uppercase tracking-widest">
            <span className="bg-[#211A16] border border-[#E31C1C]/30 px-3 py-1 rounded-md">ENGINEERING</span>
            <span className="text-[#B08D57]">•</span>
            <span>{readTime} {activeLocale === "hi" ? "मिनट पठन" : "MIN READ"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-[#F2F0ED]">
            {post.title}
          </h1>

          {/* Author Header Bar */}
          <div className="flex items-center space-x-4 pt-6 border-t border-[#B08D57]/15">
            <div className="w-11 h-11 rounded-full bg-[#E31C1C] overflow-hidden flex items-center justify-center font-mono font-bold text-sm text-[#F2F0ED] shrink-0">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author?.name || "Author"}
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{post.author?.name ? post.author.name.slice(0, 2).toUpperCase() : "DEV"}</span>
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-[#F2F0ED] font-mono">
                {post.author?.name || "Anonymous Engineer"}
              </p>
              <p className="text-xs text-[#8a8175] font-mono mt-0.5">
                {formattedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        {post.image && (
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#B08D57]/15 bg-[#211A16] mb-12">
            <Image
              src={urlFor(post.image).width(1200).height(675).url()}
              alt={post.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        )}

        {/* Article Body */}
        <div className="prose prose-invert max-w-none text-[#DCD7CE] text-base sm:text-lg font-sans leading-relaxed space-y-6 prose-headings:text-[#F2F0ED] prose-strong:text-[#F2F0ED] prose-a:text-[#E31C1C] prose-a:no-underline hover:prose-a:text-[#ff4444] prose-code:text-[#B08D57] prose-blockquote:border-l-[#B08D57] prose-blockquote:text-[#a39a8d]">
          {post.description?.split("\n\n").map((paragraph: string, index: number) => (
            <p key={index} className="leading-relaxed font-normal">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Author Bio Box */}
        {post.author && (
          <div className="mt-16 p-8 rounded-xl border border-[#B08D57]/15 bg-[#211A16] backdrop-blur-md flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 shrink-0 rounded-xl bg-[#E31C1C] overflow-hidden flex items-center justify-center font-mono font-bold text-lg text-[#F2F0ED]">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{post.author.name.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="text-center sm:text-left space-y-2">
              <h3 className="text-sm font-mono font-bold text-[#F2F0ED] uppercase tracking-wider">
                {activeLocale === "hi" ? "लेखक के बारे में:" : "WRITTEN BY"} {post.author.name}
              </h3>
              <p className="text-xs text-[#a39a8d] font-sans leading-relaxed">
                {post.author.bio || (activeLocale === "hi"
                  ? "सॉफ्टवेयर इंजीनियरिंग, वेब आर्किटेक्चर और आधुनिक फ्रेमवर्क में अनुभव साझा करने वाले डेवलपर।"
                  : "Software Engineer sharing insights on modern web architecture, Next.js, and Sanity Studio.")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Related Stories */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="mt-24 border-t border-[#B08D57]/15 pt-16">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <h2 className="text-2xl font-bold font-mono text-[#F2F0ED] border-l-4 border-[#B08D57] pl-4">
              {activeLocale === "hi" ? "संबंधित लेख" : "RELATED STORIES"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost: any, idx: number) => (
                <BlogCard key={relatedPost._id || `${relatedPost.slug}-${idx}`} post={relatedPost} locale={activeLocale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}