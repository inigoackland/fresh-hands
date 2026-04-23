"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionSection } from "@/components/MotionSection";

export function CTA() {
  return (
    <MotionSection id="specs" className="bg-ink text-ivory">
      <div className="mx-auto max-w-5xl px-6 py-28 text-center lg:px-10 lg:py-40">
        <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ivory/50">
          <span className="h-px w-10 bg-copper" />
          Become a pilot partner
        </p>
        <h2 className="mt-8 font-display text-5xl leading-[1.05] md:text-7xl">
          The hospital-grade handwash, designed for a planet running out of water.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-ivory/70">
          AURA is entering limited pilot installations in 2026. Healthcare,
          hospitality, and institutional operators are invited to register interest.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" variant="copper">
            Request a pilot <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-ivory/30 text-ivory hover:bg-ivory/5">
            Download the whitepaper
          </Button>
        </div>
      </div>
    </MotionSection>
  );
}
