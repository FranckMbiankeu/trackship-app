/**
 * Générateur de données de simulation pour le tracking
 */

import { Shipment, ShipmentEvent, ShipmentStatus } from '@/types/shipment.types';

/**
 * Génère des événements de tracking aléatoires mais cohérents
 */
const generateEvents = (
  trackingNumber: string,
  currentStatus: ShipmentStatus
): ShipmentEvent[] => {
  const now = new Date();
  const events: ShipmentEvent[] = [];

  // Définit l'ordre chronologique des statuts
  const statusFlow: ShipmentStatus[] = [
    'order_received',
    'processing',
    'picked_up',
    'in_transit',
    'customs',
    'out_for_delivery',
    'delivered',
  ];

  const currentIndex = statusFlow.indexOf(currentStatus);

  // Génère les événements passés
  statusFlow.slice(0, currentIndex + 1).forEach((status, index) => {
    const daysAgo = (currentIndex - index) * 1.5;
    const eventDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);

    let location = '';
    let description = '';

    switch (status) {
      case 'order_received':
        location = 'Paris, France';
        description = 'Votre commande a été enregistrée et sera traitée prochainement';
        break;
      case 'processing':
        location = 'Centre de tri, Paris, France';
        description = 'Votre colis est en cours de préparation';
        break;
      case 'picked_up':
        location = 'Centre de tri, Paris, France';
        description = 'Le colis a été pris en charge par le transporteur';
        break;
      case 'in_transit':
        location = 'Centre de tri, Orléans, France';
        description = 'Le colis est en cours d\'acheminement vers la destination';
        break;
      case 'customs':
        location = 'Bureau de douane, Lyon, France';
        description = 'Le colis est en cours de dédouanement';
        break;
      case 'out_for_delivery':
        location = 'Centre de distribution, Lyon, France';
        description = 'Le colis est en cours de livraison, il arrivera aujourd\'hui';
        break;
      case 'delivered':
        location = 'Lyon, France';
        description = 'Le colis a été livré avec succès';
        break;
    }

    events.push({
      id: `evt-${trackingNumber}-${index}`,
      timestamp: eventDate.toISOString(),
      status,
      statusLabel: getStatusLabel(status),
      location,
      description,
      isCompleted: true,
    });
  });

  // Ajoute les événements futurs si le colis n'est pas livré
  if (currentStatus !== 'delivered') {
    statusFlow.slice(currentIndex + 1).forEach((status, index) => {
      events.push({
        id: `evt-${trackingNumber}-future-${index}`,
        timestamp: '',
        status,
        statusLabel: getStatusLabel(status),
        location: '',
        description: '',
        isCompleted: false,
      });
    });
  }

  return events.reverse(); // Du plus récent au plus ancien
};

/**
 * Obtient le label d'un statut
 */
const getStatusLabel = (status: ShipmentStatus): string => {
  const labels: Record<ShipmentStatus, string> = {
    order_received: 'Commande reçue',
    processing: 'En préparation',
    picked_up: 'Pris en charge',
    in_transit: 'En transit',
    customs: 'En douane',
    out_for_delivery: 'En livraison',
    delivered: 'Livré',
    exception: 'Problème',
  };
  return labels[status];
};

/**
 * Génère un colis de simulation
 */
export const generateMockShipment = (trackingNumber: string): Shipment => {
  const now = new Date();
  const estimatedDelivery = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000); // Dans 2 jours

  // Statut aléatoire (mais cohérent pour la démo)
  const possibleStatuses: ShipmentStatus[] = ['in_transit', 'out_for_delivery', 'delivered'];
  const randomStatus = possibleStatuses[Math.floor(Math.random() * possibleStatuses.length)];

  return {
    trackingNumber,
    carrier: 'UPS',
    carrierCode: 'ups',
    service: 'UPS Express',
    currentStatus: randomStatus,
    estimatedDelivery: estimatedDelivery.toISOString(),
    actualDelivery: randomStatus === 'delivered' ? now.toISOString() : undefined,
    origin: {
      city: 'Paris',
      country: 'France',
      countryCode: 'FR',
      zipCode: '75001',
    },
    destination: {
      city: 'Lyon',
      country: 'France',
      countryCode: 'FR',
      zipCode: '69001',
    },
    weight: {
      value: 2.5,
      unit: 'kg',
    },
    dimensions: {
      length: 30,
      width: 20,
      height: 15,
      unit: 'cm',
    },
    events: generateEvents(trackingNumber, randomStatus),
    lastUpdate: now.toISOString(),
  };
};

/**
 * Simule un délai réseau
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
