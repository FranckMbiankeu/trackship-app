/**
 * Composant Card réutilisable - Design Premium
 */

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
  variant?: 'default' | 'elevated' | 'outlined' | 'ghost';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({
    children,
    padding = 'lg',
    hover = false,
    variant = 'default',
    className = '',
    ...props
  }, ref) => {
    // Base styles avec plus de raffinement
    const baseStyles = 'rounded-2xl transition-all duration-300';

    // Variants professionnels
    const variants = {
      default: 'bg-white border border-slate-200/60 shadow-soft hover:shadow-medium',
      elevated: 'bg-white shadow-medium hover:shadow-strong',
      outlined: 'bg-transparent border-2 border-slate-200 hover:border-indigo-300 hover:bg-white/50',
      ghost: 'bg-slate-50/50 hover:bg-white hover:shadow-soft',
    };

    // Padding généreux
    const paddings = {
      none: '',
      sm: 'p-6',     // 24px - minimum professionnel
      md: 'p-8',     // 32px - standard
      lg: 'p-10',    // 40px - confortable
      xl: 'p-12',    // 48px - premium
    };

    // Hover effects premium
    const hoverStyles = hover
      ? 'hover:-translate-y-1 hover:scale-[1.01] cursor-pointer'
      : '';

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`mb-8 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <h3 className={`text-2xl font-bold text-slate-900 tracking-tight ${className}`} {...props}>
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <p className={`text-base text-slate-600 leading-relaxed mt-2 ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`space-y-6 ${className}`} {...props}>
      {children}
    </div>
  );
};
