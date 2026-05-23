// src/components/Devices.jsx
import { HardDrive, Cpu, Usb } from "lucide-react";

export default function Devices() {
  return (
    <section id="devices" className="py-20 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Supported Devices
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-gray-900 md:text-4xl font-['Merriweather']">
          We recover data from every major storage format.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600">
          HDD, SSD, and removable media are diagnosed with the same lab-grade process and reporting.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: HardDrive, title: "HDD Drives", detail: "Mechanical failures, bad sectors, firmware issues." },
            { icon: Cpu, title: "SSD & NVMe", detail: "Controller damage, NAND failures, encryption recovery." },
            { icon: Usb, title: "USB & Flash", detail: "File corruption, accidental deletion, physical damage." },
          ].map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-600 text-white">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">{d.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{d.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}