// src/components/Process.jsx
const steps = [
  {
    title: "Submit a Recovery Request",
    detail: "Share device details and symptoms. We confirm pickup or lab drop-off options.",
  },
  {
    title: "Diagnostics & Quote",
    detail: "We analyze damage, confirm recovery path, and send a clear timeline and cost.",
  },
  {
    title: "Recovery Execution",
    detail: "Engineers repair, image, and reconstruct your data in secure lab conditions.",
  },
  {
    title: "Secure Delivery",
    detail: "Recovered data is delivered on a new storage device with verification checks.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Process
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
            A transparent recovery journey from intake to delivery.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600">
            Every case follows a clear, audited process designed to keep your data safe and you informed.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-600 text-white font-semibold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
              </div>
              <p className="mt-4 text-sm text-gray-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}