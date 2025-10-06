'use client';

import { motion } from 'framer-motion';
import { Globe, Box, ShoppingCart, Ship, Gift, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';

export default function ServicesSection() {
  const services = [
    { icon: Globe, title: 'World Moving', description: 'Worldwide delivery within 5 business days', color: 'text-blue-500' },
    { icon: Box, title: 'Storage Units', description: 'Storage for small and large items', color: 'text-green-500' },
    { icon: ShoppingCart, title: 'Moving Kits', description: 'Professional packing materials', color: 'text-purple-500' },
    { icon: Ship, title: 'Long Distance Moving', description: 'International and interstate shipping', color: 'text-cyan-500' },
    { icon: Gift, title: 'Box Delivery', description: 'Custom packaging according to size', color: 'text-pink-500' },
    { icon: Clock, title: 'Loading / Unloading', description: 'Door-to-door delivery service', color: 'text-orange-500' }
  ];

  return (
    <section id="services" className="bg-white">
      <div className="container">
        <SectionTitle label="Our Services" title="Services We Provide" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="text-center group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <service.icon size={56} className={'${service.color} mx-auto mb-4'} />
                </motion.div>
                <h3 className="text-xl font-bold text-[var(--secondary)] mb-3 group-hover:text-[var(--primary)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
