"use client";

import { useState } from "react";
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
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  if (!posts || posts.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h3 className="text-xl font-mono font-bold text-zinc-400">
          {locale === "hi" ? "कोई लेख नहीं मिला" : "No posts published yet"}
        </h3>
        <p className="text-sm text-zinc-500 font-sans">
          {locale === "hi"
            ? "कृपया Sanity Studio में लेख प्रकाशित करें।"
            : "Please publish articles in Sanity Studio."}
        </p>
      </div>
    );
  }

  // Formatting helper with explicit locale and UTC timezone to prevent SSR/CSR hydration mismatches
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

  // Extract primary featured post (first post)
  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  // Author Spotlight data (dynamic from Sanity)
  const author = featuredPost?.author;
  const authorImageUrl = author?.image
    ? urlFor(author.image).width(400).height(400).url()
    : null;

  // Categories list
  const categories = [
    { id: "ALL", label: locale === "hi" ? "सभी लेख" : "ALL ARTICLES" },
    { id: "FRONTEND", label: "FRONTEND" },
    { id: "BACKEND", label: "BACKEND" },
    { id: "ARCHITECTURE", label: "ARCHITECTURE" },
  ];

  // Filter posts based on category selection
  const filteredPosts = posts.filter((p) => {
    if (selectedCategory === "ALL") return true;
    const titleLower = p.title?.toLowerCase() || "";
    if (selectedCategory === "FRONTEND")
      return titleLower.includes("react") || titleLower.includes("next") || titleLower.includes("css") || titleLower.includes("ui");
    if (selectedCategory === "BACKEND")
      return titleLower.includes("mongo") || titleLower.includes("api") || titleLower.includes("data") || titleLower.includes("rest");
    if (selectedCategory === "ARCHITECTURE")
      return titleLower.includes("architecture") || titleLower.includes("sanity") || titleLower.includes("typescript");
    return true;
  });

  return (
    <div className="space-y-16">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs text-zinc-500">
          <span>{filteredPosts.length}</span> {locale === "hi" ? "लेख उपलब्ध" : "ARTICLES PUBLISHED"}
        </div>
      </div>

      {/* Featured Main Spotlight (If ALL category selected) */}
      {selectedCategory === "ALL" && featuredPost && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Featured Post Card */}
          <div className="lg:col-span-8 bg-zinc-900 text-white rounded-2xl overflow-hidden border border-zinc-800 flex flex-col justify-between group shadow-xl">
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
              {featuredPost.image ? (
                <Image
                  src={urlFor(featuredPost.image).width(1200).height(675).url()}
                  alt={featuredPost.title}
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-zinc-950" />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              <div className="absolute top-4 left-4 bg-red-600 text-white font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md shadow-md">
                FEATURED ARTICLE
              </div>
            </div>

            <div className="p-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-red-400 transition-colors leading-tight">
                <Link href={`/${locale}/blog/${featuredPost.slug}`}>
                  {featuredPost.title}
                </Link>
              </h2>

              {featuredPost.description && (
                <p className="text-sm text-zinc-300 font-normal leading-relaxed line-clamp-3">
                  {featuredPost.description}
                </p>
              )}

              <div className="pt-4 flex items-center justify-between border-t border-zinc-800">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-red-600 overflow-hidden flex items-center justify-center font-mono font-bold text-xs text-white">
                    {authorImageUrl ? (
                      <Image
                        src={authorImageUrl}
                        alt={author?.name || "Author"}
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{author?.name ? author.name.slice(0, 2).toUpperCase() : "DEV"}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-white">{author?.name || "Lead Engineer"}</p>
                    <p className="text-[10px] font-mono text-zinc-400">
                      {formatDate(featuredPost.publishedAt)}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/${locale}/blog/${featuredPost.slug}`}
                  className="px-6 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-600/20 inline-flex items-center gap-2"
                >
                  <span>{locale === "hi" ? "पूरा लेख पढ़ें" : "READ ARTICLE"}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Dynamic Author Profile Spotlight Card */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 font-mono text-xs font-bold text-red-500 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>{locale === "hi" ? "लेखक प्रोफ़ाइल" : "AUTHOR SPOTLIGHT"}</span>
              </div>

              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-red-500/30 bg-zinc-900 shadow-md">
                  {authorImageUrl ? (
                    <Image
                      src={authorImageUrl}
                      alt={author?.name || "Author"}
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono text-xl font-bold text-zinc-400">
                      {author?.name ? author.name.slice(0, 2).toUpperCase() : "DEV"}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono">
                    {author?.name || "Technical Team"}
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">FULL-STACK DEVELOPER</p>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {author?.bio || (locale === "hi"
                    ? "आधुनिक वेब आर्किटेक्चर, नेक्स्ट.जेएस और हेडलेस सिस्टम में विशेषज्ञता रखने वाले सॉफ्टवेयर इंजीनियर।"
                    : "Software Engineer specializing in modern web architecture, Next.js, and headless CMS ecosystems.")}
                </p>
              </div>
            </div>

            {/* Author Tech Stack Pills */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider text-center">
                CORE TECH STACK
              </p>
              <div className="flex flex-wrap gap-2 justify-center font-mono text-[10px]">
                <span className="px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold">
                  NEXT.JS 16
                </span>
                <span className="px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold">
                  SANITY STUDIO
                </span>
                <span className="px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold">
                  TYPESCRIPT
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid for Articles */}
      <div className="space-y-8">
        <h3 className="text-xl font-bold font-mono tracking-wide text-zinc-900 dark:text-zinc-100 border-l-4 border-red-600 pl-4">
          {selectedCategory === "ALL"
            ? (locale === "hi" ? "नवीनतम प्रकाशित लेख" : "LATEST PUBLISHED ARTICLES")
            : `${selectedCategory} ARTICLES`}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {(selectedCategory === "ALL" ? remainingPosts : filteredPosts).map((post: any, idx: number) => (
            <BlogCard key={post._id || `${post.slug}-${idx}`} post={post} locale={locale} />
          ))}
        </div>
      </div>
    </div>
  );
}
