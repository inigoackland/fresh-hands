"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PatentFigure } from "@/components/PatentFigure";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full bg-aqua/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-copper/15 blur-3xl" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10"
      >
        <div>
          <motion.p
            variants={item}
            className="mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ink/60"
          >
            <span className="h-px w-10 bg-copper" />
            Introducing AURA
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-6xl leading-[0.95] md:text-7xl lg:text-[92px]"
          >
            The handwash, <em className="not-italic text-copper">reimagined.</em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-lg text-ink/70"
          >
            An enclosed cavity. Atomised water and plain soap, precision-targeted
            to your hands. A full five-step wash in under thirty seconds — with a
            fraction of the water.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg">
              Enquire <ArrowRight className="size-4" />
            </Button>
            <a
              href="#technology"
              className="text-sm uppercase tracking-[0.2em] text-ink/70 underline-offset-8 transition hover:text-ink hover:underline"
            >
              See how it works
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-ink/10 pt-8"
          >
            <Stat k="80%" v="less water" />
            <Stat k="<30s" v="full wash" />
            <Stat k="99.9%" v="pathogens removed" />
          </motion.dl>
        </div>

        <motion.div variants={item} className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-ivory-soft via-ivory to-mist" />
          <PatentFigure className="h-auto w-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-display text-3xl text-ink">{k}</dt>
      <dd className="mt-1 text-xs uppercase tracking-[0.15em] text-ink/60">{v}</dd>
    </div>
  );
}
