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
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* En-tête */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Warum{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              TrackShip
            </span>
            ?
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Professionelles Paket-Tracking mit allen Features, die Sie brauchen
          </p>
        </div>

        {/* Grille de fonctionnalités */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <Card
              key={index}
              hover
              className="group transition-all duration-300"
              padding="xl"
            >
              <div className="flex flex-col h-full">
                <div
                  className={`${feature.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-base text-gray-600 flex-1 leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
