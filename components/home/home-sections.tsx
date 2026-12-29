import { ArrowUpRight, Banknote, BriefcaseBusiness, Check, FileCheck2, GraduationCap, HeartHandshake, MessageCircle, TrendingUp, Quote, ShieldCheck } from "lucide-react";
import { ContextImage } from "@/components/home/context-image";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { FlyIn } from "@/components/motion/fly-in";
import { TESTIMONIOS } from "@/lib/data";
import { CORREO, DIRECCION, MAPA_ENLACE } from "@/lib/company";

const BENEFICIOS = [
  [Banknote, "Ingresos competitivos", "Salario base y bonificaciones por cumplimiento."],
  [GraduationCap, "Capacitación pagada", "Aprendes negociación, herramientas y normativa antes de tu primera llamada."],
  [TrendingUp, "Crecimiento", "Oportunidades en coordinación, calidad y formación."],
  [HeartHandshake, "Buen ambiente", "Horarios definidos, pausas activas y líderes que te acompañan."],
] as const;
const PASOS = [["Postúlate", "Completa el formulario y adjunta tu hoja de vida."], ["Entrevista", "Hablamos de tu experiencia y expectativas."], ["Prueba corta", "Resuelves un caso de comunicación."], ["Oferta", "Si avanzas, te presentamos las condiciones y la fecha de ingreso."]];
const PASO_ICONOS = [BriefcaseBusiness, MessageCircle, FileCheck2, Check];
const CIFRAS: [number, string, string][] = [[150, "+", "asesores en el equipo"], [2, "", "mercados internacionales"], [8, "+", "años de experiencia"], [40, " h", "de capacitación inicial"]];

