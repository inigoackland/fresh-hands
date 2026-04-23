"use client";

import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { MotionSection } from "@/components/MotionSection";

const stats = [
  { prefix: "≤", value: 80, suffix: "%", label: "less water per wash" },
  { prefix: "", value: 70, suffix: "%", label: "less soap" },
  { prefix: "~", value: 60, suffix: "", label: "washes per litre" },
  { prefix: "", value: 0, suffix: "g", label: "antimicrobials" },
];

function Counter({ to, prefix, suffix }: { to: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return controls.stop;
  }, [inView, mv, to, prefix, suffix]);

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
}

export function Impact() {
  return (
    <MotionSection
      id="impact"
      className="bg-ink text-ivory"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-ivory/50">
          <span className="h-px w-10 bg-copper" />
          Why AURA exists
        </p>
        <h2 className="mt-8 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">
          A world short of water cannot afford to waste it.
        </h2>
        <p className="mt-8 max-w-2xl text-ivory/70">
          A quarter of the planet lives in water stress. The average sink-and-tap
          wastes up to ninety per cent of what it dispenses. AURA was engineered
          for the world as it is — and as it is becoming.
        </p>

        <div className="mt-20 grid grid-cols-2 gap-10 border-t border-ivory/10 pt-16 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="font-display text-6xl text-ivory md:text-7xl">
                <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ivory/50">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
