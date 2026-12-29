import { Header } from "@/components/layout/header";
import { Hero } from "@/components/home/hero";
import { Jobs } from "@/components/home/jobs";
import { ApplyForm } from "@/components/forms/apply-form";
import { FlyIn } from "@/components/motion/fly-in";
import { Stats, Benefits, Testimonials, Process, Operation, Compliance, FinalCta, Footer } from "@/components/home/home-sections";
// Services, Methodology, Technology y Clients quedan disponibles para una futura página de empresas.
import { About, Contact } from "@/components/home/institutional";
import { VACANTES } from "@/lib/data";

const jsonLd = VACANTES.map((v) => ({
  "@context": "https://schema.org", "@type": "JobPosting", title: v.titulo,
  description: `${v.descripcion} Modalidad ${v.modalidad.toLowerCase()} en Bogotá.`,
  datePosted: "2026-12-16", employmentType: "FULL_TIME",
  hiringOrganization: { "@type": "Organization", name: "Negocios Estructurales S.A.S" },
  jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" } },
  ...(v.salario && { baseSalary: { "@type": "MonetaryAmount", currency: "COP", value: { "@type": "QuantitativeValue", minValue: v.salario.min, maxValue: v.salario.max, unitText: "MONTH" } } }),
}));

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero /><Stats />
        <div id="nosotros"><Operation /><About /></div>
        <Compliance />
        <Benefits /><Jobs /><Testimonials /><Process />
        <section id="postular" className="editorial-section"><FlyIn from="left" className="wrap grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div><span className="eyebrow">TU POSTULACIÓN</span><h2>Postúlate <span>hoy.</span></h2><p className="mt-4 max-w-[48ch] text-xl text-muted">Déjanos tus datos y Talento Humano revisará tu perfil.</p></div>
          <ApplyForm />
        </FlyIn></section>
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
