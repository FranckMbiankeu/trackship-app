/**
 * Stats Section - Statistiques clés
 */

'use client';

import React from 'react';
import { Package, Globe, TruckIcon, Target } from 'lucide-react';
import { STATS } from '@/config/constants';

const stats = [
  {
    icon: Package,
    value: STATS.dailyTracking,
    label: 'Pakete täglich verfolgt',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
  },
  {
    icon: Globe,
    value: STATS.countries,
    label: 'Länder abgedeckt',
    color: 'text-violet-600',
    bgColor: 'bg-violet-100',
  },
  {
    icon: TruckIcon,
    value: STATS.carriers,
    label: 'Versanddienstleister',
    color: 'text-teal-600',
    bgColor: 'bg-teal-100',
  },
  {
    icon: Target,
    value: STATS.accuracy,
    label: 'Genauigkeit',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
];

export const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 to-violet-600 relative overflow-hidden">
      {/* Patterns de fond */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Zahlen, die für sich sprechen
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Tausende von Nutzern vertrauen täglich auf unseren Service
          </p>
        </div>

        {/* Grille de statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <div className={`${stat.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-indigo-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
