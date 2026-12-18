export default function Promo() {
  return (
    <section id="promo" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative p-12 md:p-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-3xl text-center overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Promo Teman Awal
            </h2>
            <p className="text-lg text-slate-400 max-w-lg mx-auto mb-8">
              Buat kamu yang daftar pertama kali! Harga spesial selama 6 bulan pertama.
            </p>

            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-2xl text-slate-500 line-through">Rp 50.000</span>
              <span className="text-4xl md:text-5xl font-black gradient-text-green">
                Rp 20.000/bulan
              </span>
            </div>

            <a
              href="https://wa.me/6281234567890?text=Halo, mau order promo teman"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Klaim Promo Sekarang
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
