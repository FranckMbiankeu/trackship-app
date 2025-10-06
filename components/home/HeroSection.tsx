'use client';

import { useState } from 'react';

export default function HeroSection() {
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      // Redirect to tracking page
      window.location.href = `/track/${trackingNumber}`;
    }
  };

  return (
    <section id="home" className="bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)] text-white py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Provide Best Moving Service
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            We Make Moving <span className="text-[var(--primary)]">Fast & Easy</span>
          </p>

          {/* Tracking Form */}
          <div className="bg-white rounded-lg shadow-xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter Tracking Number (Ex: 12345)"
                className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:border-[var(--primary)] text-lg"
                required
              />
              <button
                type="submit"
                className="bg-[var(--primary)] text-[var(--secondary)] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[var(--primary-dark)] transition-colors"
              >
                TRACK RESULT
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
