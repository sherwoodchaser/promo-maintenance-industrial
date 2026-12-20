import Image from "next/image";
import { company, links, phoneLink, registration } from "./company";
import Header from "./header";
import Hero from "./hero";
import { Arrow, Stripes, WhatsApp } from "./icons";

const services = [
  {
    title: "Automatisme industriel",
    description: "Installation et mise en service de machines, programmation d’automates et automatisation de lignes de production.",
    image: "automatisme",
    alt: "Automates programmables dans une armoire de commande",
    position: "object-[94%_center]",
  },
  {
    title: "Mécanique industrielle",
    description: "Maintenance de vos machines et fabrication de pièces mécaniques sur mesure pour vos équipements.",
    image: "usinage",
    alt: "Usinage d’une pièce cylindrique en acier sur un tour",
    position: "object-[90%_center]",
  },
  {
    title: "Hydraulique",
    description: "Installation, entretien et dépannage de circuits hydrauliques, de vérins et de flexibles.",
    image: "hydraulique",
    alt: "Manomètre et flexibles montés sur un bloc hydraulique",
    position: "object-center",
  },
  {
    title: "Carrosserie et hayons",
    description: "Fabrication de carrosseries de camions et de hayons élévateurs hydrauliques pour le chargement de marchandises.",
    image: "carrosserie",
    alt: "Camion équipé d’un hayon élévateur hydraulique",
    position: "object-center",
  },
];

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="wrap section-space">
      <p className="eyebrow text-accent"><Stripes />Nos services</p>
      <h2 id="services-title" className="section-title">Nos domaines d’expertise</h2>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-[1.5vw] 2xl:gap-x-6">
        {services.map((service) => (
          <article key={service.image} className="group">
            <div className="relative aspect-[1.52] overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={"/images/" + service.image + ".webp"}
                alt={service.alt}
                fill
                unoptimized
                className={"object-cover transition-transform duration-700 ease-out group-hover:scale-105 " + service.position}
              />
            </div>
            <h3 className="mt-5 text-[21px] leading-tight font-bold tracking-[-0.035em] lg:text-[clamp(18px,1.48vw,23px)]">{service.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Supplies() {
  return (
    <section id="fournitures" aria-labelledby="parts-title" className="bg-mist">
      <div className="wrap section-space grid items-center gap-9 md:grid-cols-2 lg:gap-[7%]">
        <Image
          src="/images/fournitures.webp"
          alt="Moteur, roulement, pignon, raccord, contacteur et vérin pneumatique"
          width={1280}
          height={853}
          unoptimized
          className="w-full rounded-lg max-md:order-last"
        />
        <div>
          <p className="eyebrow text-accent"><Stripes />Pièces et composants</p>
          <h2 id="parts-title" className="section-title">Fournitures industrielles</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 font-semibold tracking-tight lg:text-lg">
            {["Électricité", "Mécanique", "Pneumatique", "Hydraulique"].map((family) => (
              <li key={family} className="flex items-center gap-2.5 before:h-[2px] before:w-3 before:bg-accent">{family}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-[48ch] leading-relaxed text-secondary">
            Envoyez-nous la référence ou une photo de votre pièce sur WhatsApp pour connaître son prix et sa disponibilité.
          </p>
          <a href={links.parts} target="_blank" rel="noreferrer" className="btn btn-dark mt-7"><WhatsApp />Rechercher une pièce</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="wrap">
        <div className="grid gap-10 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:pt-20 lg:pb-16">
          <div className="sm:max-lg:col-span-2">
            <p className="eyebrow"><Stripes />Contact</p>
            <h2 className="section-title">Parlons de votre projet</h2>
            <a href={links.quote} target="_blank" rel="noreferrer" className="btn btn-red mt-6">
              Demander un devis <Arrow className="size-5 -rotate-45" />
            </a>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Téléphone</h3>
            <ul className="grid gap-2.5 text-white/80 tabular-nums">
              {[company.mobile, company.secondMobile, company.landline].map((phone) => (
                <li key={phone}>
                  <a href={phoneLink(phone)} className="contact-link">{phone}</a>
                  <span className="ml-3 text-xs text-white/60">{phone === company.landline ? "Fixe" : "Mobile"}</span>
                </li>
              ))}
              <li>
                <a href={links.whatsapp} target="_blank" rel="noreferrer" className="contact-link mt-1 inline-flex items-center gap-2">
                  <WhatsApp className="size-[19px]" />WhatsApp
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">{company.name}</h3>
            <address className="max-w-[32ch] leading-relaxed text-white/80 not-italic">
              <a href={links.directions} target="_blank" rel="noreferrer" className="contact-link">{company.address}, Maroc <Arrow className="inline size-4 -rotate-45" /></a>
              <a href={"mailto:" + company.email} className="contact-link mt-3 block break-all">{company.email}</a>
            </address>
          </div>
        </div>
        <div className="flex flex-col gap-5 border-t border-white/20 py-7 text-[13px] text-white/70 xl:flex-row xl:items-center xl:justify-between">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <dl className="flex flex-wrap gap-x-6 gap-y-2">
            {Object.entries(registration).map(([name, number]) => (
              <div key={name} className="flex gap-1.5">
                <dt className="font-semibold text-white/90">{name}</dt>
                <dd>{number}</dd>
              </div>
            ))}
          </dl>
          <a href="#accueil" className="contact-link flex w-fit items-center gap-2">Haut de page <Arrow className="size-4 -rotate-90" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-40 focus:bg-white focus:p-4" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <Services />
        <Supplies />
      </main>
      <Footer />
    </>
  );
}
