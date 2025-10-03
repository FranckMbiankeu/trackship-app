/**
 * StatusBadge - Badge de statut avec couleurs selon le type
 */

'use client';

import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { ShipmentStatus } from '@/types/shipment.types';
import { getStatusConfig } from '@/lib/utils/statusMapper';
import * as Icons from 'lucide-react';

interface StatusBadgeProps {
  status: ShipmentStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
}) => {
  const config = getStatusConfig(status);

  // Récupère l'icône dynamiquement
  const IconComponent = Icons[config.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

  return (
    <Badge variant={config.color} size={size} className="inline-flex items-center gap-1.5">
      {showIcon && IconComponent && (
        <IconComponent className={size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      )}
      <span>{config.label}</span>
    </Badge>
  );
};
