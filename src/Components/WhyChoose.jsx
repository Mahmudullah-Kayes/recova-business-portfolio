// src/components/WhyChoose.jsx
import { ShieldCheck, Timer, Lock, BadgeCheck } from "lucide-react";

const items = [
  {
    title: "High Recovery Success",
    description: "Our lab process is optimized for complex physical damage and firmware failure.",
    icon: BadgeCheck,
  },
  {
    title: "No Surprise Pricing",
    description: "We confirm diagnostics and pricing before recovery begins.",
    icon: ShieldCheck,
  },
  {
    title: "Secure & Confidential",
    description: "Controlled handling, encrypted transfers, NDA-ready workflows.",
    icon: Lock,
  },
  {
    title: "Fast Turnaround",
    description: "Priority diagnostics with clear timelines and consistent updates.",
    icon: Timer,
  },
];

export default function WhyChoose() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Why RecovaBD
          </p>
          <h2 className="text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
            Trusted by clients who cannot afford data loss.
          </h2>
          <p className="max-w-2xl text-base text-gray-600">
            Our recovery process blends deep technical expertise with transparent communication and strict security standards.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-neutral-50 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-600 text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}