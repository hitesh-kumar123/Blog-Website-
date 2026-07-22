import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Locale } from "../sanity/lib/locales";

type BlogCardProps = {
  post: any;
  locale: Locale;
  buttonText?: string;
};

export default function BlogCard({ post, locale }: BlogCardProps) {
  if (!post) return null;

  // Infer category label from post title or content
  const titleLower = post?.title?.toLowerCase() || "";
  let category = "ENGINEERING";
  if (titleLower.includes("design") || titleLower.includes("css") || titleLower.includes("ui") || titleLower.includes("tailwind")) {
    category = "FRONTEND & UI";
  } else if (titleLower.includes("code") || titleLower.includes("react") || titleLower.includes("next")) {
    category = "REACT & NEXT.JS";
  } else if (titleLower.includes("mongo") || titleLower.includes("data") || titleLower.includes("api") || titleLower.includes("rest") || titleLower.includes("graphql")) {
    category = "BACKEND & DATA";
  } else if (titleLower.includes("sanity") || titleLower.includes("cms")) {
    category = "HEADLESS ARCHITECTURE";
  }

  // Calculate read time snippet
  const wordCount = post.description?.split(/\s+/).length || 50;
  const readTime = Math.max(1, Math.ceil(wordCount / 180));

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "RECENT";
    const dateLocale = locale === "hi" ? "hi-IN" : locale === "es" ? "es-ES" : locale === "de" ? "de-DE" : "en-US";
    return new Date(dateStr).toLocaleDateString(dateLocale, {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(100).height(100).url()
    : null;

  return (
    <article className="group bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-red-500/50 transition-all duration-300 flex flex-col h-full">
      {/* Cover Image */}
      <Link href={`/${locale}/blog/${post.slug}`} className="relative aspect-16/10 w-full overflow-hidden bg-zinc-900 block">
        {post.image ? (
          <Image
            src={urlFor(post.image).width(600).height(375).url()}
            alt={post.title || "Blog Image"}
            width={600}
            height={375}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-zinc-900 to-zinc-950 flex items-center justify-center text-zinc-600 font-mono text-xs">
            NO IMAGE
          </div>
        )}
        <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md text-red-400 border border-red-500/30 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
          {category}
        </div>
      </Link>

      {/* Content Body */}
      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div className="space-y-2">
          {/* Metadata Bar */}
          <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-400">
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{readTime} {locale === "hi" ? "मि पठन" : "MIN READ"}</span>
          </div>

          {/* Post Title */}
          <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-red-500 transition-colors line-clamp-2 leading-snug">
            <Link href={`/${locale}/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h3>

          {/* Description Excerpt */}
          {post.description && (
            <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed font-normal">
              {post.description}
            </p>
          )}
        </div>

        {/* Author Footer */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-red-600 flex items-center justify-center text-white text-[10px] font-mono font-bold shrink-0">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author?.name || "Author"}
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{post.author?.name ? post.author.name.slice(0, 2).toUpperCase() : "DEV"}</span>
              )}
            </div>
            <span className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
              {post.author?.name || "Anonymous Engineer"}
            </span>
          </div>

          <Link
            href={`/${locale}/blog/${post.slug}`}
            className="text-xs font-mono font-bold text-red-500 hover:text-red-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
          >
            <span>{locale === "hi" ? "पढ़ें" : "READ"}</span>
            <span>&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}