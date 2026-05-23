// src/components/About.jsx
export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            About RecovaBD
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
            A recovery lab built for high-stakes data loss.
          </h2>
          <p className="mt-5 text-base text-gray-600">
            RecovaBD is a professional data recovery service specializing in HDD and SSD recovery. Our engineers diagnose device failures, repair damaged components, and safely image storage media using advanced physical recovery techniques.
          </p>
          <p className="mt-4 text-base text-gray-600">
            Customers across Bangladesh can visit our lab or ship devices securely with tracking. Every recovery follows a strict confidentiality and chain-of-custody process.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Transparent diagnostics</p>
              <p className="mt-1 text-xs text-gray-600">Clear pricing before recovery</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Secure handling</p>
              <p className="mt-1 text-xs text-gray-600">Confidential and insured</p>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">RECOVERY CAPABILITIES</p>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li>Physical drive repair and component replacement.</li>
              <li>Firmware rebuild and controller recovery.</li>
              <li>File system reconstruction for corrupted volumes.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-6">
            <p className="text-sm font-semibold text-cyan-800">Recovery focus</p>
            <p className="mt-2 text-sm text-cyan-800">
              Built around high-success outcomes for mission-critical data, with dedicated project managers for every case.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}