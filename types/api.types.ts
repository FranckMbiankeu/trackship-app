/**
 * Types pour les réponses API
 */

import { Shipment } from './shipment.types';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ApiMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ApiMeta {
  timestamp: string;
  requestId?: string;
  version?: string;
}

export interface TrackingResponse extends ApiResponse<Shipment> {}

export interface TrackingMultipleResponse extends ApiResponse<Shipment[]> {}
