"use client";
import { motion, useReducedMotion } from "motion/react";
const BARS = [["38%", "bg-mist"], ["52%", "bg-[#7f9dbc]"], ["64%", "bg-steel"], ["78%", "bg-[#2b4a70]"], ["100%", "bg-navy"]];
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="overflow-hidden bg-paper py-14 md:py-24">
      <div className="wrap grid items-end gap-12 md:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="text-5xl font-bold leading-[1.05] md:text-7xl">Construye una carrera sólida en gestión de cobranza</h1>
          <p className="mt-6 max-w-[56ch] text-xl text-muted">Operamos desde Colombia carteras de crédito de México y España. Buscamos asesores que quieran crecer con capacitación real y metas claras.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#vacantes" className="btn">Ver vacantes</a>
            <a href="#proceso" className="btn btn-ghost">Cómo es el proceso</a>
          </div>
        </div>
        <div aria-hidden className="flex h-52 items-end gap-3 md:h-96">
          {BARS.map(([h, c], i) => (
            <motion.i key={i} className={`flex-1 rounded-t ${c}`} style={{ height: h, originY: 1 }}
              initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }} />
          ))}
        </div>
      </div>
    </section>
  );
}
