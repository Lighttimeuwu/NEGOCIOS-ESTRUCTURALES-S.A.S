import { FlyIn } from "./fly-in";
import { DIRECCION, TELEFONO, MAPA_ENLACE, MAPA_EMBEBIDO } from "@/lib/company";

const VALORES = ["Respeto", "Transparencia", "Responsabilidad", "Desarrollo del talento"];
const SERVICIOS = [
  ["Cobranza preventiva", "Recordatorios antes del vencimiento para evitar la mora."],
  ["Cobranza administrativa", "Gestión de obligaciones en mora temprana y acuerdos de pago."],
  ["Cobranza prejurídica", "Gestión de cartera vencida antes de una instancia legal."],
];
const METODO = [
  ["Análisis de cartera", "Segmentamos por antigüedad, saldo y mercado."],
  ["Contacto", "Buscamos a la persona en horarios y canales permitidos."],
  ["Acuerdo", "Escuchamos su situación y planteamos opciones de pago."],
  ["Seguimiento", "Verificamos el cumplimiento y reportamos resultados."],
];
const HERRAMIENTAS = [
  ["Telefonía", "Marcación y registro de llamadas."],
  ["Gestión de cartera", "Historial de contactos y acuerdos."],
  ["Calidad", "Monitoreo de las conversaciones."],
  ["Reportes", "Indicadores de gestión para cada cartera."],
];
const SECTORES = ["Financiero", "Telecomunicaciones", "Comercio", "Servicios"];

const Cards = ({ items }: { items: string[][] }) => (
  <div className="info-grid">{items.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
);
const Chips = ({ items }: { items: string[] }) => (
  <ul className="chip-list">{items.map((v) => <li key={v}>{v}</li>)}</ul>
);

export const About = () => (
  <section className="editorial-section"><div className="wrap info-grid">
    <article><h3>Nuestra historia</h3><p>Espacio reservado para el año de fundación, el origen de la empresa y sus hitos.</p></article>
    <article><h3>Misión (propuesta)</h3><p>Impulsar una gestión de cartera responsable, con talento y comunicación cercana.</p></article>
    <article><h3>Visión (propuesta)</h3><p>Ser reconocidos por la calidad de la gestión, el desarrollo del talento y la confianza.</p></article>
    <article><h3>Valores (propuesta)</h3><Chips items={VALORES} /></article>
  </div></section>
);
export const Services = () => (
  <section id="servicios" className="editorial-section"><FlyIn className="wrap">
    <h2>Soluciones de <span>cobranza.</span></h2><Cards items={SERVICIOS} />
    <p className="note">Portafolio propuesto, pendiente de confirmación.</p>
  </FlyIn></section>
);
export const Methodology = () => (
  <section id="proceso" className="editorial-section process-section"><div className="wrap">
    <h2>Nuestro <span>proceso.</span></h2>
    <ol className="process-grid">{METODO.map(([t, d], i) => <li key={t}><div className="process-top"><span>0{i + 1}</span></div><h3>{t}</h3><p>{d}</p></li>)}</ol>
  </div></section>
);
export const Technology = () => (
  <section id="tecnologia" className="editorial-section"><FlyIn from="right" className="wrap">
    <h2>Tecnología que <span>acompaña.</span></h2><Cards items={HERRAMIENTAS} />
    <p className="note">Infraestructura y herramientas por confirmar.</p>
  </FlyIn></section>
);
export const Clients = () => (
  <section id="clientes" className="editorial-section"><div className="wrap">
    <h2>Aliados y <span>sectores.</span></h2><Chips items={SECTORES} />
    <p className="note">Sectores de referencia por confirmar. Los aliados se publicarán con su autorización.</p>
  </div></section>
);
export const Contact = () => (
  <section id="contacto" className="editorial-section"><div className="wrap grid gap-10 md:grid-cols-2">
    <div><h2>Hablemos de <span>tu cartera.</span></h2>
      <address className="contact-data">
        <p><strong>Dirección</strong><br /><a href={MAPA_ENLACE} target="_blank" rel="noopener noreferrer">{DIRECCION}</a></p>
        <p><strong>Teléfono</strong><br />{TELEFONO ?? "Por confirmar"}</p>
      </address>
      <iframe className="contact-map" src={MAPA_EMBEBIDO} title={`Mapa de ${DIRECCION}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
    <form className="contact-form">
      <p id="contact-status">El formulario aún no está habilitado; no envía ni guarda información.</p>
      <fieldset disabled aria-describedby="contact-status">
        <label>Nombre<input name="nombre" /></label>
        <label>Empresa<input name="empresa" /></label>
        <label>Correo<input name="correo" type="email" /></label>
        <label>Mensaje<textarea name="mensaje" rows={4} /></label>
        <button type="button" className="btn">Enviar mensaje</button>
      </fieldset>
    </form>
  </div></section>
);
