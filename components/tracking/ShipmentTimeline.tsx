/**
 * ShipmentTimeline - Timeline verticale des événements du colis
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ShipmentEvent } from '@/types/shipment.types';
import { getStatusConfig } from '@/lib/utils/statusMapper';
import { formatDateTime } from '@/lib/utils/formatters';
import { MapPin, Clock } from 'lucide-react';
import * as Icons from 'lucide-react';

interface ShipmentTimelineProps {
  events: ShipmentEvent[];
}

export const ShipmentTimeline: React.FC<ShipmentTimelineProps> = ({ events }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Clock className="h-6 w-6" />
          Sendungsverlauf
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200" />

          {/* Liste des événements */}
          <div className="space-y-8">
            {events.map((event, index) => {
              const config = getStatusConfig(event.status);
              const IconComponent = Icons[config.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
              const isFirst = index === 0;
              const isCompleted = event.isCompleted;

              return (
                <div
                  key={event.id}
                  className={`relative pl-24 animate-fade-in-up opacity-0`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  {/* Point de contrôle */}
                  <div
                    className={`absolute left-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                      isFirst && isCompleted
                        ? `bg-${config.color === 'success' ? 'green' : config.color === 'info' ? 'blue' : config.color === 'warning' ? 'amber' : 'red'}-500 shadow-strong scale-110`
                        : isCompleted
                        ? `bg-${config.color === 'success' ? 'green' : config.color === 'info' ? 'blue' : config.color === 'warning' ? 'amber' : 'red'}-100 border-2 border-${config.color === 'success' ? 'green' : config.color === 'info' ? 'blue' : config.color === 'warning' ? 'amber' : 'red'}-500`
                        : 'bg-white border-2 border-gray-300'
                    }`}
                  >
                    {IconComponent && (
                      <IconComponent
                        className={`h-7 w-7 ${
                          isFirst && isCompleted
                            ? 'text-white'
                            : isCompleted
                            ? `text-${config.color === 'success' ? 'green' : config.color === 'info' ? 'blue' : config.color === 'warning' ? 'amber' : 'red'}-600`
                            : 'text-gray-400'
                        }`}
                      />
                    )}
                  </div>

                  {/* Contenu de l'événement */}
                  <div
                    className={`bg-white rounded-2xl p-6 hover:shadow-medium transition-all cursor-pointer ${
                      isFirst ? 'border-2 border-indigo-200 bg-indigo-50' : 'border border-gray-200'
                    } ${!isCompleted ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className={`font-bold text-lg ${isCompleted ? 'text-gray-900' : 'text-gray-500'}`}>
                        {event.statusLabel}
                      </h4>
                      {event.timestamp && (
                        <span className="text-base text-gray-500">
                          {formatDateTime(event.timestamp)}
                        </span>
                      )}
                    </div>

                    {event.description && (
                      <p className={`text-base mb-3 leading-relaxed ${isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
                        {event.description}
                      </p>
                    )}

                    {event.location && (
                      <div className="flex items-center gap-2 text-base text-gray-500">
                        <MapPin className="h-5 w-5" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out;
        }
      `}</style>
    </Card>
  );
};
