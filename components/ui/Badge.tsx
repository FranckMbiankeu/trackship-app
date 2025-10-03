/**
 * Composant Badge réutilisable
 */

import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'info' | 'warning' | 'error' | 'default';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', size = 'md', className = '', children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center font-semibold rounded-full transition-colors';

    const variants = {
      success: 'bg-green-100 text-green-800 border border-green-200',
      info: 'bg-blue-100 text-blue-800 border border-blue-200',
      warning: 'bg-amber-100 text-amber-800 border border-amber-200',
      error: 'bg-red-100 text-red-800 border border-red-200',
      default: 'bg-gray-100 text-gray-800 border border-gray-200',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    };

    return (
      <span
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
