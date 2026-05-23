// src/components/Hero.jsx
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-white via-neutral-50 to-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 pt-16 md:flex-row md:items-center md:pt-24">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-700"
          >
            Nationwide data recovery service
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl lg:text-6xl font-['Merriweather']"
          >
            Recover critical data from failed HDD and SSD devices.
          </motion.h1>
          <p className="mt-4 max-w-2xl text-base text-gray-600 md:text-lg">
            Advanced physical recovery, secure handling, and clear timelines for every case.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700"
            >
              Start a Recovery Request
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-400"
            >
              See Our Process
            </a>
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="space-y-6">
              <div className="rounded-xl bg-neutral-50 p-5">
                <p className="text-xs font-semibold text-gray-500">RECOVERY LAB SNAPSHOT</p>
                <p className="mt-2 text-lg font-semibold text-gray-900">Cleanroom-grade tooling for delicate component recovery.</p>
                <p className="mt-3 text-sm text-gray-600">We use controlled environments, firmware repair, and imaging pipelines to minimize risk.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm font-semibold text-gray-900">Device intake</p>
                  <p className="mt-1 text-xs text-gray-600">Tracked & insured transport</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm font-semibold text-gray-900">Privacy first</p>
                  <p className="mt-1 text-xs text-gray-600">NDA-ready workflows</p>
                </div>
              </div>
              <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-800">
                Free initial assessment with clear pricing before recovery begins.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}