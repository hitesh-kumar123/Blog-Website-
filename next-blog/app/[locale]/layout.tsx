import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Locale } from "@/sanity/lib/locales";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DIABLA | Casual, Funky & Unconventional Stories",
  description: "Discover a bold, cosmopolitan, and creative space filled with design guidelines, development discoveries, and modern styling solutions.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const activeLocale = locale as Locale;

  return (
    <html
      lang={activeLocale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col bg-[#18120F] text-[#F2F0ED] transition-colors duration-150 overflow-x-hidden">
        <Header locale={activeLocale} />
        <div className="flex-1 w-full flex flex-col">
          {children}
        </div>
        <Footer locale={activeLocale} />
      </body>
    </html>
  );
}
