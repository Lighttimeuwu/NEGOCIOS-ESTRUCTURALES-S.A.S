import { Banknote, GraduationCap, TrendingUp, HeartHandshake, Quote, ShieldCheck } from "lucide-react";
import { Reveal } from "./reveal";
import { CountUp } from "./count-up";
import { FlyIn } from "./fly-in";
import { TESTIMONIOS } from "@/lib/data";

const BENEFICIOS = [
  [Banknote, "Ingresos competitivos", "Salario base más bonificaciones por cumplimiento, con reglas de pago claras."],
  [GraduationCap, "Capacitación pagada", "Aprende negociación, herramientas y normativa antes de tu primera llamada."],
  [TrendingUp, "Plan de carrera", "Rutas definidas hacia coordinación, calidad y formación."],
  [HeartHandshake, "Buen ambiente", "Horarios definidos, pausas activas y líderes que te acompañan."],
] as const;
const PASOS = [["Postulación", "Llenas el formulario y adjuntas tu hoja de vida."], ["Entrevista", "Conversamos sobre tu experiencia y lo que buscas."], ["Prueba corta", "Un ejercicio de comunicación y manejo de objeciones."], ["Oferta", "Si encajas, recibes la propuesta y la fecha de ingreso."]];
const CIFRAS: [number, string, string][] = [[150, "+", "asesores en el equipo"], [3, "", "países en operación"], [8, "+", "años de experiencia"], [40, " h", "de capacitación inicial"]];

export const Stats = () => (
  <section className="bg-navy text-white"><dl className="wrap grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
    {CIFRAS.map(([n, s, t]) => <div key={t}><dt className="font-head text-4xl font-bold md:text-5xl"><CountUp to={n} suffix={s} /></dt><dd className="mt-1 text-mist">{t}</dd></div>)}
  </dl></section>
);
export const Benefits = () => (
  <section id="beneficios" className="bg-paper py-20"><FlyIn from="left" className="wrap">
    <Reveal><h2 className="text-4xl font-bold">Por qué trabajar con nosotros</h2></Reveal>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {BENEFICIOS.map(([Icon, t, d]) => <Reveal key={t}><article className="h-full rounded-xl border border-slate-200 border-t-4 border-t-steel bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_2.5rem_rgba(63,106,150,.28)]"><Icon className="mb-4 text-steel" /><h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-muted">{d}</p></article></Reveal>)}
    </div></FlyIn></section>
);
export const Testimonials = () => (
  <section className="py-20"><FlyIn from="left" className="wrap">
    <h2 className="text-4xl font-bold">Lo que cuentan nuestros asesores</h2>
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {TESTIMONIOS.map((t, i) => <figure key={i} className="rounded-xl bg-paper p-6"><Quote className="mb-3 text-mist" /><blockquote className="text-lg">{t.texto}</blockquote><figcaption className="mt-4 text-sm text-muted"><strong className="text-ink">{t.nombre}</strong><br />{t.cargo}</figcaption></figure>)}
    </div></FlyIn></section>
);
export const Process = () => (
  <section id="proceso" className="bg-navy py-20 text-white"><FlyIn from="right" className="wrap">
    <h2 className="!text-white text-4xl font-bold">Así es el proceso de selección</h2>
    <ol className="mt-10 grid gap-6 md:grid-cols-4">
      {PASOS.map(([t, d], i) => <li key={t} className="border-t-2 border-steel pt-4"><span className="font-head text-4xl font-bold text-mist">{i + 1}</span><h3 className="mt-2 text-xl !text-white">{t}</h3><p className="mt-1 text-mist">{d}</p></li>)}
    </ol></FlyIn></section>
);
export const Operation = () => (
  <section className="py-20"><FlyIn from="left" className="wrap grid items-center gap-10 md:grid-cols-2">
    <div><h2 className="text-4xl font-bold">Operamos desde Colombia para México y España</h2>
      <p className="mt-4 text-muted">Nuestro equipo en Bogotá gestiona carteras de dos mercados, con horarios y procesos adaptados a cada uno.</p></div>
    <svg viewBox="0 0 400 260" role="img" aria-label="Ruta de operación: Colombia atiende México y España" className="w-full">
      <path d="M110 200 Q70 130 90 70" fill="none" stroke="#3f6a96" strokeWidth="2" strokeDasharray="6 6" />
      <path d="M110 200 Q250 60 320 70" fill="none" stroke="#3f6a96" strokeWidth="2" strokeDasharray="6 6" />
      {[[110, 200, "Colombia", "#14233b"], [90, 70, "México", "#3f6a96"], [320, 70, "España", "#3f6a96"]].map(([x, y, n, c]) => (
        <g key={n as string}><circle cx={x as number} cy={y as number} r="12" fill={c as string} /><text x={x as number} y={(y as number) + 34} textAnchor="middle" fontSize="16" fill="#14233b">{n}</text></g>))}
    </svg></FlyIn></section>
);
export const Compliance = () => (
  <section id="cumplimiento" className="bg-paper py-20"><FlyIn from="right" className="wrap grid gap-10 md:grid-cols-2">
    <h2 className="text-4xl font-bold">Cobramos con respeto y dentro de la ley</h2>
    <div className="space-y-4 text-muted"><ShieldCheck className="text-steel" size={32} />
      <p>Cada gestión se hace con trato digno, información veraz y horarios permitidos. Tus datos como candidato se tratan conforme a la Ley 1581 de 2012.</p>
      <p>Texto de relleno: aquí irán el código de ética, la política de datos y los canales de reclamación.</p></div></FlyIn></section>
);
export const FinalCta = () => (
  <section className="bg-steel py-16 text-center text-white"><div className="wrap">
    <FlyIn from="right">
      <h2 className="!text-white text-4xl font-bold">¿Listo para empezar?</h2>
      <a href="#postular" className="mt-6 inline-block rounded-[10px] bg-white px-7 py-3 font-semibold text-navy">Postularme ahora</a>
    </FlyIn></div></section>
);
export const Footer = () => (
  <footer className="bg-[#0e1a2c] py-12 text-mist"><div className="wrap flex flex-wrap justify-between gap-6">
    <div><p className="font-head text-xl font-bold text-white">Negocios Estructurales S.A.S</p><p className="mt-1">Bogotá, Colombia<br />talento@tudominio.com</p></div>
    <nav aria-label="Legal" className="grid content-start gap-1"><a href="#">Política de privacidad</a><a href="#">Términos y condiciones</a><a href="#">Cookies</a></nav>
    <p className="w-full border-t border-[#243650] pt-4 text-sm">© {new Date().getFullYear()} Negocios Estructurales S.A.S. Todos los derechos reservados.</p></div></footer>
);
