/**
 * Features Section - Présentation des fonctionnalités principales
 */

'use client';

import React from 'react';
import { Zap, Globe, Bell, Clock, Package, Shield } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const features = [
  {
    icon: Zap,
    title: 'Echtzeitverfolgung',
    description:
      'Erhalten Sie sofortige Updates über den Status Ihrer Sendung mit präzisen Standortinformationen.',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  {
    icon: Globe,
    title: 'Multi-Carrier-Support',
    description:
      'Verfolgen Sie Pakete von über 50 verschiedenen Transportdiensten weltweit an einem Ort.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    icon: Bell,
    title: 'Intelligente Benachrichtigungen',
    description:
      'Bleiben Sie informiert mit E-Mail- und Push-Benachrichtigungen bei jedem Statuswechsel.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    icon: Clock,
    title: 'Detaillierter Verlauf',
    description:
      'Komplette Timeline mit allen Ereignissen, Zeitstempeln und Standorten Ihrer Sendung.',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    icon: Package,
    title: 'Mehrfachverfolgung',
    description:
      'Verwalten und verfolgen Sie mehrere Sendungen gleichzeitig mit unserer intuitiven Dashboard.',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
  },
  {
    icon: Shield,
    title: 'Sicher & Privat',
    description:
      'Ihre Daten sind bei uns sicher. Wir respektieren Ihre Privatsphäre und schützen Ihre Informationen.',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Warum{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              TrackShip
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professionelles Paket-Tracking mit allen Features, die Sie brauchen
          </p>
        </div>

        {/* Grille de fonctionnalités */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              hover
              className="group transition-all duration-300"
            >
              <div className="flex flex-col h-full">
                <div
                  className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 flex-1">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
