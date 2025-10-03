/**
 * Page de tracking dynamique - /track/[id]
 */

import React from 'react';
import { notFound } from 'next/navigation';
import { TrackingResults } from '@/components/tracking/TrackingResults';
import { trackShipment } from '@/lib/api/trackingAPI';
import { Metadata } from 'next';

interface TrackingPageProps {
  params: Promise<{
    id: string;
    locale: string;
  }>;
}

export async function generateMetadata({ params }: TrackingPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Sendung ${id} verfolgen - TrackShip`,
    description: `Verfolgen Sie Ihre Sendung mit der Nummer ${id} in Echtzeit`,
  };
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const { id, locale } = await params;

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
