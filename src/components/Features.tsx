const features = [
  {
    icon: '⚡',
    title: 'NVMe SSD Storage',
    desc: 'Storage 10x lebih cepat dari HDD biasa. Website load dalam hitungan milidetik.',
  },
  {
    icon: '🔒',
    title: 'SSL Gratis',
    desc: 'Sertifikat SSL otomatis terinstal. Website kamu aman dengan HTTPS.',
  },
  {
    icon: '🛡️',
    title: 'Backup Otomatis',
    desc: 'Data kamu di-backup otomatis setiap hari. Tenang, data gak bakal hilang.',
  },
  {
    icon: '🌍',
    title: 'Server Indonesia',
    desc: 'Lokasi server di Indonesia. Latensi rendah untuk pengunjung lokal.',
  },
  {
    icon: '🚀',
    title: 'Full Root Access',
    desc: 'Kontrol penuh atas server. Install apapun, konfigurasi sesuai kebutuhan.',
  },
  {
    icon: '💬',
    title: 'Support WhatsApp',
    desc: 'Tim support ready bantu kamu 24/7 via WhatsApp. Gak perlu nunggu lama.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Kenapa ByteNesiaHost?
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Fitur lengkap yang bikin website kamu lancar tanpa khawatir
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-8 card group">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
