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
    <div className="space-y-8">
      {/* Card Informations */}
      <Card>
        <CardContent className="space-y-8">
          {/* Numéro de suivi */}
          <div>
            <label className="text-sm font-semibold text-gray-500 mb-3 block uppercase tracking-wide">
              Sendungsnummer
            </label>
            <div className="flex items-center gap-3">
              <code className="flex-1 bg-gray-100 px-5 py-4 rounded-xl font-mono text-base">
                {shipment.trackingNumber}
              </code>
              <button
                onClick={handleCopyTracking}
                className="p-3 hover:bg-gray-100 rounded-xl transition-all hover:scale-110"
                title="Kopieren"
              >
                {copied ? (
                  <Check className="h-6 w-6 text-green-600" />
                ) : (
                  <Copy className="h-6 w-6 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Transporteur */}
          <div className="flex items-start gap-5">
            <div className="bg-indigo-100 p-4 rounded-xl">
              <Truck className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Versanddienstleister</label>
              <p className="font-bold text-gray-900 text-lg mb-1">{shipment.carrier}</p>
              <p className="text-base text-gray-600">{shipment.service}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-start gap-5">
            <div className="bg-blue-100 p-4 rounded-xl">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Lieferdatum (geschätzt)</label>
              <p className="font-bold text-gray-900 text-lg">
                {formatDate(shipment.estimatedDelivery)}
              </p>
              {shipment.actualDelivery && (
                <p className="text-base text-green-600 mt-2">
                  Geliefert am {formatDate(shipment.actualDelivery)}
                </p>
              )}
            </div>
          </div>

          {/* Origine → Destination */}
          <div className="flex items-start gap-5">
            <div className="bg-teal-100 p-4 rounded-xl">
              <MapPin className="h-6 w-6 text-teal-600" />
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 block">Route</label>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-right flex-1">
                  <p className="font-bold text-gray-900 text-lg mb-1">{shipment.origin.city}</p>
                  <p className="text-base text-gray-600">{shipment.origin.country}</p>
                </div>
                <div className="text-gray-400 text-2xl">→</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-lg mb-1">{shipment.destination.city}</p>
                  <p className="text-base text-gray-600">{shipment.destination.country}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Poids et dimensions */}
          {(shipment.weight || shipment.dimensions) && (
            <div className="pt-6 border-t border-gray-200 space-y-6">
              {shipment.weight && (
                <div className="flex items-center gap-5">
                  <Weight className="h-6 w-6 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Gewicht</label>
                    <p className="font-bold text-gray-900 text-lg">
                      {formatWeight(shipment.weight.value, shipment.weight.unit)}
                    </p>
                  </div>
                </div>
              )}

              {shipment.dimensions && (
                <div className="flex items-center gap-5">
                  <Ruler className="h-6 w-6 text-gray-400" />
                  <div className="flex-1">
                    <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Abmessungen</label>
                    <p className="font-bold text-gray-900 text-lg">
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
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4 block">Aktueller Status</label>
            <StatusBadge status={shipment.currentStatus} size="lg" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Letzte Aktualisierung</label>
            <p className="text-base text-gray-700 font-medium">
              {formatDate(shipment.lastUpdate)}
            </p>
          </div>
          {shipment.events[0] && (
            <>
              <div>
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Aktueller Standort</label>
                <p className="font-bold text-gray-900 text-lg">{shipment.events[0].location}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Nachricht</label>
                <p className="text-base text-gray-700 leading-relaxed">{shipment.events[0].description}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
