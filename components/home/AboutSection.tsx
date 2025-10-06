'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Shield } from 'lucide-react';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';

export default function AboutSection() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    email: '',
    phone: '',
    comment: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', subject: '', email: '', phone: '', comment: '' });
    alert('Message sent successfully!');
  };

  const features = [
    { icon: Truck, title: 'Free Estimate', desc: 'Get a free quote for your shipment', color: 'text-blue-500' },
    { icon: Package, title: 'Real-Time Tracking', desc: 'Track your parcels 24/7', color: 'text-green-500' },
    { icon: Shield, title: 'Secure & Safe', desc: 'Your data is protected', color: 'text-purple-500' }
  ];

  return (
    <section id="about" className="bg-gray-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              label="About Us"
              title="The Best Tracking Platform In The World"
              centered={false}
            />
            <motion.p
              className="text-gray-600 mb-8 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              TrackShip is the best tracking platform for all your parcels around the world.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                >
                  <Card className="text-center h-full">
                    <feature.icon size={48} className={'${feature.color} mx-auto mb-4'} />
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card hover={false} className="p-8">
              <h3 className="text-2xl font-bold text-[var(--secondary)] mb-6">Send A Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors" required />
                <input type="text" placeholder="Subject" value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors" required />
                <input type="email" placeholder="Your Email" value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors" required />
                <input type="tel" placeholder="Your Phone" value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors" required />
                <textarea placeholder="Your Comment" value={formData.comment}
                  onChange={(e) => setFormData({...formData, comment: e.target.value})} rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors resize-none" required></textarea>
                <Button type="submit" variant="primary" className="w-full">Send Message</Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
