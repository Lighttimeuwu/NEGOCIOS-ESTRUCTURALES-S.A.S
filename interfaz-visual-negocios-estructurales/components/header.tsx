"use client";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const LINKS = [["Nosotros", "#beneficios"], ["Vacantes", "#vacantes"], ["Proceso", "#proceso"], ["Cumplimiento", "#cumplimiento"]];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="wrap flex h-[76px] items-center justify-between">
        <a href="#inicio" aria-label="Negocios Estructurales, inicio"><Image src="/logo.jpeg" alt="Negocios Estructurales" width={180} height={52} className="h-12 w-auto" priority /></a>
        <nav aria-label="Principal" className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b bg-white p-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:p-0`}>
          {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 font-medium hover:text-steel">{t}</a>)}
          <a href="#postular" onClick={() => setOpen(false)} className="btn !px-4 !py-2 text-center">Postularme</a>
        </nav>
        <button className="p-2 md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
