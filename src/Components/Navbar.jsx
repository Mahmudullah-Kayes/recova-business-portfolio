export default function Navbar() {
  return (
    <nav
      className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur"
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#home" aria-label="Recova Home" className="flex items-center outline-none">
          <img
            src="/recova.png"
            alt="Recova"
            className="h-7 object-contain"
          />
        </a>

        {/* Navigation */}
        <ul className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <li><a href="#home" className="transition hover:text-gray-900">Home</a></li>
          <li><a href="#about" className="transition hover:text-gray-900">About</a></li>
          <li><a href="#services" className="transition hover:text-gray-900">Services</a></li>
          <li><a href="#devices" className="transition hover:text-gray-900">Devices</a></li>
          <li><a href="#process" className="transition hover:text-gray-900">Process</a></li>
          <li><a href="#contact" className="transition hover:text-gray-900">Contact</a></li>
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700 md:inline-flex"
        >
          Request Recovery
        </a>
      </div>
    </nav>
  );
}