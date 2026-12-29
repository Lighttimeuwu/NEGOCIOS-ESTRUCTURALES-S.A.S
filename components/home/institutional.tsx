import { FlyIn } from "@/components/motion/fly-in";
import { DIRECCION, MAPA_EMBEBIDO, MAPA_ENLACE, TELEFONO } from "@/lib/company";

const VALUES = ["Respeto", "Transparencia", "Responsabilidad", "Desarrollo del talento"];
const SERVICES = [
  ["Cobranza preventiva", "Recordatorios antes del vencimiento para evitar la mora."],
  ["Cobranza administrativa", "Gestión de obligaciones en mora temprana y acuerdos de pago."],
  ["Cobranza prejurídica", "Gestión de cartera vencida antes de una instancia legal."],
] as const;
const METHODOLOGY = [
  ["Análisis de cartera", "Segmentamos por antigüedad, saldo y mercado."],
  ["Contacto", "Buscamos a la persona en horarios y canales permitidos."],
  ["Acuerdo", "Escuchamos su situación y planteamos opciones de pago."],
  ["Seguimiento", "Verificamos el cumplimiento y reportamos resultados."],
] as const;
const TOOLS = [
  ["Telefonía", "Marcación y registro de llamadas."],
  ["Gestión de cartera", "Historial de contactos y acuerdos."],
  ["Calidad", "Monitoreo de las conversaciones."],
  ["Reportes", "Indicadores de gestión para cada cartera."],
] as const;
const SECTORS = ["Financiero", "Telecomunicaciones", "Comercio", "Servicios"];

function Cards({ items }: { items: readonly (readonly [string, string])[] }) {
  return <div className="info-grid">{items.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>;
}

function Chips({ items }: { items: readonly string[] }) {
  return <ul className="chip-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function About() {
  return (
    <section className="editorial-section"><FlyIn className="wrap">
      <div className="info-grid">
        <article><h3>Nuestra historia</h3><p>Espacio reservado para el año de fundación, el origen de la empresa y sus principales hitos.</p></article>
        <article><h3>Misión · propuesta</h3><p>Impulsar una gestión de cartera responsable, con talento y comunicación cercana.</p></article>
        <article><h3>Visión · propuesta</h3><p>Ser reconocidos por la calidad de la gestión, el desarrollo del talento y la confianza.</p></article>
        <article><h3>Valores · propuesta</h3><Chips items={VALUES} /></article>
      </div>
    </FlyIn></section>
  );
}

export function Services() {
  return (
    <section id="servicios" className="editorial-section"><FlyIn className="wrap">
      <h2>Soluciones de <span>cobranza.</span></h2>
      <Cards items={SERVICES} />
      <p className="institutional-note">Portafolio propuesto, pendiente de confirmación.</p>
    </FlyIn></section>
  );
}

export function Methodology() {
  return (
    <section id="proceso-cobranza" className="editorial-section process-section"><FlyIn from="right" className="wrap">
      <h2>Nuestro <span>proceso.</span></h2>
      <ol className="process-grid">{METHODOLOGY.map(([title, text], i) => <li key={title}><div className="process-top"><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <p className="institutional-note">Metodología propuesta, pendiente de validación.</p>
    </FlyIn></section>
  );
}

export function Technology() {
  return (
    <section id="tecnologia" className="editorial-section"><FlyIn from="right" className="wrap">
      <h2>Tecnología que <span>acompaña.</span></h2>
      <Cards items={TOOLS} />
      <p className="institutional-note">Infraestructura y herramientas por confirmar.</p>
    </FlyIn></section>
  );
}

export function Clients() {
  return (
    <section id="clientes" className="editorial-section"><FlyIn className="wrap">
      <h2>Aliados y <span>sectores.</span></h2>
      <p className="institutional-note">Carteras para los mercados de México y España.</p>
      <Chips items={SECTORS} />
      <p className="institutional-note">Sectores de referencia por confirmar. Los nombres y logotipos de aliados se publicarán con su autorización.</p>
    </FlyIn></section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="editorial-section"><FlyIn className="wrap contact-grid">
      <div>
        <h2>Hablemos de <span>tu cartera.</span></h2>
        <address className="contact-data">
          <p><strong>Dirección</strong><br /><a href={MAPA_ENLACE} target="_blank" rel="noopener noreferrer">{DIRECCION}</a></p>
          <p><strong>Teléfono</strong><br />{TELEFONO ?? "Por confirmar"}</p>
        </address>
      </div>
      <iframe className="contact-map" src={MAPA_EMBEBIDO} title={`Mapa de ${DIRECCION}`} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
    </FlyIn></section>
  );
}
