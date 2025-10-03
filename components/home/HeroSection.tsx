/**
 * Hero Section - Section d'accueil principale avec formulaire de recherche
 */

'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Search, Package2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { validateTrackingNumber } from '@/lib/utils/validators';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const locale = params?.locale as string || 'de';
  const [trackingNumber, setTrackingNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateTrackingNumber(trackingNumber);
    if (!validation.isValid) {
      setError(validation.error || 'Ungültige Sendungsnummer');
      return;
    }

    setError('');
    router.push(`/${locale}/track/${encodeURIComponent(trackingNumber.trim())}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-50 pt-20">
      {/* Éléments décoratifs de fond */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Colonne gauche - Contenu */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Verfolgen Sie Ihre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Pakete
              </span>{' '}
              in Echtzeit
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Intelligentes Multi-Carrier-Tracking mit sofortigen Updates aus über 200 Ländern.
            </p>

            {/* Formulaire de recherche */}
            <form onSubmit={handleSubmit} className="max-w-2xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => {
                      setTrackingNumber(e.target.value);
                      setError('');
                    }}
                    placeholder="Geben Sie Ihre Sendungsnummer ein (z.B. 1Z999AA10123456784)"
                    className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      error
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="sm:w-auto w-full whitespace-nowrap"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Verfolgen
                </Button>
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600 text-left">{error}</p>
              )}
            </form>

            {/* Badges de fonctionnalités */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
              <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Live Updates</span>
              </div>
              <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
                <Package2 className="h-4 w-4 text-indigo-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">50+ Carriers</span>
              </div>
              <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="text-sm font-medium text-gray-700">🌍 200+ Länder</span>
              </div>
            </div>
          </div>

          {/* Colonne droite - Illustration */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              {/* Placeholder pour illustration */}
              <div className="w-96 h-96 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-3xl flex items-center justify-center shadow-2xl">
                <Package2 className="h-32 w-32 text-indigo-600 opacity-50" />
              </div>
              {/* Cartes flottantes animées */}
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg animate-float">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-green-500 rounded-full" />
                  <span className="text-sm font-medium">Zugestellt</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg animate-float animation-delay-2000">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">In Transit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations CSS personnalisées */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
