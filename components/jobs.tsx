"use client";
import { useState } from "react";
import { MapPin, Wallet } from "lucide-react";
import { VACANTES } from "@/lib/data";
const sel = "w-full rounded-lg border-[1.5px] border-slate-200 bg-white px-3 py-2";
export function Jobs() {
  const [pais, setPais] = useState(""), [mod, setMod] = useState("");
  const list = VACANTES.filter((v) => (!pais || v.pais === pais) && (!mod || v.modalidad === mod));
  return (
    <section id="vacantes" className="py-20">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-4xl font-bold">Vacantes destacadas</h2>
          <div className="flex gap-3 text-sm font-semibold">
            <label className="grid gap-1">Cartera<select className={sel} value={pais} onChange={(e) => setPais(e.target.value)}><option value="">Todas</option><option>México</option><option>España</option></select></label>
            <label className="grid gap-1">Modalidad<select className={sel} value={mod} onChange={(e) => setMod(e.target.value)}><option value="">Todas</option><option>Presencial</option><option>Híbrido</option></select></label>
          </div>
        </div>
        <ul className="grid gap-3" aria-live="polite">
          {list.length === 0 && <li className="rounded-xl border border-dashed p-8 text-center text-muted">No hay vacantes con esos filtros.</li>}
          {list.map((v) => (
            <li key={v.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-steel hover:shadow-lg">
              <div>
                <h3 className="text-xl font-medium">{v.titulo}</h3>
                <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-muted"><span className="flex items-center gap-1"><MapPin size={14} />Bogotá · {v.modalidad}</span><span className="flex items-center gap-1"><Wallet size={14} />{v.salario}</span></p>
              </div>
              <a href={`?vacante=${v.id}#postular`} className="btn !px-4 !py-2">Postularme</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
