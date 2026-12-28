"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Headphones, ShieldCheck } from "lucide-react";

const BARS = [["38%", "bg-mist", "float-a"], ["52%", "bg-[#7f9dbc]", "float-b"], ["64%", "bg-steel", "float-c"], ["78%", "bg-[#2b4a70]", "float-a"], ["100%", "bg-white", "float-b"]];
const OUTLINES = [[10, 40, 90, 150], [120, 10, 70, 110], [210, 90, 120, 170], [300, 30, 60, 130], [60, 210, 100, 120], [260, 230, 90, 100]];

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="hero-section">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="small-rule" /> TU PRÓXIMO PASO EMPIEZA AQUÍ</span>
          <h1>
            Construye una <em>carrera sólida</em> en gestión de cobranza
          </h1>
          <p>Operamos desde Colombia carteras de México y España. Buscamos asesores que quieran <strong>crecer con capacitación real</strong> y metas claras.</p>
          <div className="hero-actions">
            <a href="#vacantes" className="btn-light">Ver vacantes <ArrowUpRight size={18} /></a>
            <a href="#proceso" className="hero-link">Cómo es el proceso <ArrowRight size={17} /></a>
          </div>
          <div className="hero-note"><ShieldCheck size={20} /><span>Una gestión responsable.<br /><strong>Un trato siempre humano.</strong></span></div>
        </div>
        <div className="hero-visual">
          <div className="connection-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div aria-hidden="true" className="hero-frame">
            <svg viewBox="0 0 400 400" className="drift absolute inset-0 h-full w-full overflow-visible opacity-15" fill="none" stroke="#a9bdd2" strokeWidth="2">
              {OUTLINES.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="4" />)}
            </svg>
            <div className="hero-bars">
              {BARS.map(([h, c, f], i) => (
                <div key={i} className={`${f} flex-1`} style={{ height: h }}>
                  <motion.div className={`h-full rounded-t ${c}`} style={{ originY: 1 }}
                    initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }} />
                </div>
              ))}
            </div>
            <span className="hero-caption">PERSONAS QUE CONECTAN. TALENTO QUE CRECE.</span>
          </div>
          <div className="floating-note"><span className="note-icon"><Headphones size={23} /></span><div><strong>El siguiente capítulo<br />de tu carrera</strong><span>Lo construimos contigo.</span></div><ArrowUpRight size={21} /></div>
          <span className="image-index">01 / EL VALOR DE NUESTRA GENTE</span>
        </div>
      </div>
    </section>
  );
}
