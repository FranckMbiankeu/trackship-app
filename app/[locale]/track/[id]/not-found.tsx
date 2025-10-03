/**
 * Page 404 pour tracking non trouvé
 */

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function TrackingNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icône */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full">
            <AlertTriangle className="h-12 w-12 text-red-600" />
          </div>
        </div>

        {/* Titre */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Sendung nicht gefunden
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-8">
          Die Sendungsnummer konnte nicht gefunden werden. Bitte überprüfen Sie die Nummer und versuchen Sie es erneut.
        </p>

        {/* Raisons possibles */}
        <div className="bg-white rounded-xl p-6 mb-8 text-left border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Mögliche Gründe:</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>Die Sendungsnummer ist ungültig oder enthält Tippfehler</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>Die Sendung wurde noch nicht vom Versanddienstleister erfasst</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>Die Sendungsinformationen sind noch nicht verfügbar (bis zu 24h Verzögerung möglich)</span>
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/de">
            <Button variant="primary" size="lg">
              <Search className="h-5 w-5 mr-2" />
              Neue Suche
            </Button>
          </Link>
          <Link href="/de">
            <Button variant="outline" size="lg">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Zur Startseite
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
