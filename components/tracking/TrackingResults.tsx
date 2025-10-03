/**
 * TrackingResults - Composant principal affichant les résultats du tracking
 */

'use client';

import React from 'react';
import { Shipment } from '@/types/shipment.types';
import { ShipmentInfo } from './ShipmentInfo';
import { ShipmentTimeline } from './ShipmentTimeline';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface TrackingResultsProps {
  shipment: Shipment;
  locale: string;
}

export const TrackingResults: React.FC<TrackingResultsProps> = ({ shipment, locale }) => {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Bouton retour */}
        <Link href={`/${locale}`}>
          <Button variant="ghost" className="mb-10">
            <ArrowLeft className="h-5 w-5 mr-3" />
            Zurück zur Startseite
          </Button>
        </Link>

        {/* Titre */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Sendungsverfolgung
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Verfolgen Sie Ihr Paket in Echtzeit
          </p>
        </div>

        {/* Layout en 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Colonne gauche - Informations (1/3) */}
          <div className="lg:col-span-1">
            <ShipmentInfo shipment={shipment} />
          </div>

          {/* Colonne droite - Timeline (2/3) */}
          <div className="lg:col-span-2">
            <ShipmentTimeline events={shipment.events} />
          </div>
        </div>
      </div>
    </div>
  );
};
