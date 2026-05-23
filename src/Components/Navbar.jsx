export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-gray-200 bg-white/80 backdrop-blur" aria-label="Primary">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2">
          <div className="leading-tight">
            <p className="text-lg font-semibold text-gray-900 font-['Merriweather']">RecovaBD</p>
          </div>
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <li><a href="#home" className="hover:text-gray-900 transition">Home</a></li>
          <li><a href="#about" className="hover:text-gray-900 transition">About</a></li>
          <li><a href="#services" className="hover:text-gray-900 transition">Services</a></li>
          <li><a href="#devices" className="hover:text-gray-900 transition">Devices</a></li>
          <li><a href="#process" className="hover:text-gray-900 transition">Process</a></li>
          <li><a href="#contact" className="hover:text-gray-900 transition">Contact</a></li>
        </ul>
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
