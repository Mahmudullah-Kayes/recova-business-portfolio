// src/components/Services.jsx
import { Cpu, HardDrive, ShieldCheck, FileWarning } from "lucide-react";

const services = [
  {
    title: "HDD Mechanical Recovery",
    description: "Head swaps, platter imaging, and firmware repair for failed hard drives.",
    icon: HardDrive,
  },
  {
    title: "SSD & NVMe Recovery",
    description: "Controller-level repair, NAND extraction, and chip-off reconstruction.",
    icon: Cpu,
  },
  {
    title: "Deleted & Corrupted Data",
    description: "Advanced file system rebuild for accidental deletion and corruption.",
    icon: FileWarning,
  },
  {
    title: "Secure Enterprise Handling",
    description: "Confidential workflows with strict chain-of-custody and NDA-ready process.",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Services
          </p>
          <h2 className="text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
            Comprehensive recovery for every data loss scenario.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600">
            From sudden drive failure to complex physical damage, RecovaBD combines deep forensic expertise with advanced lab tooling.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-gray-200 bg-neutral-50 p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-600 text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="mt-4 text-sm text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}