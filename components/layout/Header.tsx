'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Package } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-white shadow-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top Bar */}
      <div className="bg-[var(--secondary)] text-white py-2">
        <div className="container">
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-6">
              <motion.a
                href="tel:+447400497074"
                className="flex items-center gap-2 hover:text-[var(--primary)] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Phone size={14} />
                <span className="hidden sm:inline">+44 (740) 0497-074</span>
              </motion.a>
              <motion.a
                href="mailto:support@trackship.com"
                className="flex items-center gap-2 hover:text-[var(--primary)] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Mail size={14} />
                <span className="hidden sm:inline">support@trackship.com</span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4">
        <div className="container">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-[var(--secondary)] flex items-center gap-2">
              <Package className="text-[var(--primary)]" size={32} />
              <span>
                <span className="text-[var(--primary)]">Track</span>Ship
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <motion.div key={item} whileHover={{ y: -2 }}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-700 hover:text-[var(--primary)] transition-colors font-medium relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--primary)] transition-all group-hover:w-full"></span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Track Button */}
            <motion.button
              className="hidden md:flex items-center gap-2 bg-[var(--primary)] text-[var(--secondary)] px-6 py-2 rounded-lg font-semibold hover:bg-[var(--primary-dark)] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Package size={18} />
              TRACK PARCEL
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                className="md:hidden mt-4 pb-4 flex flex-col gap-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {['Home', 'About', 'Services', 'Contact'].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-700 hover:text-[var(--primary)] transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                <motion.button
                  className="bg-[var(--primary)] text-[var(--secondary)] px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Package size={18} />
                  TRACK PARCEL
                </motion.button>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
