"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Locale } from "../sanity/lib/locales";
import { Clock, ArrowRight, Bookmark, Share2, Sparkles, Tag, Code2, Database, Layers, Flame } from "lucide-react";

type BlogCardProps = {
  post: any;
  locale: Locale;
  index?: number;
};

const GRADIENTS = [
  "from-[#E31C1C]/35 via-[#6E0F14]/20 to-[#18120F]",
  "from-[#B08D57]/30 via-[#211A16] to-[#18120F]",
  "from-amber-900/40 via-[#6E0F14]/20 to-[#18120F]",
  "from-rose-950/50 via-[#211A16] to-[#18120F]",
  "from-orange-950/40 via-amber-950/20 to-[#18120F]",
];

export default function BlogCard({ post, locale, index = 0 }: BlogCardProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!post) return null;

  // Infer category & icon label from post title or content
  const titleLower = post?.title?.toLowerCase() || "";
  let category = "ENGINEERING";
  let CategoryIcon = Code2;

  if (titleLower.includes("design") || titleLower.includes("css") || titleLower.includes("ui") || titleLower.includes("tailwind")) {
    category = "FRONTEND & UI";
    CategoryIcon = Sparkles;
  } else if (titleLower.includes("code") || titleLower.includes("react") || titleLower.includes("next")) {
    category = "REACT & NEXT";
    CategoryIcon = Code2;
  } else if (titleLower.includes("mongo") || titleLower.includes("data") || titleLower.includes("api") || titleLower.includes("rest") || titleLower.includes("graphql")) {
    category = "BACKEND & DATA";
    CategoryIcon = Database;
  } else if (titleLower.includes("sanity") || titleLower.includes("cms") || titleLower.includes("architecture")) {
    category = "HEADLESS CMS";
    CategoryIcon = Layers;
  }

  // Calculate read time snippet
  const wordCount = post.description?.split(/\s+/).length || 60;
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

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(`${window.location.origin}/${locale}/blog/${post.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarked(!bookmarked);
  };

  // Deterministic unique visual fallback gradient per post
  const bgGradient = GRADIENTS[Math.abs(index % GRADIENTS.length)];

  return (
    <article className="group bg-[#211A16] border border-[#B08D57]/20 rounded-xl overflow-hidden hover:border-[#E31C1C]/50 hover:shadow-[0_12px_40px_-12px_rgba(227,28,28,0.3)] transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5 relative">
      {/* Top Card Image / Graphic Banner */}
      <Link
        href={`/${locale}/blog/${post.slug}`}
        className="relative aspect-16/10 w-full overflow-hidden bg-[#18120F] block shrink-0"
      >
        {post.image ? (
          <Image
            src={urlFor(post.image).width(700).height(438).url()}
            alt={post.title || "Blog Image"}
            width={700}
            height={438}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className={`w-full h-full bg-linear-to-br ${bgGradient} p-6 flex flex-col justify-between border-b border-[#B08D57]/15 relative overflow-hidden`}>
            {/* Background Decorative Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#B08D57_1px,transparent_1px)] bg-size-[16px_16px] opacity-15" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#B08D57] tracking-widest uppercase flex items-center gap-1.5 bg-[#18120F]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#B08D57]/20">
                <CategoryIcon size={12} className="text-[#E31C1C]" />
                {category}
              </span>
              <Flame size={18} className="text-[#E31C1C]/60" />
            </div>

            <div className="relative z-10 font-mono text-xs font-bold text-[#F2F0ED]/90 tracking-tight line-clamp-2">
              &lt;{post.title?.slice(0, 32)} /&gt;
            </div>
          </div>
        )}

        {/* Ambient Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-[#211A16] via-[#211A16]/20 to-transparent opacity-80" />

        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 bg-[#18120F]/90 backdrop-blur-md text-[#E31C1C] border border-[#E31C1C]/35 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-md">
          <CategoryIcon size={11} className="text-[#E31C1C]" />
          <span>{category}</span>
        </div>

        {/* Interactive Action Buttons (Bookmark & Share) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleBookmark}
            title={bookmarked ? "Bookmarked" : "Bookmark article"}
            className={`p-1.5 rounded-md backdrop-blur-md border transition-all cursor-pointer ${
              bookmarked
                ? "bg-[#E31C1C] text-[#F2F0ED] border-[#E31C1C]"
                : "bg-[#18120F]/80 text-[#DCD7CE]/80 hover:text-[#F2F0ED] border-[#B08D57]/30 hover:border-[#E31C1C]/50"
            }`}
          >
            <Bookmark size={13} fill={bookmarked ? "currentColor" : "none"} />
          </button>

          <button
            onClick={handleShare}
            title={copied ? "Link Copied!" : "Share article"}
            className="p-1.5 rounded-md bg-[#18120F]/80 backdrop-blur-md text-[#DCD7CE]/80 hover:text-[#F2F0ED] border border-[#B08D57]/30 hover:border-[#E31C1C]/50 transition-all cursor-pointer relative"
          >
            <Share2 size={13} />
            {copied && (
              <span className="absolute -bottom-7 right-0 bg-[#E31C1C] text-[#F2F0ED] font-mono text-[9px] font-bold px-2 py-0.5 rounded shadow-lg whitespace-nowrap">
                COPIED!
              </span>
            )}
          </button>
        </div>
      </Link>

      {/* Content Body */}
      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div className="space-y-3">
          {/* Metadata Row */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#8a8175]">
            <div className="flex items-center space-x-2">
              <Tag size={11} className="text-[#B08D57]" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[#a39a8d] bg-[#18120F] px-2 py-0.5 rounded border border-[#B08D57]/15">
              <Clock size={11} className="text-[#E31C1C]" />
              <span>{readTime} {locale === "hi" ? "मि पठन" : "MIN READ"}</span>
            </div>
          </div>

          {/* Post Title */}
          <h3 className="text-base sm:text-lg font-bold text-[#F2F0ED] group-hover:text-[#E31C1C] transition-colors line-clamp-2 leading-snug font-sans">
            <Link href={`/${locale}/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h3>

          {/* Excerpt Description */}
          {post.description && (
            <p className="text-xs text-[#a39a8d] line-clamp-2 leading-relaxed font-normal">
              {post.description}
            </p>
          )}
        </div>

        {/* Author & Read Link Footer */}
        <div className="pt-4 border-t border-[#B08D57]/15 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-md overflow-hidden bg-[#E31C1C] flex items-center justify-center text-[#F2F0ED] text-[10px] font-mono font-bold shrink-0 shadow-sm border border-[#E31C1C]/40">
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
            <span className="text-xs font-mono font-semibold text-[#DCD7CE] truncate max-w-27.5 sm:max-w-32.5">
              {post.author?.name || "Anonymous Engineer"}
            </span>
          </div>

          <Link
            href={`/${locale}/blog/${post.slug}`}
            className="text-xs font-mono font-bold text-[#E31C1C] hover:text-[#ff4444] flex items-center gap-1.5 group-hover:translate-x-1 transition-transform bg-[#18120F] px-2.5 py-1 rounded-md border border-[#E31C1C]/30 group-hover:border-[#E31C1C]"
          >
            <span>{locale === "hi" ? "पढ़ें" : "READ"}</span>
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}