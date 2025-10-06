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
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-[var(--primary)] mb-4">
                <span className="text-4xl font-bold">{stat.percentage}%</span>
              </div>
              <h3 className="text-xl font-semibold">{stat.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
