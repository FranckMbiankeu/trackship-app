/**
 * Composant Skeleton pour les loading states
 */

import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string;
  height?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ width, height, variant = 'rectangular', className = '', ...props }, ref) => {
    const baseStyles = 'animate-pulse bg-gray-200';

    const variants = {
      text: 'rounded h-4',
      circular: 'rounded-full',
      rectangular: 'rounded',
    };

    const style: React.CSSProperties = {
      width: width || '100%',
      height: height || (variant === 'text' ? '1rem' : '100%'),
    };

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        style={style}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

// Skeleton prédéfinis pour différents cas d'usage

export const SkeletonText: React.FC<{ lines?: number }> = ({ lines = 3 }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} height="0.75rem" width={i === lines - 1 ? '70%' : '100%'} />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <Skeleton height="1.5rem" width="60%" className="mb-4" />
      <SkeletonText lines={3} />
    </div>
  );
};
