const reasons = [
  {
    icon: '💰',
    title: 'Harga Gila-Gilaan',
    desc: 'Mulai Rp 15rb/bulan. Lebih murah dari kopi kekinian tapi performa jauh lebih powerful.',
  },
  {
    icon: '⚡',
    title: 'Dedicated Resource',
    desc: 'Bukan shared hosting! Resource kamu sendiri, gak share sama user lain. Performa konsisten.',
  },
  {
    icon: '🔧',
    title: 'Full Root Access',
    desc: 'Install Laravel, Node.js, Docker, atau apapun. Kontrol penuh atas server kamu.',
  },
  {
    icon: '🇮🇩',
    title: 'Server Lokal',
    desc: 'Server di Indonesia. Loading cepat buat pengunjung lokal. SEO Google Indonesia lebih bagus.',
  },
  {
    icon: '📞',
    title: 'Support Langsung',
    desc: 'Gak perlu ticket system yang ribet. Chat langsung via WhatsApp, fast response.',
  },
  {
    icon: '🔄',
    title: 'Backup Harian',
    desc: 'Data kamu di-backup otomatis setiap hari. Kalo ada masalah, tinggal restore.',
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Keuntungan Hosting di ByteNesia
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Bukan cuma murah, tapi juga reliable
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="p-8 card flex gap-5 items-start">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                {r.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">{r.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
