/**
 * Composant Footer
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { Package, Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import { APP_CONFIG } from '@/config/constants';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    about: [
      { label: 'Über uns', href: '/about' },
      { label: 'Karriere', href: '/careers' },
      { label: 'Presse', href: '/press' },
      { label: 'Blog', href: '/blog' },
    ],
    services: [
      { label: 'Sendungsverfolgung', href: '/track' },
      { label: 'Versandrechner', href: '/calculator' },
      { label: 'API', href: '/api' },
      { label: 'Integration', href: '/integration' },
    ],
    support: [
      { label: 'Hilfe-Center', href: '/help' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Kontakt', href: '/contact' },
      { label: 'Status', href: '/status' },
    ],
    legal: [
      { label: 'Datenschutz', href: '/privacy' },
      { label: 'AGB', href: '/terms' },
      { label: 'Impressum', href: '/imprint' },
      { label: 'Cookies', href: '/cookies' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: `https://facebook.com/${APP_CONFIG.social.facebook}`, label: 'Facebook' },
    { icon: Twitter, href: `https://twitter.com/${APP_CONFIG.social.twitter}`, label: 'Twitter' },
    { icon: Instagram, href: `https://instagram.com/${APP_CONFIG.social.instagram}`, label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Grid principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Colonne Logo + Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                {APP_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Verfolgen Sie Ihre Pakete in Echtzeit, überall auf der Welt.
            </p>
            {/* Réseaux sociaux */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-2 rounded-lg hover:bg-indigo-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Über uns */}
          <div>
            <h3 className="text-white font-semibold mb-4">Über uns</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechtliches */}
          <div>
            <h3 className="text-white font-semibold mb-4">Rechtliches</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-white font-semibold mb-2 flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              Newsletter abonnieren
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Erhalten Sie Updates zu Ihren Sendungen und neue Features.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="ihre@email.de"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
              >
                Abonnieren
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {currentYear} {APP_CONFIG.name}. Alle Rechte vorbehalten.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0">
            Mit ❤️ entwickelt für besseres Paket-Tracking
          </p>
        </div>
      </div>
    </footer>
  );
};
