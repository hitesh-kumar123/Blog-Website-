import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

import { Locale } from "../sanity/lib/locales";

type BlogCardProps = {
  post: any;
  locale: Locale;
  buttonText?: string;
};

export default function BlogCard({ post, locale, buttonText }: BlogCardProps) {
  // Infer category label
  const titleLower = post?.title?.toLowerCase() || "";
  let category = "NEWS";
  if (titleLower.includes("design") || titleLower.includes("css") || titleLower.includes("ui")) {
    category = "DEV";
  } else if (titleLower.includes("code") || titleLower.includes("react") || titleLower.includes("next")) {
    category = "CODE";
  } else if (titleLower.includes("sanity") || titleLower.includes("cms")) {
    category = "TECH";
  }

  const finalButtonText = buttonText || category;

  return (
    <Link href={`/${locale}/blog/${post.slug}`} className="group block text-center space-y-4">
      <article className="space-y-4">
        {/* Card Cover Image */}
        {post.image && (
          <div className="relative aspect-3/4 sm:aspect-4/5 w-full overflow-hidden bg-gray-50">
            <Image
              src={urlFor(post.image).width(600).height(750).url()}
              alt={post.title}
              width={600}
              height={750}
              className="h-full w-full object-cover transform group-hover:scale-101 transition-transform duration-300"
            />
          </div>
        )}

        {/* Category Label */}
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#e31c1c]">
          {category}
        </div>

        {/* Title */}
        <h2 className="text-sm font-black uppercase tracking-wider leading-[1.3] text-[#e31c1c] max-w-xs mx-auto group-hover:opacity-85 transition-opacity line-clamp-3">
          {post.title}
        </h2>

        {/* Pill Button CTA */}
        <div className="pt-2">
          <span className="inline-block px-8 py-2 border border-[#e31c1c] text-[#e31c1c] rounded-full text-[9px] font-black uppercase tracking-[0.2em] bg-white group-hover:bg-[#e31c1c] group-hover:text-white transition-colors duration-150">
            {finalButtonText}
          </span>
        </div>
      </article>
    </Link>
  );
}