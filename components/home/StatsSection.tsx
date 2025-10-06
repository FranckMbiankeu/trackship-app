'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function StatsSection() {
  const stats = [
    { percentage: 100, label: 'Project Completed' },
    { percentage: 92, label: 'Packages Delivered' },
    { percentage: 89, label: 'Commercial Goods' },
    { percentage: 95, label: 'Delivered On Time' }
  ];

  return (
    <section className="bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)] text-white py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-[var(--primary)] mb-4 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-[var(--primary)] origin-bottom"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: stat.percentage / 100 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1.5, ease: "easeOut" }}
                  style={{ opacity: 0.2 }}
                />
                <span className="text-4xl font-bold relative z-10">
                  <AnimatedCounter end={stat.percentage} suffix="%" />
                </span>
              </div>
              <h3 className="text-xl font-semibold">{stat.label}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
