"use client";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ContextImage } from "@/components/home/context-image";

export function Hero() {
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
        <ContextImage
          src="/images/equipo-cobranza.jpg"
          alt="Ilustración de un equipo de asesores con auriculares en un centro de contacto"
          width={1472}
          height={1104}
          priority
          sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1120px) 42vw, 480px"
          className="hero-context-image"
        />
      </div>
    </section>
  );
}
