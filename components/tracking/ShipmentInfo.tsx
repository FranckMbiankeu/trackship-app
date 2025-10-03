/**
 * ShipmentInfo - Card avec les informations du colis
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatusBadge } from './StatusBadge';
import { Shipment } from '@/types/shipment.types';
import {
  Package,
  Truck,
  Calendar,
  MapPin,
  Weight,
  Ruler,
  Copy,
  Check
} from 'lucide-react';
import { formatDate, formatWeight, formatDimensions } from '@/lib/utils/formatters';
import { useState } from 'react';

interface ShipmentInfoProps {
  shipment: Shipment;
}

export const ShipmentInfo: React.FC<ShipmentInfoProps> = ({ shipment }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyTracking = () => {
    navigator.clipboard.writeText(shipment.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Card Informations */}
      <Card>
        <CardHeader>
          <CardTitle>Sendungsinformationen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Numéro de suivi */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-1 block">
              Sendungsnummer
            </label>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-gray-100 px-3 py-2 rounded-lg font-mono text-sm">
                {shipment.trackingNumber}
              </code>
              <button
                onClick={handleCopyTracking}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Kopieren"
              >
                {copied ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <Copy className="h-5 w-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Transporteur */}
          <div className="flex items-start gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <Truck className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-500">Versanddienstleister</label>
              <p className="font-semibold text-gray-900">{shipment.carrier}</p>
              <p className="text-sm text-gray-600">{shipment.service}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-500">Lieferdatum (geschätzt)</label>
              <p className="font-semibold text-gray-900">
                {formatDate(shipment.estimatedDelivery)}
              </p>
              {shipment.actualDelivery && (
                <p className="text-sm text-green-600 mt-1">
                  Geliefert am {formatDate(shipment.actualDelivery)}
                </p>
              )}
            </div>
          </div>

          {/* Origine → Destination */}
          <div className="flex items-start gap-3">
            <div className="bg-teal-100 p-2 rounded-lg">
              <MapPin className="h-5 w-5 text-teal-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-500">Route</label>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-right flex-1">
                  <p className="font-semibold text-gray-900">{shipment.origin.city}</p>
                  <p className="text-sm text-gray-600">{shipment.origin.country}</p>
                </div>
                <div className="text-gray-400">→</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{shipment.destination.city}</p>
                  <p className="text-sm text-gray-600">{shipment.destination.country}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Poids et dimensions */}
          {(shipment.weight || shipment.dimensions) && (
            <div className="pt-4 border-t border-gray-200 space-y-3">
              {shipment.weight && (
                <div className="flex items-center gap-3">
                  <Weight className="h-5 w-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-500">Gewicht</label>
                    <p className="font-semibold text-gray-900">
                      {formatWeight(shipment.weight.value, shipment.weight.unit)}
                    </p>
                  </div>
                </div>
              )}

              {shipment.dimensions && (
                <div className="flex items-center gap-3">
                  <Ruler className="h-5 w-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-500">Abmessungen</label>
                    <p className="font-semibold text-gray-900">
                      {formatDimensions(
                        shipment.dimensions.length,
                        shipment.dimensions.width,
                        shipment.dimensions.height,
                        shipment.dimensions.unit
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Card Statut actuel */}
      <Card className="bg-gradient-to-br from-indigo-50 to-violet-50 border-indigo-200">
        <CardHeader>
          <CardTitle>Aktueller Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <StatusBadge status={shipment.currentStatus} size="lg" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Letzte Aktualisierung</label>
            <p className="text-sm text-gray-700">
              {formatDate(shipment.lastUpdate)}
            </p>
          </div>
          {shipment.events[0] && (
            <>
              <div>
                <label className="text-sm font-medium text-gray-500">Aktueller Standort</label>
                <p className="font-semibold text-gray-900">{shipment.events[0].location}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Nachricht</label>
                <p className="text-sm text-gray-700">{shipment.events[0].description}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
