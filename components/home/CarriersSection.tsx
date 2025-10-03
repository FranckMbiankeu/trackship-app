/**
 * Carriers Section - Affichage des transporteurs supportés
 */

'use client';

import React from 'react';
import { CARRIERS } from '@/config/carriers';
import { Package2 } from 'lucide-react';

export const CarriersSection: React.FC = () => {
  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* En-tête */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Unterstützte Versanddienstleister
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Verfolgen Sie Pakete von über 50 globalen und regionalen Transportdiensten
          </p>
        </div>

        {/* Grille de logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {CARRIERS.map((carrier) => (
            <div
              key={carrier.code}
              className="bg-white rounded-2xl p-8 flex items-center justify-center hover:shadow-medium transition-all duration-300 group cursor-pointer border border-gray-200"
            >
              <div className="text-center">
                {/* Icône de placeholder - À remplacer par les vrais logos */}
                <div className="flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Package2 className="h-10 w-10 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <span className="text-base font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors">
                  {carrier.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Badge "Et plus encore" */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center bg-white px-8 py-4 rounded-full shadow-soft border border-gray-200 hover:shadow-medium transition-shadow">
            <span className="text-gray-600 font-medium text-lg">
              + viele weitere Versanddienstleister weltweit
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
