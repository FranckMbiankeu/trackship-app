'use client';

import { motion } from 'framer-motion';
import { Package, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const links = {
    support: ["FAQ's", 'Services', 'Contact', 'Privacy Policy', 'Terms & Conditions'],
    services: ['Residential Moving', 'Corporate Relocation', 'International Move', 'Auto Transport', 'Packing & Unpacking']
  };

  return (
    <footer className="bg-[var(--secondary)] text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Package className="text-[var(--primary)]" size={32} />
              <h3 className="text-2xl font-bold">
                <span className="text-[var(--primary)]">Track</span>Ship
              </h3>
            </div>
            <p className="text-gray-300">
              TrackShip is the best tracking platform for all your parcels around the world.
            </p>
          </motion.div>

          {/* Support Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {links.support.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {links.services.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+44 (740) 0497-074</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>support@trackship.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>08:00 AM - 21:00 PM</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          className="border-t border-gray-600 mt-8 pt-6 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p>&copy; 2025 TrackShip. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
