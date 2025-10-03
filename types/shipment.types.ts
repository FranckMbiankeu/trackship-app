/**
 * Types pour le système de tracking de colis
 */

export type ShipmentStatus =
  | 'order_received'
  | 'processing'
  | 'picked_up'
  | 'in_transit'
  | 'customs'
  | 'out_for_delivery'
  | 'delivered'
  | 'exception';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  city: string;
  state?: string;
  country: string;
  countryCode: string;
  zipCode?: string;
  coordinates?: Coordinates;
}

export interface Weight {
  value: number;
  unit: 'kg' | 'lb';
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'in';
}

export interface ShipmentEvent {
  id: string;
  timestamp: string; // ISO 8601 format
  status: ShipmentStatus;
  statusLabel: string;
  location: string;
  description: string;
  isCompleted: boolean;
}

export interface Shipment {
  trackingNumber: string;
  carrier: string;
  carrierCode: string;
  service: string;
  currentStatus: ShipmentStatus;
  estimatedDelivery: string;
  actualDelivery?: string;
  origin: Location;
  destination: Location;
  weight?: Weight;
  dimensions?: Dimensions;
  events: ShipmentEvent[];
  lastUpdate: string;
}

export interface TrackingFormData {
  trackingNumber: string;
}
