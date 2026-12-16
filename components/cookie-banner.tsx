"use client";
import { useEffect, useState } from "react";
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(!localStorage.getItem("cookies")); } catch {} }, []);
  const set = (v: string) => { try { localStorage.setItem("cookies", v); } catch {} setShow(false); };
  if (!show) return null;
  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-wrap items-center gap-3 rounded-xl bg-navy p-4 text-sm text-white shadow-xl">
      <p className="flex-1 min-w-52">Usamos cookies esenciales y, si lo aceptas, de analítica para mejorar el sitio.</p>
      <button onClick={() => set("essential")} className="rounded-lg border border-mist px-4 py-2">Solo esenciales</button>
      <button onClick={() => set("all")} className="rounded-lg bg-white px-4 py-2 font-semibold text-navy">Aceptar</button>
    </div>
  );
}
