export default function ServicesSection() {
  const services = [
    {
      icon: '🌍',
      title: 'World Moving',
      description: 'Worldwide delivery within 5 business days'
    },
    {
      icon: '📦',
      title: 'Storage Units',
      description: 'Storage for small and large items'
    },
    {
      icon: '🛒',
      title: 'Moving Kits',
      description: 'Professional packing materials'
    },
    {
      icon: '🚢',
      title: 'Long Distance Moving',
      description: 'International and interstate shipping'
    },
    {
      icon: '🎁',
      title: 'Box Delivery',
      description: 'Custom packaging according to size'
    },
    {
      icon: '⏳',
      title: 'Loading / Unloading',
      description: 'Door-to-door delivery service'
    }
  ];

  return (
    <section id="services" className="bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-[var(--primary)] uppercase text-sm font-semibold tracking-wide">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mt-2">
            Services We Provide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-lg text-center hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-[var(--secondary)] mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
