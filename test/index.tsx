import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Check, ChevronRight, Banknote,
  GraduationCap, HeartHandshake, TrendingUp, ShieldCheck,
  Headphones, Globe2, Menu, X, BriefcaseBusiness,
  MessageCircle, FileCheck2, Target, Compass,
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogDescription, DialogTitle,
} from '@/components/ui/dialog';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';
import teamImage from '@/assets/equipo-cobranza.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Negocios Estructurales | Tu talento, nuestro futuro' },
      {
        name: 'description',
        content: 'Conoce Negocios Estructurales S.A.S., nuestra gestión de cobranza y una propuesta de carrera centrada en las personas.',
      },
      {
        property: 'og:title',
        content: 'Negocios Estructurales | Crece con nosotros',
      },
      {
        property: 'og:description',
        content: 'Personas que conectan. Talento que crece. Conoce nuestra propuesta para asesores de cobranza.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Home,
});

const benefits = [
  {
    icon: Banknote,
    number: '01',
    title: 'Ingresos competitivos',
    text: 'Salario base más bonificaciones por cumplimiento, con reglas de pago claras.',
  },
  {
    icon: GraduationCap,
    number: '02',
    title: 'Capacitación pagada',
    text: 'Aprende negociación, herramientas y normativa antes de tu primera llamada.',
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Plan de carrera',
    text: 'Rutas definidas hacia coordinación, calidad y formación.',
  },
  {
    icon: HeartHandshake,
    number: '04',
    title: 'Buen ambiente',
    text: 'Horarios definidos, pausas activas y líderes que te acompañan.',
  },
];

const steps = [
  {
    icon: BriefcaseBusiness,
    title: 'Postulación',
    text: 'Llenas el formulario y adjuntas tu hoja de vida.',
  },
  {
    icon: MessageCircle,
    title: 'Entrevista',
    text: 'Conversamos sobre tu experiencia y lo que buscas.',
  },
  {
    icon: FileCheck2,
    title: 'Prueba corta',
    text: 'Un ejercicio de comunicación y manejo de objeciones.',
  },
  {
    icon: Check,
    title: 'Oferta',
    text: 'Si encajas, recibes la propuesta y la fecha de ingreso.',
  },
];

const values = ['Respeto', 'Transparencia', 'Responsabilidad', 'Desarrollo del talento'];

const services = [
  ['Cobranza preventiva', 'Recordatorios antes del vencimiento para evitar la mora.'],
  ['Cobranza administrativa', 'Gestión de obligaciones en mora temprana y acuerdos de pago.'],
  ['Cobranza prejurídica', 'Gestión de cartera vencida antes de una instancia legal.'],
];

const methodology = [
  ['Análisis de cartera', 'Segmentamos por antigüedad, saldo y mercado.'],
  ['Contacto', 'Buscamos a la persona en horarios y canales permitidos.'],
  ['Acuerdo', 'Escuchamos su situación y planteamos opciones de pago.'],
  ['Seguimiento', 'Verificamos el cumplimiento y reportamos resultados.'],
];

const tools = [
  ['Telefonía', 'Marcación y registro de llamadas.'],
  ['Gestión de cartera', 'Historial de contactos y acuerdos.'],
  ['Calidad', 'Monitoreo de las conversaciones.'],
  ['Reportes', 'Indicadores de gestión para cada cartera.'],
];

const sectors = ['Financiero', 'Telecomunicaciones', 'Comercio', 'Servicios'];

