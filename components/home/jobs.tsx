"use client";
import { useState } from "react";
import { ChevronDown, MapPin, Wallet } from "lucide-react";
import { VACANTES } from "@/lib/data";
import { FlyIn } from "@/components/motion/fly-in";

const sel = "w-full rounded-lg border-[1.5px] border-slate-200 bg-white px-3 py-2";

export function Jobs() {
  const [pais, setPais] = useState(""), [mod, setMod] = useState(""), [open, setOpen] = useState<string | null>(null);
  const list = VACANTES.filter((v) => (!pais || v.pais === pais) && (!mod || v.modalidad === mod));
  return (
    <section id="vacantes" className="editorial-section opportunities-section">
      <FlyIn from="right" className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div><span className="eyebrow">HAY TALENTO. HAY POSIBILIDADES.</span><h2>Vacantes <span>destacadas.</span></h2></div>
          <div className="flex gap-3 text-sm font-semibold">
            <label className="grid gap-1">Cartera<select className={sel} value={pais} onChange={(e) => setPais(e.target.value)}><option value="">Todas</option><option>México</option><option>España</option></select></label>
            <label className="grid gap-1">Modalidad<select className={sel} value={mod} onChange={(e) => setMod(e.target.value)}><option value="">Todas</option><option>Presencial</option><option>Híbrido</option></select></label>
          </div>
        </div>
        <ul className="grid gap-3" aria-live="polite">
          {list.length === 0 && <li className="rounded-xl border border-dashed p-8 text-center text-muted">No hay vacantes con esos filtros.</li>}
          {list.map((v) => {
            const isOpen = open === v.id;
            return (
              <li key={v.id} className={`job-card rounded-3xl border p-6 transition duration-300 hover:border-steel hover:shadow-[0_0_2.5rem_rgba(63,106,150,.2)] ${isOpen ? "border-steel bg-paper" : "border-slate-200"}`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium">{v.titulo}</h3>
                    <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-muted"><span className="flex items-center gap-1"><MapPin size={14} />Bogotá · {v.modalidad}</span><span className="flex items-center gap-1"><Wallet size={14} />{v.salario}</span></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-expanded={isOpen} aria-controls={`d-${v.id}`} onClick={() => setOpen(isOpen ? null : v.id)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-navy transition-colors duration-300 hover:bg-navy/10">
                      Detalles <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <a href={`?vacante=${v.id}#postular`} className="btn !px-4 !py-2">Postularme</a>
                  </div>
                </div>
                <div id={`d-${v.id}`} inert={!isOpen} className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <dl className="grid gap-x-8 gap-y-3 overflow-hidden text-sm sm:grid-cols-3">
                    <div className="mt-4 border-t border-steel/30 pt-4"><dt className="font-semibold text-navy">Horario</dt><dd className="text-muted">[HORARIO]</dd></div>
                    <div className="mt-4 border-t border-steel/30 pt-4"><dt className="font-semibold text-navy">Salario</dt><dd className="text-muted">{v.salario}</dd></div>
                    <div className="mt-4 border-t border-steel/30 pt-4"><dt className="font-semibold text-navy">Requisitos</dt><dd className="text-muted">[REQUISITOS]</dd></div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      </FlyIn>
    </section>
  );
}
