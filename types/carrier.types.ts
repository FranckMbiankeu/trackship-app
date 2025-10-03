/**
 * Types pour les transporteurs
 */

export interface Carrier {
  code: string;
  name: string;
  logo?: string;
  trackingUrl?: string;
  region: 'international' | 'europe' | 'usa' | 'france' | 'uk' | 'asia';
  isActive: boolean;
}

export interface CarrierService {
  code: string;
  name: string;
  description?: string;
  estimatedDays: {
    min: number;
    max: number;
  };
}
