"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function MotionSection({
  children,
  className,
  as: Tag = "section",
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article";
  delay?: number;
  id?: string;
}) {
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
      variants={defaultVariants}
    >
      {children}
    </MotionTag>
  );
}
