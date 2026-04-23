"use client";

import { motion } from "framer-motion";
import { Droplets, Sparkles, Wind, ShieldCheck, Wifi, Recycle } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";

const features = [
  {
    icon: Droplets,
    title: "Atomised spray",
    body: "Precision nozzles convert each millilitre into billions of droplets. Total coverage, negligible volume.",
  },
  {
    icon: Sparkles,
    title: "Plain soap, every time",
    body: "No antimicrobials. No fragrance. A metered microdose of ordinary soap — the formulation health authorities actually recommend.",
  },
  {
    icon: Wind,
    title: "Integrated drying",
    body: "A warm laminar airflow finishes the cycle inside the cavity. No paper. No dripping walk across a tiled floor.",
  },
  {
    icon: ShieldCheck,
    title: "Clinically complete",
    body: "The five WHO steps, sequenced automatically. Compliance is not asked of the user — it is engineered in.",
  },
  {
    icon: Wifi,
    title: "Connected by default",
    body: "Anonymous wash counts, cartridge levels, and maintenance flags stream to your estate dashboard.",
  },
  {
    icon: Recycle,
    title: "Built to be rebuilt",
    body: "Modular cartridges, field-swappable internals, and a twenty-year chassis. Designed for a circular washroom.",
  },
];

export function Features() {
  return (
    <MotionSection id="product" className="bg-ivory-soft">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ink/60">
              <span className="h-px w-10 bg-copper" />
              The product
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] md:text-6xl">
              Every part of the tap, redesigned from first principles.
            </h2>
          </div>
          <p className="text-ink/70 md:pb-4">
            AURA replaces the nineteenth-century tap with an enclosed, instrumented
            system — engineered around how hands actually get clean.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="flex size-12 items-center justify-center rounded-full border border-ink/10 bg-ivory transition group-hover:border-copper/40 group-hover:bg-copper/5">
                <f.icon className="size-5 text-copper" />
              </div>
              <h3 className="mt-6 font-display text-2xl">{f.title}</h3>
              <p className="mt-3 text-ink/70">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
