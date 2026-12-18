export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm text-slate-600">
          &copy; {new Date().getFullYear()} ByteNesiaHost. Made with &#10084; in Indonesia.
        </p>
        <div className="flex items-center justify-center gap-6 mt-4">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-blue-400 transition-colors"
          >
            WhatsApp
          </a>
          <a href="#" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">
            Terms
          </a>
          <a href="#" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
