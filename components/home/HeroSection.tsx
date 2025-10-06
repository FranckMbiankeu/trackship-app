'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Shield, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      window.location.href = `/track/${trackingNumber}`;
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-[var(--secondary)] via-[var(--accent)] to-[var(--secondary)] text-white py-20 md:py-32 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--primary)] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--primary)] rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Hero Text */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Track Your Parcels{' '}
              <span className="text-[var(--primary)] inline-block">
                Anywhere, Anytime
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-4 text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Real-time tracking for{' '}
              <span className="text-[var(--primary)] font-semibold">50+ carriers</span> worldwide
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              className="flex flex-wrap justify-center gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {[
                { icon: Zap, text: 'Instant Updates' },
                { icon: Shield, text: 'Secure Tracking' },
                { icon: TrendingUp, text: '99.9% Accuracy' }
              ].map((feature, index) => (
                <motion.div
                  key={feature.text}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(252, 210, 0, 0.2)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <feature.icon size={18} className="text-[var(--primary)]" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Tracking Form */}
          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            whileHover={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter your tracking number (e.g., 1Z999AA10123456784)"
                  className="w-full pl-12 pr-6 py-4 border-2 border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-[var(--primary)] text-lg transition-all"
                  required
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                className="md:w-auto px-8 py-4 text-lg font-bold"
              >
                <Search size={20} className="inline mr-2" />
                TRACK NOW
              </Button>
            </form>

            {/* Quick Links */}
            <motion.div
              className="mt-4 text-center text-sm text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
            >
              Popular carriers:{' '}
              {['DHL', 'FedEx', 'UPS', 'USPS'].map((carrier, index) => (
                <span key={carrier}>
                  <a href="#" className="text-[var(--accent)] hover:text-[var(--primary)] font-medium transition-colors">
                    {carrier}
                  </a>
                  {index < 3 && ', '}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
