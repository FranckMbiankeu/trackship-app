'use client';

import { useState } from 'react';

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
    // Reset form
    setFormData({ name: '', subject: '', email: '', phone: '', comment: '' });
    alert('Message sent successfully!');
  };

  return (
    <section id="about" className="bg-gray-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - About Content */}
          <div>
            <span className="text-[var(--primary)] uppercase text-sm font-semibold tracking-wide">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mt-2 mb-6">
              The Best Moving Company In The Country
            </h2>
            <p className="text-gray-600 mb-8">
              Easy Shipment is the best shipping company for all items moving around the world.
              We provide professional and reliable services for residential and commercial needs.
            </p>

            {/* Feature Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="font-bold text-lg mb-2">Free Estimate</h3>
                <p className="text-gray-600 text-sm">Get a free quote for your shipment</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">📦</div>
                <h3 className="font-bold text-lg mb-2">Packaging & Unpacking</h3>
                <p className="text-gray-600 text-sm">Professional packing services</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="font-bold text-lg mb-2">Moving Protection</h3>
                <p className="text-gray-600 text-sm">Insurance for your items</p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--secondary)] mb-6">Send A Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)]"
                required
              />
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)]"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)]"
                required
              />
              <input
                type="tel"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)]"
                required
              />
              <textarea
                placeholder="Your Comment"
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary)]"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[var(--primary)] text-[var(--secondary)] px-6 py-3 rounded-lg font-bold hover:bg-[var(--primary-dark)] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
