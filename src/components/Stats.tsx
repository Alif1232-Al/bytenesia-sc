const stats = [
  { number: '99.9%', label: 'Uptime Guarantee' },
  { number: 'ID', label: 'Lokasi Server Indonesia' },
  { number: '24/7', label: 'Support via WhatsApp' },
  { number: 'NVMe', label: 'Storage Super Cepat' },
];

export default function Stats() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-8 card">
              <div className="text-3xl md:text-4xl font-black gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-slate-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
