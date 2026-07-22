"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Locale } from "@/sanity/lib/locales";

interface Language {
  code: string;
  name: string;
}

export default function TranslatorPage() {
  const params = useParams();
  const locale = (params?.locale as Locale) || "en";

  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("hi");
  const [languages] = useState<Language[]>([
    { code: "en", name: "English" },
    { code: "hi", name: "Hindi" },
    { code: "de", name: "German" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "ja", name: "Japanese" },
    { code: "it", name: "Italian" },
    { code: "zh-CN", name: "Chinese (Simplified)" },
    { code: "ru", name: "Russian" },
    { code: "pt", name: "Portuguese" },
    { code: "ar", name: "Arabic" },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Handle Translate Trigger
  const handleTranslate = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch("/api/translator/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          sourceLanguage: sourceLang,
          targetLanguage: targetLang,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to translate");
      }

      setTranslatedText(data.translatedText);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred during translation.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Copy to Clipboard
  const handleCopy = () => {
    if (!translatedText) return;
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Translation labels based on Active Locale
  const content = {
    hi: {
      title: "लाइव अनुवादक",
      subtitle: "मुफ़्त रीयल-टाइम अनुवाद टूल",
      from: "से:",
      to: "को:",
      inputPlaceholder: "अनुवाद करने के लिए यहां कुछ लिखें...",
      outputPlaceholder: "अनुवादित पाठ यहां दिखाई देगा...",
      buttonTranslate: "अनुवाद करें",
      buttonTranslating: "अनुवाद हो रहा है...",
      copied: "कॉपी हो गया!",
      copy: "पाठ कॉपी करें",
      backHome: "मुखपृष्ठ पर वापस जाएं",
    },
    de: {
      title: "Live-Übersetzer",
      subtitle: "Kostenloses Echtzeit-Übersetzungstool",
      from: "Von:",
      to: "Nach:",
      inputPlaceholder: "Geben Sie hier Text zum Übersetzen ein...",
      outputPlaceholder: "Die Übersetzung wird hier angezeigt...",
      buttonTranslate: "Übersetzen",
      buttonTranslating: "Übersetze...",
      copied: "Kopiert!",
      copy: "Text kopieren",
      backHome: "Zur Startseite",
    },
    es: {
      title: "Traductor en Vivo",
      subtitle: "Herramienta gratuita de traducción en tiempo real",
      from: "De:",
      to: "A:",
      inputPlaceholder: "Escribe algo para traducir...",
      outputPlaceholder: "La traducción aparecerá aquí...",
      buttonTranslate: "Traducir",
      buttonTranslating: "Traduciendo...",
      copied: "¡Copiado!",
      copy: "Copiar texto",
      backHome: "Volver al inicio",
    },
    en: {
      title: "Live Translator",
      subtitle: "Free real-time translation tool",
      from: "From:",
      to: "To:",
      inputPlaceholder: "Type something to translate...",
      outputPlaceholder: "Translation will appear here...",
      buttonTranslate: "Translate",
      buttonTranslating: "Translating...",
      copied: "Copied!",
      copy: "Copy Text",
      backHome: "Back to Home",
    },
  }[locale];

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-20 text-[10px] font-black uppercase tracking-[0.18em] text-[#e31c1c]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Link href={`/${locale}`} className="text-gray-400 hover:text-[#e31c1c] transition-colors mb-4 inline-block font-bold">
            &larr; {content.backHome}
          </Link>
          <h1 className="text-4xl md:text-5xl font-black tracking-widest text-[#e31c1c]">
            {content.title}
          </h1>
          <p className="text-gray-500 font-bold select-none">{content.subtitle}</p>
        </div>

        {/* Translation Card Container */}
        <div className="bg-white border-2 border-[#e31c1c] p-8 space-y-8 shadow-xl">
          {/* Select Languages Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* From Language */}
            <div className="space-y-3">
              <label className="block text-gray-500 font-bold">{content.from}</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 text-[#e31c1c] font-black tracking-widest uppercase py-3 px-4 focus:outline-none focus:border-[#e31c1c]"
              >
                <option value="auto">Auto-Detect</option>
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* To Language */}
            <div className="space-y-3">
              <label className="block text-gray-500 font-bold">{content.to}</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 text-[#e31c1c] font-black tracking-widest uppercase py-3 px-4 focus:outline-none focus:border-[#e31c1c]"
              >
                {languages
                  .filter((lang) => lang.code !== "auto")
                  .map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Text Areas Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Source Text Input */}
            <div className="space-y-3 relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={content.inputPlaceholder}
                maxLength={5000}
                rows={8}
                className="w-full bg-zinc-50 border border-zinc-200 text-[#e31c1c] placeholder:opacity-50 font-bold py-4 px-5 focus:outline-none focus:border-[#e31c1c] resize-none tracking-wider normal-case"
              />
              <div className="flex items-center gap-4 justify-between mt-2">
                <span className="text-gray-400 font-bold text-[8px] select-none">
                  {text.length} / 5000
                </span>
              </div>
            </div>

            {/* Target Text Output */}
            <div className="space-y-3 relative">
              <textarea
                value={translatedText}
                readOnly
                placeholder={content.outputPlaceholder}
                rows={8}
                className="w-full bg-zinc-100 border border-zinc-200 text-[#e31c1c] placeholder:opacity-50 font-bold py-4 px-5 focus:outline-none resize-none tracking-wider normal-case"
              />
              <div className="flex items-center gap-4 justify-end mt-2">
                {/* Copy Text Button */}
                {translatedText && (
                  <button
                    onClick={handleCopy}
                    className="px-5 py-2 border border-[#e31c1c] text-[#e31c1c] bg-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] hover:bg-[#e31c1c] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? content.copied : content.copy}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 font-bold tracking-normal normal-case">
              {errorMsg}
            </div>
          )}

          {/* Trigger Translate Action */}
          <div className="text-center pt-4">
            <button
              onClick={handleTranslate}
              disabled={isLoading || !text.trim()}
              className="w-full md:w-auto md:px-12 py-4 border-2 border-[#e31c1c] text-white bg-[#e31c1c] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#e31c1c] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer select-none"
            >
              {isLoading ? content.buttonTranslating : content.buttonTranslate}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
