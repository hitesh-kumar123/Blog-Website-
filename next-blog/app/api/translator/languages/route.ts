import { NextResponse } from "next/server";

export async function GET() {
  const languages = [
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
  ];

  return NextResponse.json({ languages });
}
