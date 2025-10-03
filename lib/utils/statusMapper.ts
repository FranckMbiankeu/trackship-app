/**
 * Utilitaires pour le mapping des statuts de colis
 */

import { ShipmentStatus } from '@/types/shipment.types';

export interface StatusConfig {
  label: string;
  color: 'success' | 'info' | 'warning' | 'error';
  icon: string;
  description: string;
}

export const STATUS_MAP: Record<ShipmentStatus, StatusConfig> = {
  order_received: {
    label: 'Commande reçue',
    color: 'info',
    icon: 'CheckCircle',
    description: 'Votre commande a été enregistrée',
  },
  processing: {
    label: 'En préparation',
    color: 'info',
    icon: 'Package',
    description: 'Votre colis est en cours de préparation',
  },
  picked_up: {
    label: 'Pris en charge',
    color: 'info',
    icon: 'TruckIcon',
    description: 'Le transporteur a récupéré votre colis',
  },
  in_transit: {
    label: 'En transit',
    color: 'info',
    icon: 'Plane',
    description: 'Votre colis est en cours d\'acheminement',
  },
  customs: {
    label: 'En douane',
    color: 'warning',
    icon: 'Building2',
    description: 'Votre colis est en cours de dédouanement',
  },
  out_for_delivery: {
    label: 'En livraison',
    color: 'info',
    icon: 'Truck',
    description: 'Votre colis est en cours de livraison',
  },
  delivered: {
    label: 'Livré',
    color: 'success',
    icon: 'PackageCheck',
    description: 'Votre colis a été livré',
  },
  exception: {
    label: 'Problème',
    color: 'error',
    icon: 'AlertTriangle',
    description: 'Un problème est survenu avec votre colis',
  },
};

export const getStatusConfig = (status: ShipmentStatus): StatusConfig => {
  return STATUS_MAP[status];
};

export const getStatusLabel = (status: ShipmentStatus): string => {
  return STATUS_MAP[status].label;
};

export const getStatusColor = (status: ShipmentStatus): StatusConfig['color'] => {
  return STATUS_MAP[status].color;
};
