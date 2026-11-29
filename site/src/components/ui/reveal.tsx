"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("panel-reveal", className)}
      initial={reduceMotion ? false : { opacity: 0.3, y: 28, rotateX: -22, rotateZ: -2, transformPerspective: 900 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateZ: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.72, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
