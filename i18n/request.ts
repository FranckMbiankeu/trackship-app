/**
 * Configuration i18n pour next-intl
 */

import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// Langues supportées
export const locales = ['de', 'en', 'fr'] as const;
export type Locale = (typeof locales)[number];

// Langue par défaut
export const defaultLocale: Locale = 'de';

export default getRequestConfig(async ({ locale }) => {
  // Valide que la locale entrante est supportée
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
