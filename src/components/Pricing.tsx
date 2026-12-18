const plans = [
  {
    tier: 'Basic',
    name: 'Starter',
    price: '15',
    note: 'Cocok buat blog & company profile',
    features: ['512MB RAM', '10GB NVMe Storage', '1 Core CPU', 'Unlimited Bandwidth', 'SSL Gratis', '1 Website'],
    popular: false,
    waText: 'Halo, mau order paket Basic',
  },
  {
    tier: 'Pro',
    name: 'Developer',
    price: '50',
    note: 'Cocok buat Laravel, Node.js, custom app',
    features: ['1GB RAM', '20GB NVMe Storage', '2 Core CPU', 'Unlimited Bandwidth', 'SSL Gratis', 'Full Root Access', 'Custom Domain', 'Unlimited Website'],
    popular: true,
    waText: 'Halo, mau order paket Pro',
  },
  {
    tier: 'Business',
    name: 'Enterprise',
    price: '150',
    note: 'Cocok buat toko online & SaaS',
    features: ['4GB RAM', '50GB NVMe Storage', '4 Core CPU', 'Unlimited Bandwidth', 'SSL Gratis', 'Full Root Access', 'Priority Support', 'Daily Backup', 'Free Domain (.com)'],
    popular: false,
    waText: 'Halo, mau order paket Business',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Pilih Paket Hosting
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Harga transparan, tanpa biaya tersembunyi
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                p.popular
                  ? 'bg-blue-500/8 border-blue-500/40 shadow-2xl shadow-blue-500/10'
                  : 'bg-white/[0.02] border-white/[0.06] hover:border-white/10'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg shadow-blue-500/25">
                  Paling Laris
                </div>
              )}

              <div className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">
                {p.tier}
              </div>
              <h3 className="text-2xl font-extrabold mb-4">{p.name}</h3>

              <div className="mb-2">
                <span className="text-lg font-semibold align-top leading-[2.2]">Rp</span>
                <span className="text-5xl font-black">{p.price}</span>
                <span className="text-base text-slate-500 font-medium">/bulan</span>
              </div>
              <p className="text-sm text-slate-500 mb-6">{p.note}</p>

              <div className="h-px bg-white/8 my-6" />

              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="w-5 h-5 bg-green-500/15 rounded-full flex items-center justify-center text-green-400 text-xs flex-shrink-0">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(p.waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-3.5 rounded-xl text-center font-bold text-sm transition-all ${
                  p.popular
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
                    : 'border border-blue-500/30 text-blue-400 hover:bg-blue-500/10'
                }`}
              >
                Pilih Paket
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
