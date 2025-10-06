export default function Footer() {
  return (
    <footer className="bg-[var(--secondary)] text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[var(--primary)]">Easy</span> Shipment
            </h3>
            <p className="text-gray-300">
              Easy Shipment is the best shipping company for all items moving around the world.
            </p>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">FAQ's</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Term & Conditions</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Residential Moving</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Corporate Relocation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">International Move</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Auto Transport</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[var(--primary)] transition-colors">Packing & Unpacking</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📞 +44 (740) 0497-074</li>
              <li>✉️ support@easy-shipment.com</li>
              <li>🕐 08:00 AM - 21:00 PM</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 Easy Shipment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
