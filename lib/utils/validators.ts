/**
 * Utilitaires de validation
 */

import { TRACKING_CONFIG } from '@/config/constants';

/**
 * Valide un numéro de tracking
 */
export const validateTrackingNumber = (trackingNumber: string): {
  isValid: boolean;
  error?: string;
} => {
  // Nettoie le numéro (retire les espaces)
  const cleaned = trackingNumber.trim().replace(/\s+/g, '');

  // Vérifie la longueur
  if (cleaned.length < TRACKING_CONFIG.minLength) {
    return {
      isValid: false,
      error: `Le numéro de suivi doit contenir au moins ${TRACKING_CONFIG.minLength} caractères`,
    };
  }

  if (cleaned.length > TRACKING_CONFIG.maxLength) {
    return {
      isValid: false,
      error: `Le numéro de suivi ne peut pas dépasser ${TRACKING_CONFIG.maxLength} caractères`,
    };
  }

  // Vérifie le format (alphanumerique + tirets)
  const alphanumericPattern = /^[A-Za-z0-9-]+$/;
  if (!alphanumericPattern.test(cleaned)) {
    return {
      isValid: false,
      error: 'Le numéro de suivi ne peut contenir que des lettres, chiffres et tirets',
    };
  }

  return { isValid: true };
};

/**
 * Détecte le transporteur basé sur le format du numéro de tracking
 */
export const detectCarrier = (trackingNumber: string): string | null => {
  const cleaned = trackingNumber.trim().replace(/\s+/g, '').toUpperCase();

  // UPS: commence par 1Z
  if (/^1Z[A-Z0-9]{16}$/.test(cleaned)) return 'ups';

  // FedEx: 12 ou 14 chiffres
  if (/^\d{12}$/.test(cleaned) || /^\d{14}$/.test(cleaned)) return 'fedex';

  // USPS: divers formats
  if (/^\d{20,22}$/.test(cleaned)) return 'usps';
  if (/^(94|93|92|94|95)\d{20}$/.test(cleaned)) return 'usps';

  // DHL: 10 chiffres
  if (/^\d{10}$/.test(cleaned)) return 'dhl';

  // Chronopost: commence par XZ, XT, etc.
  if (/^[A-Z]{2}\d{9}[A-Z]{2}$/.test(cleaned)) return 'chronopost';

  // Colissimo: commence par 6A ou 7A
  if (/^[67][A-Z]\d{11}$/.test(cleaned)) return 'colissimo';

  return null;
};
