'use client';

import { useEffect } from 'react';
import { setGlobalTranslations } from '../sanity/lib/translationStore';

interface Translation {
  language: string;
  slug: string;
}

interface TranslationSetterProps {
  translations: Translation[];
}

export default function TranslationSetter({ translations }: TranslationSetterProps) {
  useEffect(() => {
    setGlobalTranslations(translations, true);
    // Cleanup on unmount (e.g. when navigating away to homepage)
    return () => {
      setGlobalTranslations([], false);
    };
  }, [translations]);

  return null;
}
