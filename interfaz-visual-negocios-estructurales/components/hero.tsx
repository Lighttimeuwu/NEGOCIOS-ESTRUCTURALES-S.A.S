"use client";
import { motion, useReducedMotion } from "motion/react";

const BARS = [["38%", "bg-mist", "float-a"], ["52%", "bg-[#7f9dbc]", "float-b"], ["64%", "bg-steel", "float-c"], ["78%", "bg-[#2b4a70]", "float-a"], ["100%", "bg-white", "float-b"]];
const OUTLINES = [[10, 40, 90, 150], [120, 10, 70, 110], [210, 90, 120, 170], [300, 30, 60, 130], [60, 210, 100, 120], [260, 230, 90, 100]];

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#0e1a2c] py-16 text-white md:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-5xl font-bold leading-[1.05] !text-white [text-shadow:0_0_2rem_rgba(63,106,150,.55)] md:text-7xl">
            Construye una <em className="not-italic text-mist">carrera sólida</em> en gestión de cobranza
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl text-mist">Operamos desde Colombia carteras de México y España. Buscamos asesores que quieran <em className="not-italic font-semibold text-white">crecer con capacitación real</em> y metas claras.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#vacantes" className="btn-light">Ver vacantes</a>
            <a href="#proceso" className="btn-outline-light">Cómo es el proceso</a>
          </div>
        </div>
        <div aria-hidden className="relative h-72 md:h-[26rem]">
          <svg viewBox="0 0 400 400" className="drift absolute inset-0 h-full w-full overflow-visible opacity-15" fill="none" stroke="#a9bdd2" strokeWidth="2">
            {OUTLINES.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="4" />)}
          </svg>
          <div className="absolute inset-0 flex items-end gap-3 px-6 [filter:drop-shadow(0_0_2rem_rgba(63,106,150,.45))]">
            {BARS.map(([h, c, f], i) => (
              <div key={i} className={`${f} flex-1`} style={{ height: h }}>
                <motion.div className={`h-full rounded-t ${c}`} style={{ originY: 1 }}
                  initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
