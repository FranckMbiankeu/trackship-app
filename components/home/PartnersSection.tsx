export default function PartnersSection() {
  const partners = ['USPS', 'FedEx', 'DHL', 'UPS'];

  return (
    <section className="bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-[var(--primary)] uppercase text-sm font-semibold tracking-wide">Our Partners</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--secondary)] mt-2">
            Over 150+ Partners Locations In The World
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md flex items-center justify-center hover:shadow-xl transition-shadow"
            >
              <div className="text-2xl font-bold text-gray-400">{partner}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
