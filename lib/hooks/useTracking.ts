/**
 * Hook personnalisé pour gérer le tracking
 */

'use client';

import { useState } from 'react';
import { Shipment } from '@/types/shipment.types';
import { trackShipment } from '@/lib/api/trackingAPI';
import { useLocalStorage } from './useLocalStorage';
import { TRACKING_CONFIG } from '@/config/constants';

interface TrackingState {
  data: Shipment | null;
  isLoading: boolean;
  error: string | null;
}

export function useTracking() {
  const [state, setState] = useState<TrackingState>({
    data: null,
    isLoading: false,
    error: null,
  });

  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('recent-searches', []);

  const track = async (trackingNumber: string) => {
    setState({ data: null, isLoading: true, error: null });

    const response = await trackShipment(trackingNumber);

    if (response.success && response.data) {
      setState({ data: response.data, isLoading: false, error: null });

      // Ajoute aux recherches récentes
      const cleaned = trackingNumber.trim().toUpperCase();
      const updatedSearches = [
        cleaned,
        ...recentSearches.filter((s) => s !== cleaned),
      ].slice(0, TRACKING_CONFIG.maxRecentSearches);
      setRecentSearches(updatedSearches);
    } else {
      setState({
        data: null,
        isLoading: false,
        error: response.error?.message || 'Une erreur est survenue',
      });
    }
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const reset = () => {
    setState({ data: null, isLoading: false, error: null });
  };

  return {
    ...state,
    track,
    clearError,
    reset,
    recentSearches,
  };
}
