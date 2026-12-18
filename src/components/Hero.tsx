export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-radial-[circle] from-blue-500/8 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm font-medium text-blue-400 mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Server Indonesia &middot; Uptime 99.9%
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] mb-8">
          Hosting Murah
          <br />
          <span className="gradient-text">Performa Dahsyat</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Server lokal Indonesia, full root access, dedicated resource.
          Cocok buat developer, UMKM, dan yang mau hosting tanpa ribet.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#pricing" className="btn-primary">
            Lihat Harga
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a href="#features" className="btn-secondary">
            Kenapa ByteNesiaHost?
          </a>
        </div>
      </div>
    </section>
  );
}
