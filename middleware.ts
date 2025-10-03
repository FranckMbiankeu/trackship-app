/**
 * Middleware pour next-intl
 * Gère la détection et le routage des locales
 */

import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n/request';

export default createMiddleware({
  // Liste des locales supportées
  locales,

  // Locale par défaut
  defaultLocale,

  // Toujours afficher le préfixe de locale dans l'URL
  localePrefix: 'always',
});

export const config = {
  // Matcher pour toutes les routes sauf les fichiers statiques et API
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
