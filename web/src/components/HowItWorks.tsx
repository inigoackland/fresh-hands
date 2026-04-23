"use client";

import { motion } from "framer-motion";
import { MotionSection } from "@/components/MotionSection";

const steps = [
  {
    n: "01",
    title: "Present",
    body: "Optical sensors confirm a pair of hands has entered the cavity. The cycle begins only when it should.",
  },
  {
    n: "02",
    title: "Wet",
    body: "A two-second pulse of atomised water — less than a tablespoon — coats every surface of both hands.",
  },
  {
    n: "03",
    title: "Lather",
    body: "Plain soap is dispensed as a sub-millilitre mist. Hands move through the prescribed five-step motion, guided by ambient light cues.",
  },
  {
    n: "04",
    title: "Rinse",
    body: "Targeted sprays clear the lather. Used water drains through a sterile vented outlet — never across the user's skin.",
  },
  {
    n: "05",
    title: "Dry",
    body: "Warm laminar airflow finishes the cycle in eight seconds, inside the cavity.",
  },
];

export function HowItWorks() {
  return (
    <MotionSection id="technology">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ink/60">
          <span className="h-px w-10 bg-copper" />
          The technology
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">
          Five steps. Thirty seconds. One cavity.
        </h2>

        <ol className="mt-20 grid gap-px bg-ink/10 md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-ivory p-8"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-copper">{s.n}</div>
              <h3 className="mt-6 font-display text-3xl">{s.title}</h3>
              <p className="mt-4 text-sm text-ink/70">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </MotionSection>
  );
}