function Cards({ items }: { items: string[][] }) {
  return (
    <div className="info-grid">
      {items.map(([title, text]) => (
        <article key={title}><h3>{title}</h3><p>{text}</p></article>
      ))}
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState<'application' | 'privacy' | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.section, .final-section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const links = [
    { title: 'Inicio', href: '#inicio' },
    { title: 'Quiénes somos', href: '#nosotros' },
    { title: 'Servicios', href: '#servicios' },
    { title: 'Proceso', href: '#proceso' },
    { title: 'Tecnología', href: '#tecnologia' },
    { title: 'Cumplimiento', href: '#compromiso' },
    { title: 'Clientes', href: '#clientes' },
    { title: 'Contacto', href: '#contacto' },
  ];

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="wordmark" aria-label="Negocios Estructurales, inicio">
            <span>
              NEGOCIOS<br />ESTRUCTURALES
              <span className="wordmark-dot">.</span>
            </span>
            <small>S.A.S. · CONECTAMOS OPORTUNIDADES</small>
          </a>

          <nav
            aria-label="Navegación principal"
            className={menuOpen ? 'navigation is-open' : 'navigation'}
          >
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.title}
              </a>
            ))}
          </nav>

          <a href="#oportunidades" className="button button-small header-cta">
            Trabaja con nosotros <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="contenido" data-ready={ready}>
        <section id="inicio" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="small-rule" /> TU PRÓXIMO PASO EMPIEZA AQUÍ
              </span>
              <h1>
                Tu talento.<br />Nuestro equipo.<br />
                <span>Un futuro juntos.</span>
              </h1>
              <p>
                Gestionamos cartera para México y España con un trato humano y responsable.
                Las buenas conversaciones abren oportunidades. Construye tu camino
                en gestión de cobranza con un equipo que cree en el valor de las personas.
              </p>
              <div className="hero-actions">
                <a href="#oportunidades" className="button">
                  Quiero ser parte <ArrowUpRight size={18} />
                </a>
                <a href="#nosotros" className="text-link">
                  Conócenos <ArrowRight size={17} />
                </a>
              </div>
              <div className="hero-note">
                <ShieldCheck size={20} />
                <span>
                  Una gestión responsable.<br />
                  <strong>Un trato siempre humano.</strong>
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="connection-orbit" aria-hidden="true">
                <span /><span /><span />
              </div>
              <div className="photo-frame">
                <img
                  src={teamImage.url}
                  alt="Imagen ilustrativa de una asesora con auriculares en un espacio de trabajo luminoso"
                  fetchPriority="high"
                />
                <span className="photo-caption">
                  PERSONAS QUE CONECTAN. TALENTO QUE CRECE.
                </span>
              </div>
              <div className="floating-note">
                <span className="note-icon"><Headphones size={23} /></span>
                <div>
                  <strong>El siguiente capítulo<br />de tu carrera</strong>
                  <span>Lo construimos contigo.</span>
                </div>
                <ArrowUpRight className="note-arrow" size={21} />
              </div>
              <span className="image-index">01 / EL VALOR DE NUESTRA GENTE</span>
            </div>
          </div>
        </section>

        <div className="values-strip">
          <div className="container values-inner">
            <span><Globe2 /> Visión que conecta</span>
            <span><Headphones /> Gestión de cartera</span>
            <span><HeartHandshake /> Talento humano</span>
            <span><ShieldCheck /> Respeto y responsabilidad</span>
          </div>
        </div>

        <section id="nosotros" className="section about-section">
          <div className="container about-grid">
            <div>
              <span className="eyebrow">SOMOS NEGOCIOS ESTRUCTURALES</span>
              <h2>Detrás de cada gestión,<br />hay <span>personas.</span></h2>
            </div>
            <div className="about-copy">
              <p>
                Somos un call center de cobranza dedicado a la gestión de carteras.
                Nuestro trabajo conecta a las personas a través de la comunicación,
                la escucha y la búsqueda de soluciones.
              </p>
              <h3>Operamos desde Colombia para México y España</h3>
              <p>
                Nuestro equipo en Bogotá gestiona carteras de dos mercados,
                con horarios y procesos adaptados a cada uno.
              </p>
              <a href="#compromiso" className="text-link">
                Conoce nuestro compromiso <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="container purpose-grid">
            <article>
              <Target size={24} />
              <div>
                <span className="mini-label">NUESTRA MISIÓN · PROPUESTA</span>
                <h3>Conectar para encontrar soluciones.</h3>
                <p>
                  Impulsar una gestión de cartera responsable, a través del talento
                  de nuestro equipo y una comunicación cercana.
                </p>
              </div>
            </article>
            <article>
              <Compass size={24} />
              <div>
                <span className="mini-label">NUESTRA VISIÓN · PROPUESTA</span>
                <h3>Crecer con las personas.</h3>
                <p>
                  Construir una organización reconocida por la calidad de su gestión,
                  el desarrollo de su talento y la confianza que inspira.
                </p>
              </div>
            </article>
          </div>
          <div className="container about-extra">
            <h3>Nuestra historia</h3>
            <p>Espacio reservado para el año de fundación, el origen de la empresa y sus principales hitos.</p>
            <h3>Nuestros valores · propuesta</h3>
            <ul className="chip-list">{values.map(v => <li key={v}>{v}</li>)}</ul>
          </div>
        </section>

        <section id="servicios" className="section">
          <div className="container">
            <h2>Soluciones de <span>cobranza.</span></h2>
            <Cards items={services} />
            <p className="editorial-note">Portafolio propuesto, pendiente de confirmación.</p>
          </div>
        </section>

        <section id="proceso" className="section process-section">
          <div className="container">
            <h2>Nuestro <span>proceso.</span></h2>
            <div className="process-grid">
              {methodology.map(([title, text], i) => (
                <article key={title}>
                  <div className="process-top"><span>0{i + 1}</span></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <p className="editorial-note">Metodología propuesta, pendiente de validación.</p>
          </div>
        </section>

        <section id="tecnologia" className="section">
          <div className="container">
            <h2>Tecnología que <span>acompaña.</span></h2>
            <Cards items={tools} />
            <p className="editorial-note">Infraestructura y herramientas por confirmar.</p>
          </div>
        </section>

        <section id="compromiso" className="section commitment-section">
          <div className="container commitment-grid">
            <div className="commitment-symbol">
              <ShieldCheck size={88} strokeWidth={1} />
              <span>CONFIANZA QUE SE CONSTRUYE</span>
            </div>
            <div>
              <span className="eyebrow">NUESTRO COMPROMISO</span>
              <h2>Cobramos con respeto<br />y dentro de la ley</h2>
              <p>
                Cada gestión se hace con trato digno, información veraz y horarios
                permitidos. Tus datos como candidato se tratan conforme a la Ley 1581 de 2012.
              </p>
              <div className="commitment-points">
                <span><Check size={17} /> Comunicación respetuosa</span>
                <span><Check size={17} /> Cuidado de la información</span>
                <span><Check size={17} /> Compromiso con la normativa aplicable</span>
              </div>
              <button className="text-link" onClick={() => setNotice('privacy')}>
                Privacidad y tratamiento de datos <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <section id="clientes" className="section">
          <div className="container">
            <h2>Aliados y <span>sectores.</span></h2>
            <p>Carteras para los mercados de México y España.</p>
            <ul className="chip-list">{sectors.map(v => <li key={v}>{v}</li>)}</ul>
            <p className="editorial-note">
              Sectores de referencia por confirmar. Los nombres y logotipos de aliados
              se publicarán con su autorización.
            </p>
          </div>
        </section>

        <section id="beneficios" className="section benefits-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">MÁS QUE UN LUGAR DE TRABAJO</span>
                <h2>Por qué trabajar<br /><span>con nosotros.</span></h2>
              </div>
              <p>
                Tu desarrollo importa. Esta es la experiencia
                <br className="desktop-break" /> que queremos construir contigo.
              </p>
            </div>

            <div className="benefits-grid">
              {benefits.map(({ icon: Icon, number, title, text }) => (
                <article className="benefit-card" key={number}>
                  <div className="card-top">
                    <span className="benefit-icon">
                      <Icon size={27} strokeWidth={1.6} />
                    </span>
                    <span className="card-number">{number}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="card-line" />
                </article>
              ))}
            </div>
            <p className="editorial-note">
              Propuesta de experiencia laboral. Los beneficios y condiciones específicos
              se informarán en cada convocatoria.
            </p>
          </div>
        </section>

        <section id="oportunidades" className="section opportunities-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">HAY TALENTO. HAY POSIBILIDADES.</span>
                <h2>Tu próximo reto<br />puede empezar <span>aquí.</span></h2>
              </div>
              <p>
                Buscamos personas que sepan escuchar,
                <br className="desktop-break" /> conectar y transformar conversaciones.
              </p>
            </div>

            <article className="role-card">
              <div className="role-icon"><Headphones size={29} strokeWidth={1.5} /></div>
              <div className="role-copy">
                <span className="role-tag">CONOCE EL PERFIL</span>
                <h3>Asesor de cobranza</h3>
                <p>Comunicación, negociación y gestión de cartera.</p>
              </div>
              <div className="role-action">
                <span>Convocatorias por confirmar</span>
                <button className="button button-outline" onClick={() => setNotice('application')}>
                  Me interesa <ArrowUpRight size={18} />
                </button>
              </div>
            </article>

            <Accordion type="single" collapsible className="profile-details">
              <AccordionItem value="profile">
                <AccordionTrigger>¿Qué habilidades aportan valor a este rol?</AccordionTrigger>
                <AccordionContent>
                  <div className="skills-list">
                    {[
                      'Escucha activa y comunicación respetuosa.',
                      'Capacidad de negociación y orientación a soluciones.',
                      'Organización y seguimiento de las gestiones.',
                      'Disposición para aprender y trabajar en equipo.',
                    ].map(skill => (
                      <p key={skill}><Check size={17} />{skill}</p>
                    ))}
                  </div>
                  <p className="editorial-note">
                    Perfil orientativo. Experiencia, horarios, remuneración y modalidad
                    se confirmarán en la convocatoria oficial.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        <section id="seleccion" className="section selection-section">
          <div className="container">
            <span className="eyebrow">UN CAMINO CLARO, DESDE EL INICIO</span>
            <h2>Así es el proceso<br />de <span>selección.</span></h2>
            <div className="process-grid">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <article key={title}>
                  <div className="process-top">
                    <span>0{i + 1}</span><Icon size={23} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <p className="editorial-note">
              Proceso previsto para las convocatorias oficiales.
              La recepción de postulaciones aún no está habilitada.
            </p>
          </div>
        </section>

        <section className="final-section">
          <div className="container final-inner">
            <div>
              <span className="eyebrow">TU HISTORIA TODAVÍA TIENE MUCHO POR CONTAR</span>
              <h2>¿Listo para <span>empezar?</span></h2>
            </div>
            <button className="button button-light" onClick={() => setNotice('application')}>
              Quiero ser parte <ArrowUpRight size={19} />
            </button>
          </div>
        </section>
        <section id="contacto" className="section">
          <div className="container about-grid">
            <div>
              <h2>Hablemos de <span>tu cartera.</span></h2>
              <p>Operación en Bogotá, Colombia. Correo y teléfono por confirmar.</p>
            </div>
            <form className="contact-form" onSubmit={e => e.preventDefault()}>
              <p id="form-status">El formulario aún no está habilitado; no se envía ni guarda información.</p>
              <fieldset disabled aria-describedby="form-status">
              <label>Nombre<input name="nombre" type="text" /></label>
              <label>Empresa<input name="empresa" type="text" /></label>
              <label>Correo<input name="correo" type="email" /></label>
              <label>Mensaje<textarea name="mensaje" rows={4} /></label>
              <button type="submit" className="button">Enviar mensaje</button>
              </fieldset>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a className="footer-name" href="#inicio">
                Negocios Estructurales<span>.</span>
              </a>
              <p>Personas que conectan. Talento que crece.</p>
            </div>
            <nav aria-label="Navegación del pie de página">
              <a href="#nosotros">Nosotros</a>
              <a href="#oportunidades">Trabaja con nosotros</a>
              <a href="#contacto">Contacto</a>
              <button onClick={() => setNotice('privacy')}>Privacidad</button>
            </nav>
            <a className="back-top" href="#inicio" aria-label="Volver al inicio">
              <ArrowUpRight size={22} />
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Negocios Estructurales S.A.S.</span>
            <span>Propuesta visual · Contenido corporativo en revisión</span>
          </div>
        </div>
      </footer>

      <Dialog
        open={notice !== null}
        onOpenChange={open => { if (!open) setNotice(null); }}
      >
        <DialogContent className="notice-dialog">
          <span className="benefit-icon">
            {notice === 'application' ? <Headphones size={27} /> : <ShieldCheck size={27} />}
          </span>
          <DialogTitle>
            {notice === 'application'
              ? 'Tu próximo paso, con información clara.'
              : 'Tu información merece cuidado.'}
          </DialogTitle>
          <DialogDescription>
            {notice === 'application'
              ? 'Estamos preparando este espacio para las convocatorias oficiales. Aquí se publicarán las vacantes, sus condiciones y el canal de postulación cuando el equipo de selección los confirme. Por ahora no recibimos hojas de vida ni datos personales.'
              : 'La política oficial de privacidad y los canales de atención se incorporarán cuando la empresa los facilite. Esta primera propuesta visual no recoge ni envía datos de aspirantes.'}
          </DialogDescription>
          <button className="button" onClick={() => setNotice(null)}>
            Entendido <ChevronRight size={17} />
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}