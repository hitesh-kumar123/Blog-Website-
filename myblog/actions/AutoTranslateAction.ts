import { useState } from "react";
import { useClient, useDocumentOperation } from "sanity";
import { useToast } from "@sanity/ui";

export function AutoTranslateAction(props: any) {
  const { id, type, draft, published, onComplete } = props;
  const client = useClient({ apiVersion: "2026-07-20" });
  const { patch } = useDocumentOperation(id, type);
  const toast = useToast();
  const [isTranslating, setIsTranslating] = useState(false);

  // Get target language code directly from document fields
  const targetLanguage = draft?.language || published?.language || (props.value as any)?.language;

  // Only show this button for translation documents (not the base English document)
  const isTranslationDoc = targetLanguage && targetLanguage !== "en" && type === "post";

  if (!isTranslationDoc) {
    return null;
  }

  const handleTranslate = async () => {
    setIsTranslating(true);
    try {
      // 1. Get the base English document ID
      let englishBaseId = id.replace(/__i18n_\w+$/, "").replace(/^drafts\./, "");

      // 2. Fetch translation metadata to verify canonical English document ID
      const metadata = await client.fetch(
        `*[_type == "translation.metadata" && (references($id) || references($draftId))][0]`,
        { id: englishBaseId, draftId: `drafts.${englishBaseId}` }
      );

      if (metadata?.translations) {
        const enTranslation = metadata.translations.find((t: any) => t._key === "en");
        if (enTranslation?.value?._ref) {
          englishBaseId = enTranslation.value._ref.replace(/^drafts\./, "");
        }
      }

      // 3. Fetch canonical English document content
      const englishDoc = await client.fetch(
        `*[_id == $id || _id == "drafts." + $id][0]{
          title,
          description,
          body,
          seo,
          "slug": slug.current
        }`,
        { id: englishBaseId }
      );

      if (!englishDoc || !englishDoc.title) {
        toast.push({
          status: "error",
          title: "Could not find canonical English post to translate.",
        });
        setIsTranslating(false);
        return;
      }

      // 4. Call translation API endpoint
      const response = await fetch("http://localhost:3000/api/translator/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: englishDoc.title,
          sourceLanguage: "en",
          targetLanguage: targetLanguage,
          body: englishDoc.body,
          seo: englishDoc.seo,
        }),
      });

      let translatedTitle = "";
      let translatedDescription = "";
      let translatedBody = englishDoc.body;
      let translatedSeo = englishDoc.seo;

      if (response.ok) {
        const data = await response.json();
        translatedTitle = data.translatedText || englishDoc.title;
        if (data.translatedBody) translatedBody = data.translatedBody;
        if (data.translatedSeo) translatedSeo = data.translatedSeo;
      } else {
        // Fallback for direct browser Google translate call if API fails
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(englishDoc.title)}`;
        const fallbackRes = await fetch(url);
        const fallbackData = await fallbackRes.json();
        if (fallbackData?.[0]) {
          translatedTitle = fallbackData[0].map((s: any) => s[0]).join("");
        }
      }

      // Translate description if available
      if (englishDoc.description) {
        const descRes = await fetch("http://localhost:3000/api/translator/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: englishDoc.description,
            sourceLanguage: "en",
            targetLanguage: targetLanguage,
          }),
        });
        if (descRes.ok) {
          const descData = await descRes.json();
          translatedDescription = descData.translatedText || englishDoc.description;
        }
      }

      // 5. Update editor fields in Sanity Studio
      const patches: any[] = [];
      if (translatedTitle) patches.push({ set: { title: translatedTitle } });
      if (translatedDescription) patches.push({ set: { description: translatedDescription } });
      if (translatedBody) patches.push({ set: { body: translatedBody } });
      if (translatedSeo) patches.push({ set: { seo: translatedSeo } });
      if (englishDoc.slug) patches.push({ set: { slug: { _type: "slug", current: englishDoc.slug } } });

      patch.execute(patches);

      toast.push({
        status: "success",
        title: "Auto-Translation Complete!",
        description: `Successfully translated post into ${targetLanguage.toUpperCase()}`,
      });

      if (onComplete) onComplete();
    } catch (error: any) {
      console.error("Auto Translation Action Error:", error);
      toast.push({
        status: "error",
        title: "Auto-Translation Failed",
        description: error?.message || "Please check network and Next.js server connection.",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  return {
    disabled: isTranslating,
    label: isTranslating ? "Translating..." : "Auto-Translate",
    title: `Translate fields automatically from English to ${targetLanguage.toUpperCase()}`,
    onHandle: handleTranslate,
  };
}
