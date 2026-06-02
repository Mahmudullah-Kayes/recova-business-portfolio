// src/components/Contact.jsx
export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
            Start your recovery case with RecovaBD.
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Tell us about your device and data loss scenario. Our team will respond with diagnostics, expected turnaround, and a secure handoff plan.
          </p>
          <div className="mt-8 space-y-4 text-sm text-gray-600">
            <div className="rounded-xl border border-gray-200 bg-neutral-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Nationwide Service</p>
              <p className="mt-1 text-xs text-gray-600">Drop off at our lab or send your device securely by courier.</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-neutral-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Confidential Handling</p>
              <p className="mt-1 text-xs text-gray-600">Strict privacy and chain-of-custody on every case.</p>
            </div>
          </div>
        </div>
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="rounded-2xl border border-gray-200 bg-neutral-50 p-6 shadow-sm"
        >
          <input type="hidden" name="access_key" value="05082b37-45bd-44a4-813e-6393150c13e0" />
          <div className="grid gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700" htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-cyan-500 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-cyan-500 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700" htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-cyan-500 focus:outline-none"
                placeholder="+880"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700" htmlFor="message">Describe the issue</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-cyan-500 focus:outline-none"
                placeholder="Tell us what happened and what data you need recovered."
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700"
          >
            Submit Recovery Request
          </button>
          <p className="mt-4 text-xs text-gray-500">
            By submitting, you agree to receive a diagnostic response from RecovaBD.
          </p>
        </form>
      </div>
    </section>
  );
}