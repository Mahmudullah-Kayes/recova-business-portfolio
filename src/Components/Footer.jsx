export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-600 text-white font-semibold">
                R
              </span>
              <div>
                <p className="text-lg font-semibold text-white font-['Merriweather']">RecovaBD</p>
                <p className="text-xs text-neutral-400">Professional Data Recovery</p>
              </div>
            </div>
            <p className="text-sm text-neutral-300">
              Secure, nationwide HDD and SSD recovery with lab-grade diagnostics and transparent timelines.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">Quick Links</p>
            <div className="flex flex-col gap-2">
              <a href="#home" className="text-neutral-300 transition hover:text-white">Home</a>
              <a href="#services" className="text-neutral-300 transition hover:text-white">Services</a>
              <a href="#process" className="text-neutral-300 transition hover:text-white">Process</a>
              <a href="#contact" className="text-neutral-300 transition hover:text-white">Contact</a>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">Contact</p>
            <p className="text-neutral-300">Zinzira Bus Stand, Rani Plaza 2nd Floor., Dhaka, Bangladesh, 1310</p>
            <p className="text-neutral-300">info.recova@gmail.com</p>
            <p className="text-neutral-300">+880 1894-265757</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-neutral-700 pt-6 text-xs text-neutral-400 md:flex-row md:items-center">
          <p>RecovaBD — Professional Data Recovery Services</p>
          <p>Serving clients nationwide across Bangladesh.</p>
          <a
            href="https://atolyn.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[rgba(240,237,230,0.45)]"
          >
            <span>Developed by</span>
            <img
              src="/atolyn.svg"
              alt="Atolyn"
              className="h-6 w-auto brightness-0 invert"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
