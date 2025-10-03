/**
 * Utilitaires de formatage
 */

/**
 * Formate une date ISO en format lisible
 */
export const formatDate = (isoDate: string, locale: string = 'fr-FR'): string => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

/**
 * Formate une date ISO en format date + heure
 */
export const formatDateTime = (isoDate: string, locale: string = 'fr-FR'): string => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Formate une date en format relatif (il y a X heures)
 */
export const formatRelativeTime = (isoDate: string, locale: string = 'fr-FR'): string => {
  const date = new Date(isoDate);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'À l\'instant';
  if (diffInSeconds < 3600) return `Il y a ${Math.floor(diffInSeconds / 60)} min`;
  if (diffInSeconds < 86400) return `Il y a ${Math.floor(diffInSeconds / 3600)}h`;
  if (diffInSeconds < 604800) return `Il y a ${Math.floor(diffInSeconds / 86400)}j`;

  return formatDate(isoDate, locale);
};

/**
 * Formate un numéro de tracking avec des espaces pour la lisibilité
 */
export const formatTrackingNumber = (trackingNumber: string): string => {
  // Ajoute un espace tous les 4 caractères
  return trackingNumber.replace(/(.{4})/g, '$1 ').trim();
};

/**
 * Formate un poids avec son unité
 */
export const formatWeight = (value: number, unit: 'kg' | 'lb'): string => {
  return `${value.toFixed(2)} ${unit}`;
};

/**
 * Formate des dimensions avec leur unité
 */
export const formatDimensions = (
  length: number,
  width: number,
  height: number,
  unit: 'cm' | 'in'
): string => {
  return `${length} × ${width} × ${height} ${unit}`;
};
