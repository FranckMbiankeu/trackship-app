'use client';

import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';

export default function PartnersSection() {
  const partners = ['USPS', 'FedEx', 'DHL', 'UPS'];

  return (
    <section className="bg-gray-50">
      <div className="container">
        <SectionTitle
          label="our partners"
          title="Over 150+ Partners Locations In The World"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              className="bg-white p-8 rounded-lg shadow-md flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)"
              }}
            >
              <div className="text-2xl font-bold text-gray-400 hover:text-[var(--primary)] transition-colors">
                {partner}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
