/**
 * Configuration des transporteurs supportés
 */

import { Carrier } from '@/types/carrier.types';

export const CARRIERS: Carrier[] = [
  {
    code: 'dhl',
    name: 'DHL Express',
    region: 'international',
    isActive: true,
  },
  {
    code: 'fedex',
    name: 'FedEx',
    region: 'international',
    isActive: true,
  },
  {
    code: 'ups',
    name: 'UPS',
    region: 'international',
    isActive: true,
  },
  {
    code: 'usps',
    name: 'USPS',
    region: 'usa',
    isActive: true,
  },
  {
    code: 'tnt',
    name: 'TNT',
    region: 'europe',
    isActive: true,
  },
  {
    code: 'dpd',
    name: 'DPD',
    region: 'europe',
    isActive: true,
  },
  {
    code: 'chronopost',
    name: 'Chronopost',
    region: 'france',
    isActive: true,
  },
  {
    code: 'colissimo',
    name: 'Colissimo',
    region: 'france',
    isActive: true,
  },
  {
    code: 'gls',
    name: 'GLS',
    region: 'europe',
    isActive: true,
  },
  {
    code: 'hermes',
    name: 'Hermes',
    region: 'europe',
    isActive: true,
  },
  {
    code: 'amazon',
    name: 'Amazon Logistics',
    region: 'international',
    isActive: true,
  },
  {
    code: 'royal-mail',
    name: 'Royal Mail',
    region: 'uk',
    isActive: true,
  },
];

export const getCarrierByCode = (code: string): Carrier | undefined => {
  return CARRIERS.find((carrier) => carrier.code === code);
};

export const getCarriersByRegion = (region: Carrier['region']): Carrier[] => {
  return CARRIERS.filter((carrier) => carrier.region === region && carrier.isActive);
};
