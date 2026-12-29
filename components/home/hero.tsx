"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ContextImage } from "@/components/home/context-image";

const BARS = [["38%", "bg-mist", "float-a"], ["52%", "bg-[#7f9dbc]", "float-b"], ["64%", "bg-steel", "float-c"], ["78%", "bg-[#2b4a70]", "float-a"], ["100%", "bg-white", "float-b"]];
const OUTLINES = [[10, 40, 90, 150], [120, 10, 70, 110], [210, 90, 120, 170], [300, 30, 60, 130], [60, 210, 100, 120], [260, 230, 90, 100]];

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="hero-section">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="small-rule" /> ÚNETE A NUESTRO EQUIPO</span>
          <h1>
            Construye tu <em>carrera</em> en gestión de cobranza
          </h1>
          <p>Desde Bogotá gestionamos carteras de México y España. Súmate a nuestro equipo de asesores, con <strong>capacitación y metas claras</strong>.</p>
          <div className="hero-actions">
            <a href="#vacantes" className="btn-light">Ver vacantes <ArrowUpRight size={18} /></a>
            <a href="#proceso" className="hero-link">Cómo postularte <ArrowRight size={17} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={20} /><span>Gestión responsable.<br /><strong>Trato humano.</strong></span></div>
        </div>
        <div className="hero-visual">
          <ContextImage
            src="/images/equipo-cobranza.jpg"
            alt="Ilustración de un equipo de asesores con auriculares en un centro de contacto"
            width={1472}
            height={1104}
            priority
            sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1120px) 42vw, 480px"
            className="hero-context-image"
          />
          <div aria-hidden="true" className="hero-bars-animation">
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
      </div>
    </section>
  );
}
