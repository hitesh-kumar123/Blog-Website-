"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import BlogCard from "./BlogCard";
import { Locale } from "../sanity/lib/locales";
import { Search, X, LayoutGrid, List, Sparkles, ArrowRight, Flame } from "lucide-react";

type BlogListProps = {
  posts: any[];
  locale: Locale;
};

export default function BlogList({ posts, locale }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  if (!posts || posts.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h3 className="text-xl font-mono font-bold text-[#a39a8d]">
          {locale === "hi" ? "कोई लेख नहीं मिला" : "No posts published yet"}
        </h3>
        <p className="text-sm text-[#8a8175] font-sans">
          {locale === "hi"
            ? "कृपया Sanity Studio में लेख प्रकाशित करें।"
            : "Please publish articles in Sanity Studio."}
        </p>
      </div>
    );
  }

  // Formatting helper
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

  // Categories list
  const categories = [
    { id: "ALL", label: locale === "hi" ? "सभी लेख" : "ALL ARTICLES" },
    { id: "FRONTEND", label: "FRONTEND" },
    { id: "BACKEND", label: "BACKEND" },
    { id: "ARCHITECTURE", label: "ARCHITECTURE" },
  ];

  // Filter posts based on category selection & live search query
  const filteredPosts = posts.filter((p) => {
    // 1. Category Filter
    const titleLower = p.title?.toLowerCase() || "";
    const descLower = p.description?.toLowerCase() || "";
    const authorLower = p.author?.name?.toLowerCase() || "";

    let matchesCategory = true;
    if (selectedCategory === "FRONTEND") {
      matchesCategory = titleLower.includes("react") || titleLower.includes("next") || titleLower.includes("css") || titleLower.includes("ui") || titleLower.includes("design");
    } else if (selectedCategory === "BACKEND") {
      matchesCategory = titleLower.includes("mongo") || titleLower.includes("api") || titleLower.includes("data") || titleLower.includes("rest") || titleLower.includes("graphql");
    } else if (selectedCategory === "ARCHITECTURE") {
      matchesCategory = titleLower.includes("architecture") || titleLower.includes("sanity") || titleLower.includes("typescript") || titleLower.includes("cms");
    }

    // 2. Search Filter
    const q = searchQuery.toLowerCase().trim();
    let matchesSearch = true;
    if (q) {
      matchesSearch = titleLower.includes(q) || descLower.includes(q) || authorLower.includes(q);
    }

    return matchesCategory && matchesSearch;
  });

  const featuredPost = posts[0];
  const author = featuredPost?.author;
  const authorImageUrl = author?.image
    ? urlFor(author.image).width(400).height(400).url()
    : null;

  return (
    <div className="space-y-12">
      {/* Top Interactive Controls Bar: Search & Category Filter */}
      <div className="space-y-6 bg-[#211A16] border border-[#B08D57]/20 p-6 rounded-xl shadow-lg">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Interactive Web Search Input Box */}
          <div className="relative flex-1 max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8a8175]">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={locale === "hi" ? "लेख, तकनीक या कीवर्ड खोजें..." : "Search articles by title, tech stack, or keyword..."}
              className="w-full bg-[#18120F] border border-[#B08D57]/25 rounded-lg pl-10 pr-10 py-2.5 text-xs font-mono text-[#F2F0ED] placeholder-[#5c554c] focus:outline-none focus:border-[#E31C1C] focus:ring-1 focus:ring-[#E31C1C] transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8a8175] hover:text-[#F2F0ED] transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* View Mode Toggle Buttons */}
          <div className="flex items-center space-x-2 shrink-0 self-end md:self-auto">
            <button
              onClick={() => setViewMode("grid")}
              title="Grid View"
              className={`p-2 rounded-lg border font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#E31C1C] text-[#F2F0ED] border-[#E31C1C]"
                  : "bg-[#18120F] text-[#8a8175] border-[#B08D57]/20 hover:text-[#DCD7CE]"
              }`}
            >
              <LayoutGrid size={14} />
              <span className="hidden sm:inline text-[10px] font-bold">GRID</span>
            </button>

            <button
              onClick={() => setViewMode("list")}
              title="Compact List View"
              className={`p-2 rounded-lg border font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#E31C1C] text-[#F2F0ED] border-[#E31C1C]"
                  : "bg-[#18120F] text-[#8a8175] border-[#B08D57]/20 hover:text-[#DCD7CE]"
              }`}
            >
              <List size={14} />
              <span className="hidden sm:inline text-[10px] font-bold">LIST</span>
            </button>
          </div>
        </div>

        {/* Category Pills & Counter */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#B08D57]/15">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#E31C1C] text-[#F2F0ED] shadow-[0_4px_16px_-4px_rgba(227,28,28,0.5)] border border-[#E31C1C]"
                    : "bg-[#18120F] text-[#8a8175] hover:text-[#DCD7CE] border border-[#B08D57]/20 hover:border-[#B08D57]/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="font-mono text-xs text-[#8a8175] flex items-center gap-2">
            <Sparkles size={13} className="text-[#E31C1C]" />
            <span>
              <strong className="text-[#F2F0ED]">{filteredPosts.length}</strong>{" "}
              {locale === "hi" ? "लेख मिले" : "ARTICLES FOUND"}
            </span>
          </div>
        </div>
      </div>

      {/* Featured Main Spotlight (Show if ALL selected & no active search) */}
      {selectedCategory === "ALL" && !searchQuery && featuredPost && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Featured Card */}
          <div className="lg:col-span-8 bg-[#211A16] text-[#F2F0ED] rounded-xl overflow-hidden border border-[#B08D57]/20 flex flex-col justify-between group hover:border-[#E31C1C]/40 transition-all duration-300 shadow-xl">
            <div className="relative aspect-video w-full overflow-hidden bg-[#18120F]">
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
                <div className="w-full h-full bg-linear-to-br from-[#E31C1C]/30 via-[#6E0F14]/20 to-[#18120F] flex items-center justify-center p-8 text-center font-mono text-lg font-bold text-[#F2F0ED]/90 border-b border-[#B08D57]/15">
                  &lt;{featuredPost.title} /&gt;
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-[#211A16] via-[#211A16]/30 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#E31C1C] text-[#F2F0ED] font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md shadow-md flex items-center gap-1.5">
                <Flame size={12} />
                <span>FEATURED STORY</span>
              </div>
            </div>

            <div className="p-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-[#F2F0ED] group-hover:text-[#E31C1C] transition-colors leading-tight">
                <Link href={`/${locale}/blog/${featuredPost.slug}`}>
                  {featuredPost.title}
                </Link>
              </h2>

              {featuredPost.description && (
                <p className="text-sm text-[#a39a8d] font-normal leading-relaxed line-clamp-3">
                  {featuredPost.description}
                </p>
              )}

              <div className="pt-4 flex items-center justify-between border-t border-[#B08D57]/15">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-md bg-[#E31C1C] overflow-hidden flex items-center justify-center font-mono font-bold text-xs text-[#F2F0ED] border border-[#E31C1C]/40">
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
                    <p className="text-xs font-mono font-bold text-[#F2F0ED]">{author?.name || "Lead Engineer"}</p>
                    <p className="text-[10px] font-mono text-[#8a8175]">
                      {formatDate(featuredPost.publishedAt)}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/${locale}/blog/${featuredPost.slug}`}
                  className="px-5 py-2 rounded-lg bg-[#E31C1C] hover:bg-[#6E0F14] text-[#F2F0ED] font-mono text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-md"
                >
                  <span>{locale === "hi" ? "पूरा लेख पढ़ें" : "READ ARTICLE"}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Author Profile Spotlight Card */}
          <div className="lg:col-span-4 bg-[#211A16] border border-[#B08D57]/20 rounded-xl p-8 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 font-mono text-xs font-bold text-[#E31C1C] uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#E31C1C] animate-pulse" />
                <span>{locale === "hi" ? "लेखक प्रोफ़ाइल" : "AUTHOR SPOTLIGHT"}</span>
              </div>

              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden border border-[#B08D57]/30 bg-[#18120F] shadow-lg">
                  {authorImageUrl ? (
                    <Image
                      src={authorImageUrl}
                      alt={author?.name || "Author"}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono text-xl font-bold text-[#8a8175]">
                      {author?.name ? author.name.slice(0, 2).toUpperCase() : "DEV"}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#F2F0ED] font-mono">
                    {author?.name || "Technical Team"}
                  </h3>
                  <p className="text-xs text-[#8a8175] font-mono mt-0.5">SOFTWARE ARCHITECT</p>
                </div>

                <p className="text-xs text-[#a39a8d] leading-relaxed">
                  {author?.bio || (locale === "hi"
                    ? "आधुनिक वेब आर्किटेक्चर, नेक्स्ट.जेएस और हेडलेस सिस्टम में विशेषज्ञता रखने वाले सॉफ्टवेयर इंजीनियर।"
                    : "Software Engineer specializing in modern web architecture, Next.js, and headless CMS ecosystems.")}
                </p>
              </div>
            </div>

            {/* Author Tech Stack Pills */}
            <div className="pt-6 border-t border-[#B08D57]/15 space-y-3">
              <p className="text-[10px] font-mono font-bold text-[#8a8175] uppercase tracking-wider text-center">
                CORE TECH STACK
              </p>
              <div className="flex flex-wrap gap-2 justify-center font-mono text-[10px]">
                <span className="px-3 py-1 rounded-md bg-[#18120F] border border-[#B08D57]/20 text-[#DCD7CE] font-semibold">
                  NEXT.JS 16
                </span>
                <span className="px-3 py-1 rounded-md bg-[#18120F] border border-[#B08D57]/20 text-[#DCD7CE] font-semibold">
                  SANITY STUDIO
                </span>
                <span className="px-3 py-1 rounded-md bg-[#18120F] border border-[#B08D57]/20 text-[#DCD7CE] font-semibold">
                  TYPESCRIPT
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Articles Grid / List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-l-4 border-[#B08D57] pl-4">
          <h3 className="text-xl font-bold font-mono tracking-wide text-[#F2F0ED]">
            {searchQuery
              ? (locale === "hi" ? `खोज परिणाम (${filteredPosts.length})` : `SEARCH RESULTS (${filteredPosts.length})`)
              : selectedCategory === "ALL"
              ? (locale === "hi" ? "नवीनतम प्रकाशित लेख" : "EXPLORE ARTICLES")
              : `${selectedCategory} ARTICLES`}
          </h3>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-[#211A16] border border-[#B08D57]/15 rounded-xl">
            <p className="text-sm font-mono text-[#a39a8d]">
              {locale === "hi" ? "आपकी खोज के लिए कोई लेख नहीं मिला।" : "No articles found matching your search term."}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
              }}
              className="text-xs font-mono font-bold text-[#E31C1C] hover:underline cursor-pointer"
            >
              {locale === "hi" ? "सभी फ़िल्टर साफ़ करें" : "Clear all filters"}
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
                : "flex flex-col space-y-4"
            }
          >
            {filteredPosts.map((post: any, idx: number) => (
              <BlogCard
                key={post._id || `${post.slug}-${idx}`}
                post={post}
                locale={locale}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}