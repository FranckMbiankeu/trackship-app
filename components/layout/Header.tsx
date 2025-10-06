'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-[var(--secondary)] text-white py-2">
        <div className="container">
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-6">
              <a href="tel:+447400497074" className="hover:text-[var(--primary)] transition-colors">
                <i className="mr-2">📞</i> +44 (740) 0497-074
              </a>
              <a href="mailto:support@trackship.com" className="hover:text-[var(--primary)] transition-colors">
                <i className="mr-2">✉️</i> support@trackship.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4">
        <div className="container">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-[var(--secondary)]">
              <span className="text-[var(--primary)]">Track</span>Ship
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#home" className="text-gray-700 hover:text-[var(--primary)] transition-colors font-medium">
                Home
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-[var(--primary)] transition-colors font-medium">
                About
              </Link>
              <Link href="#services" className="text-gray-700 hover:text-[var(--primary)] transition-colors font-medium">
                Services
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-[var(--primary)] transition-colors font-medium">
                Contact
              </Link>
            </nav>

            {/* Track Button */}
            <button className="hidden md:block bg-[var(--primary)] text-[var(--secondary)] px-6 py-2 rounded font-semibold hover:bg-[var(--primary-dark)] transition-colors">
              TRACK PARCEL
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <Link href="#home" className="text-gray-700 hover:text-[var(--primary)] transition-colors">
                Home
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-[var(--primary)] transition-colors">
                About
              </Link>
              <Link href="#services" className="text-gray-700 hover:text-[var(--primary)] transition-colors">
                Services
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-[var(--primary)] transition-colors">
                Contact
              </Link>
              <button className="bg-[var(--primary)] text-[var(--secondary)] px-6 py-2 rounded font-semibold">
                TRACK PARCEL
              </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
