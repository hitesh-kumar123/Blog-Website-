import { NextRequest, NextResponse } from "next/server";
import { translate } from "google-translate-api-x";

export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return response;
}

// Helper to translate plain text using google-translate-api-x
async function translateText(text: string, targetLanguage: string, sourceLanguage = "en"): Promise<string> {
  if (!text || typeof text !== "string" || !text.trim()) return "";
  const sanitizedText = text.trim().slice(0, 5000);
  
  const res = await translate(sanitizedText, {
    from: sourceLanguage === "auto" ? undefined : sourceLanguage,
    to: targetLanguage,
  });
  
  return res.text || text;
}

// Helper to translate Portable Text block objects while preserving block keys and structure
async function translatePortableText(blocks: any[], targetLanguage: string, sourceLanguage = "en"): Promise<any[]> {
  if (!Array.isArray(blocks) || blocks.length === 0) return blocks;

  const translatedBlocks = await Promise.all(
    blocks.map(async (block) => {
      if (block._type !== "block" || !Array.isArray(block.children)) {
        return block;
      }

      const translatedChildren = await Promise.all(
        block.children.map(async (child: any) => {
          if (child._type === "span" && typeof child.text === "string" && child.text.trim()) {
            const translatedSpanText = await translateText(child.text, targetLanguage, sourceLanguage);
            return { ...child, text: translatedSpanText };
          }
          return child;
        })
      );

      return { ...block, children: translatedChildren };
    })
  );

  return translatedBlocks;
}

export async function POST(req: NextRequest) {
  try {
    const { text, body, seo, sourceLanguage = "en", targetLanguage } = await req.json();

    if (!targetLanguage || typeof targetLanguage !== "string") {
      const errorResponse = NextResponse.json(
        { error: "Target language is required." },
        { status: 400 }
      );
      errorResponse.headers.set("Access-Control-Allow-Origin", "*");
      return errorResponse;
    }

    const result: Record<string, any> = {};

    // 1. Translate plain text if provided
    if (text) {
      result.translatedText = await translateText(text, targetLanguage, sourceLanguage);
    }

    // 2. Translate Portable Text blocks if provided
    if (body) {
      result.translatedBody = await translatePortableText(body, targetLanguage, sourceLanguage);
    }

    // 3. Translate SEO fields if provided
    if (seo) {
      result.translatedSeo = {
        metaTitle: seo.metaTitle ? await translateText(seo.metaTitle, targetLanguage, sourceLanguage) : "",
        metaDescription: seo.metaDescription ? await translateText(seo.metaDescription, targetLanguage, sourceLanguage) : "",
      };
    }

    const response = NextResponse.json(result);
    response.headers.set("Access-Control-Allow-Origin", "*");
    return response;
  } catch (error: any) {
    console.error("Translation API Route Error:", error);
    const errorResponse = NextResponse.json(
      { error: error?.message || "Failed to translate content." },
      { status: 500 }
    );
    errorResponse.headers.set("Access-Control-Allow-Origin", "*");
    return errorResponse;
  }
}
