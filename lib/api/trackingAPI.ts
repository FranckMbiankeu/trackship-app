/**
 * API client pour le tracking de colis
 */

import { TrackingResponse } from '@/types/api.types';
import { validateTrackingNumber } from '@/lib/utils/validators';
import { generateMockShipment, delay } from './mockData';

/**
 * Recherche un colis par son numéro de tracking
 */
export const trackShipment = async (trackingNumber: string): Promise<TrackingResponse> => {
  // Validation
  const validation = validateTrackingNumber(trackingNumber);
  if (!validation.isValid) {
    return {
      success: false,
      error: {
        code: 'INVALID_TRACKING_NUMBER',
        message: validation.error || 'Numéro de suivi invalide',
      },
    };
  }

  try {
    // Simule un délai réseau
    await delay(1000);

    // Pour l'instant, on utilise les données mockées
    // TODO: Remplacer par un vrai appel API en Phase 2
    const shipment = generateMockShipment(trackingNumber.trim().replace(/\s+/g, ''));

    return {
      success: true,
      data: shipment,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'API_ERROR',
        message: 'Une erreur est survenue lors de la recherche',
        details: error instanceof Error ? { message: error.message } : {},
      },
    };
  }
};

/**
 * Recherche plusieurs colis
 */
export const trackMultipleShipments = async (
  trackingNumbers: string[]
): Promise<TrackingResponse[]> => {
  const promises = trackingNumbers.map((tn) => trackShipment(tn));
  return Promise.all(promises);
};
