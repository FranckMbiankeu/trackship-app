/**
 * Constantes globales de l'application
 */

export const APP_CONFIG = {
  name: 'TrackShip',
  description: 'Suivez vos colis en temps réel, partout dans le monde',
  url: 'https://trackship.com',
  social: {
    twitter: '@trackship',
    facebook: 'trackship',
    instagram: 'trackship',
  },
} as const;

export const TRACKING_CONFIG = {
  minLength: 8,
  maxLength: 40,
  cacheTime: 5 * 60 * 1000, // 5 minutes en ms
  maxRecentSearches: 5,
} as const;

export const ANIMATION_CONFIG = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    default: [0.4, 0, 0.2, 1],
    spring: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
} as const;

export const STATS = {
  dailyTracking: '500K+',
  countries: '200+',
  carriers: '50+',
  accuracy: '99.9%',
} as const;

export const NAV_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'Suivre', href: '/track' },
  { label: 'Services', href: '/services' },
  { label: 'Tarifs', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
] as const;