export const Stats = () => (
  <section className="stats-strip"><dl className="wrap grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
    {CIFRAS.map(([n, s, t]) => <div key={t}><dt className="font-head text-4xl font-bold md:text-5xl"><CountUp to={n} suffix={s} /></dt><dd className="mt-1 text-mist">{t}</dd></div>)}
  </dl></section>
);
export const Benefits = () => (
  <section id="beneficios" className="editorial-section benefits-section"><FlyIn from="left" className="wrap">
    <Reveal><div className="section-heading"><div><span className="eyebrow">MÁS QUE UN LUGAR DE TRABAJO</span><h2>Por qué trabajar<br /><span>con nosotros.</span></h2></div><p>Tu desarrollo importa. Esta es la experiencia<br /> que queremos construir contigo.</p></div></Reveal>
    <Reveal><ContextImage
      src="/images/capacitacion-equipo.jpg"
      alt="Ilustración de una capacitación para asesores de cobranza"
      width={1792}
      height={1008}
      sizes="(max-width: 700px) calc(100vw - 40px), 1120px"
      className="context-image-wide"
    /></Reveal>
    <div className="benefits-grid">
      {BENEFICIOS.map(([Icon, t, d], i) => <Reveal key={t}><article className="benefit-card"><div className="card-top"><span className="card-number">0{i + 1}</span><span className="benefit-icon"><Icon size={27} strokeWidth={1.6} /></span></div><h3>{t}</h3><p>{d}</p></article></Reveal>)}
    </div></FlyIn></section>
);
export const Testimonials = () => TESTIMONIOS.length === 0 ? null : (
  <section className="editorial-section testimonials-section"><FlyIn from="left" className="wrap">
    <span className="eyebrow">PERSONAS QUE CONECTAN</span><h2 className="text-4xl font-bold">Lo que cuentan nuestros asesores</h2>
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {TESTIMONIOS.map((t, i) => <figure key={i} className="rounded-xl bg-paper p-6"><Quote className="mb-3 text-mist" /><blockquote className="text-lg">{t.texto}</blockquote><figcaption className="mt-4 text-sm text-muted"><strong className="text-ink">{t.nombre}</strong><br />{t.cargo}</figcaption></figure>)}
    </div></FlyIn></section>
);
export const Process = () => (
  <section id="proceso" className="editorial-section process-section"><FlyIn from="right" className="wrap">
    <span className="eyebrow">UN CAMINO CLARO, DESDE EL INICIO</span>
    <h2>Así es el proceso<br />de <span>selección.</span></h2>
    <ol className="process-grid">
      {PASOS.map(([t, d], i) => { const Icon = PASO_ICONOS[i]; return <li key={t}><div className="process-top"><span>0{i + 1}</span><Icon size={23} /></div><h3>{t}</h3><p>{d}</p></li>; })}
    </ol></FlyIn></section>
);
export const Operation = () => (
  <section className="editorial-section operation-section"><FlyIn from="left" className="wrap grid items-center gap-10 md:grid-cols-2">
    <div><span className="eyebrow">SOMOS NEGOCIOS ESTRUCTURALES</span><h2>Desde Colombia para <span>México y España.</span></h2>
      <p className="mt-4 text-muted">En Bogotá ayudamos a gestionar pagos pendientes, con procesos y horarios adaptados a cada mercado.</p></div>
    <svg viewBox="0 0 400 260" role="img" aria-label="Ruta de operación: Colombia atiende México y España" className="w-full">
      <path d="M110 200 Q70 130 90 70" fill="none" stroke="#3f6a96" strokeWidth="2" strokeDasharray="6 6" />
      <path d="M110 200 Q250 60 320 70" fill="none" stroke="#3f6a96" strokeWidth="2" strokeDasharray="6 6" />
      {[[110, 200, "Colombia", "#14233b"], [90, 70, "México", "#3f6a96"], [320, 70, "España", "#3f6a96"]].map(([x, y, n, c]) => (
        <g key={n as string}><circle cx={x as number} cy={y as number} r="12" fill={c as string} /><text x={x as number} y={(y as number) + 34} textAnchor="middle" fontSize="16" fill="#14233b">{n}</text></g>))}
    </svg></FlyIn></section>
);
export const Compliance = () => (
  <section id="cumplimiento" className="editorial-section"><FlyIn from="right" className="wrap commitment-grid">
    <div className="commitment-visual">
      <ContextImage
        src="/images/asesoria-respetuosa.jpg"
        alt="Ilustración de un asesor atendiendo una llamada con trato respetuoso"
        width={1472}
        height={1104}
        sizes="(max-width: 700px) calc(100vw - 40px), 360px"
      />
      <div className="commitment-symbol"><ShieldCheck size={88} strokeWidth={1} /><span>CONFIANZA QUE SE CONSTRUYE</span></div>
    </div>
    <div className="space-y-4 text-muted"><span className="eyebrow">NUESTRO COMPROMISO</span><h2>Cobramos con respeto y dentro de la ley</h2>
      <p>Damos información clara y contactamos en horarios permitidos. Tus datos como candidato se tratan conforme a la Ley 1581 de 2012.</p>
      {CORREO && <p>¿Quieres verificar una llamada o presentar un reclamo? Escríbenos a <a className="underline" href={`mailto:${CORREO}`}>{CORREO}</a>.</p>}</div></FlyIn></section>
);
export const FinalCta = () => (
  <section className="final-section"><div className="wrap">
    <FlyIn from="right" className="final-inner">
      <div><span className="eyebrow">TU HISTORIA TODAVÍA TIENE MUCHO POR CONTAR</span><h2>¿Listo para <span>empezar?</span></h2></div>
      <a href="#postular" className="btn">Postularme ahora <ArrowUpRight size={19} /></a>
    </FlyIn></div></section>
);
export const Footer = () => (
  <footer className="site-footer"><div className="wrap">
    <div className="footer-top"><div><p className="footer-name">Negocios Estructurales<span>.</span></p><p><a href={MAPA_ENLACE} target="_blank" rel="noopener noreferrer">{DIRECCION}</a>{CORREO && <><br /><a href={`mailto:${CORREO}`}>{CORREO}</a></>}</p></div>
    <a href="#inicio" className="back-top" aria-label="Volver al inicio"><ArrowUpRight size={22} /></a></div>
    <p className="footer-bottom">© {new Date().getFullYear()} Negocios Estructurales S.A.S. Todos los derechos reservados.</p></div></footer>
);
