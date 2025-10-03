/**
 * Carriers Section - Affichage des transporteurs supportés
 */

'use client';

import React from 'react';
import { CARRIERS } from '@/config/carriers';
import { Package2 } from 'lucide-react';

export const CarriersSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Unterstützte Versanddienstleister
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Verfolgen Sie Pakete von über 50 globalen und regionalen Transportdiensten
          </p>
        </div>

        {/* Grille de logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {CARRIERS.map((carrier) => (
            <div
              key={carrier.code}
              className="bg-white rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 group cursor-pointer border border-gray-200"
            >
              <div className="text-center">
                {/* Icône de placeholder - À remplacer par les vrais logos */}
                <div className="flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Package2 className="h-8 w-8 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">
                  {carrier.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Badge "Et plus encore" */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center bg-white px-6 py-3 rounded-full shadow-sm border border-gray-200">
            <span className="text-gray-600 font-medium">
              + viele weitere Versanddienstleister weltweit
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
