/**
 * CTA Section - Call to Action final
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CTASection: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-16 md:p-20 text-center relative overflow-hidden shadow-strong">
          {/* Éléments décoratifs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Bereit, Ihre Pakete zu verfolgen?
            </h2>
            <p className="text-xl sm:text-2xl text-indigo-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Beginnen Sie jetzt kostenlos und erhalten Sie Echtzeit-Updates für alle Ihre Sendungen
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/track">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-white text-indigo-600 hover:bg-gray-100 shadow-strong hover:scale-105 px-10 py-6 text-lg"
                >
                  <Search className="h-6 w-6 mr-3" />
                  Jetzt verfolgen
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg"
                >
                  Mehr erfahren
                  <ArrowRight className="h-6 w-6 ml-3" />
                </Button>
              </Link>
            </div>

            {/* Infos supplémentaires */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-indigo-100">
              <div className="flex items-center">
                <svg className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-lg">Keine Kreditkarte erforderlich</span>
              </div>
              <div className="flex items-center">
                <svg className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-lg">Sofortige Einrichtung</span>
              </div>
              <div className="flex items-center">
                <svg className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-lg">Jederzeit kündbar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
