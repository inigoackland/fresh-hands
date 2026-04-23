"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Product", href: "#product" },
  { label: "Technology", href: "#technology" },
  { label: "Impact", href: "#impact" },
  { label: "Specifications", href: "#specs" },
];

export function Header() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(244,240,232,0)", "rgba(244,240,232,0.85)"]
  );
  const border = useTransform(
    scrollY,
    [0, 80],
    ["rgba(21,19,15,0)", "rgba(21,19,15,0.08)"]
  );

  return (
    <motion.header
      style={{ backgroundColor: bg, borderBottomColor: border }}
      className="fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="font-display text-xl tracking-[0.25em]">
          AURA
        </Link>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] uppercase tracking-[0.18em] text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button size="sm" className="rounded-full">
          Enquire
          <ArrowUpRight className="size-4" />
        </Button>
      </div>
    </motion.header>
  );
}
