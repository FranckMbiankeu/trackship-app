/**
 * Page de tracking dynamique - /track/[id]
 */

import React from 'react';
import { notFound } from 'next/navigation';
import { TrackingResults } from '@/components/tracking/TrackingResults';
import { trackShipment } from '@/lib/api/trackingAPI';
import { Metadata } from 'next';

interface TrackingPageProps {
  params: {
    id: string;
    locale: string;
  };
}

export async function generateMetadata({ params }: TrackingPageProps): Promise<Metadata> {
  return {
    title: `Sendung ${params.id} verfolgen - TrackShip`,
    description: `Verfolgen Sie Ihre Sendung mit der Nummer ${params.id} in Echtzeit`,
  };
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const { id, locale } = params;

  // Décode le tracking number
  const trackingNumber = decodeURIComponent(id);

  // Récupère les données du colis
  const response = await trackShipment(trackingNumber);

  // Si erreur ou pas de données, affiche 404
  if (!response.success || !response.data) {
    notFound();
  }

  return <TrackingResults shipment={response.data} locale={locale} />;
}
