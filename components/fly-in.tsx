"use client";
import { motion, useReducedMotion } from "motion/react";

export function FlyIn({ children, from = "left", className }: { children: React.ReactNode; from?: "left" | "right"; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x: from === "left" ? -128 : 128 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3, margin: "0px 0px -120px 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
