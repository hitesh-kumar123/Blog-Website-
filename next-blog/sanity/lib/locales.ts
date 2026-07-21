export const locales = ['en', 'hi', 'de', 'es'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const languageNames: Record<Locale, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  de: 'German (Deutsch)',
  es: 'Spanish (Español)',
};
