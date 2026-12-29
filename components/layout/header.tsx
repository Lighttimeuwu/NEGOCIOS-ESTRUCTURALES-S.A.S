"use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const LINKS = [["Inicio", "#inicio"], ["Quiénes somos", "#nosotros"], ["Servicios", "#servicios"], ["Proceso", "#proceso-cobranza"], ["Tecnología", "#tecnologia"], ["Cumplimiento", "#cumplimiento"], ["Clientes", "#clientes"], ["Vacantes", "#vacantes"], ["Contacto", "#contacto"]];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#inicio" className="wordmark" aria-label="Negocios Estructurales, inicio">
          <span>NEGOCIOS<br />ESTRUCTURALES<span className="wordmark-dot">.</span></span>
          <small>S.A.S. · CONECTAMOS OPORTUNIDADES</small>
        </a>
        <nav aria-label="Principal" className={`navigation ${open ? "is-open" : ""}`}>
          {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
          <a href="#postular" onClick={() => setOpen(false)} className="header-mobile-cta">Postularme <ArrowUpRight size={16} /></a>
        </nav>
        <a href="#postular" className="btn header-cta">Trabaja con nosotros <ArrowUpRight size={16} /></a>
        <button className="menu-button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
