import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { translate } from "google-translate-api-x";

// Initialize Sanity client with Write Token for background document creation
const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "yortnlki",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-07-20",
  token: process.env.SANITY_WRITE_TOKEN, // Write token required to mutate documents from backend
  useCdn: false,
});

const TARGET_LANGUAGES = ["hi", "de", "es"];

// Helper to translate plain text
async function translateText(text: string, targetLang: string): Promise<string> {
  if (!text || typeof text !== "string" || !text.trim()) return "";
  try {
    const res = await translate(text.trim().slice(0, 5000), { from: "en", to: targetLang });
    return res.text || text;
  } catch {
    return text;
  }
}

// Helper to translate Portable Text blocks
async function translateBlocks(blocks: any[], targetLang: string): Promise<any[]> {
  if (!Array.isArray(blocks)) return blocks;
  return Promise.all(
    blocks.map(async (block) => {
      if (block._type !== "block" || !Array.isArray(block.children)) return block;
      const children = await Promise.all(
        block.children.map(async (child: any) => {
          if (child._type === "span" && typeof child.text === "string" && child.text.trim()) {
            const translatedText = await translateText(child.text, targetLang);
            return { ...child, text: translatedText };
          }
          return child;
        })
      );
      return { ...block, children };
    })
  );
}

export async function POST(req: NextRequest) {
  try {
    // Optional secret verification
    const secret = req.nextUrl.searchParams.get("secret");
    if (process.env.SANITY_WEBHOOK_SECRET && secret !== process.env.SANITY_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Unauthorized invalid webhook secret" }, { status: 401 });
    }

    const payload = await req.json();
    const { _id, title, description, body, seo, slug, image, author, language } = payload;

    // Only process base English posts
    if (language && language !== "en") {
      return NextResponse.json({ message: "Skipping non-English document payload." });
    }

    if (!_id || !title) {
      return NextResponse.json({ error: "Invalid payload missing _id or title" }, { status: 400 });
    }

    const cleanBaseId = _id.replace(/^drafts\./, "");
    const results: Record<string, string> = {};

    // 1. Fetch or create translation metadata document
    let metadata = await writeClient.fetch(
      `*[_type == "translation.metadata" && references($id)][0]`,
      { id: cleanBaseId }
    );

    const translationsMap: Record<string, { _type: "reference"; _ref: string }> = {
      en: { _type: "reference", _ref: cleanBaseId },
    };

    if (metadata?.translations) {
      metadata.translations.forEach((item: any) => {
        if (item._key && item.value?._ref) {
          translationsMap[item._key] = item.value;
        }
      });
    }

    // 2. Iterate through missing target languages and translate automatically
    for (const targetLang of TARGET_LANGUAGES) {
      // Create translation content
      const translatedTitle = await translateText(title, targetLang);
      const translatedDescription = description ? await translateText(description, targetLang) : "";
      const translatedBody = body ? await translateBlocks(body, targetLang) : undefined;
      const translatedSeo = seo
        ? {
            metaTitle: seo.metaTitle ? await translateText(seo.metaTitle, targetLang) : "",
            metaDescription: seo.metaDescription ? await translateText(seo.metaDescription, targetLang) : "",
          }
        : undefined;

      const translationDocId = `${cleanBaseId}__i18n_${targetLang}`;

      // Create or replace target language post document
      await writeClient.createOrReplace({
        _id: translationDocId,
        _type: "post",
        title: translatedTitle,
        description: translatedDescription,
        body: translatedBody,
        seo: translatedSeo,
        slug: slug ? { _type: "slug", current: slug.current || slug } : undefined,
        image: image || undefined,
        author: author || undefined,
        language: targetLang,
        publishedAt: new Date().toISOString(),
      });

      translationsMap[targetLang] = { _type: "reference", _ref: translationDocId };
      results[targetLang] = translationDocId;
    }

    // 3. Update translation metadata document
    const metadataId = `translation.metadata.${cleanBaseId}`;
    const translationsArray = Object.entries(translationsMap).map(([langKey, refObj]) => ({
      _key: langKey,
      value: refObj,
    }));

    await writeClient.createOrReplace({
      _id: metadataId,
      _type: "translation.metadata",
      schemaTypes: ["post"],
      translations: translationsArray,
    });

    return NextResponse.json({
      success: true,
      message: "Automated multi-language translation workflow complete.",
      translations: results,
    });
  } catch (error: any) {
    console.error("Sanity Webhook Auto-Translate Error:", error);
    return NextResponse.json({ error: error?.message || "Webhook processing failed" }, { status: 500 });
  }
}
