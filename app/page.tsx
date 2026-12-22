import Image from "next/image";
import { company, links, phoneLink, registration } from "./company";
import Header from "./header";
import Hero from "./hero";
import { Arrow, Stripes, WhatsApp } from "./icons";
import ScrollReveal from "./scroll-reveal";

const services = [
  {
    title: "Maintenance et automatisme",
    description: "Installation, entretien préventif et dépannage des machines. Programmation et optimisation des automatismes.",
    image: "automatisme",
    alt: "Automates programmables dans une armoire de commande",
    position: "object-[94%_center]",
  },
  {
    title: "Fabrication mécanique",
    description: "Usinage et adaptation de pièces, chaudronnerie et construction métallique sur mesure.",
    image: "usinage",
    alt: "Usinage d’une pièce cylindrique en acier sur un tour",
    position: "object-[90%_center]",
  },
  {
    title: "Hydraulique",
    description: "Montage, contrôle et remise en état des circuits et composants hydrauliques.",
    image: "hydraulique",
    alt: "Manomètre et flexibles montés sur un bloc hydraulique",
    position: "object-center",
  },
  {
    title: "Carrosserie et hayons",
    description: "Fabrication de carrosseries industrielles et de hayons élévateurs hydrauliques pour camions.",
    image: "carrosserie",
    alt: "Camion équipé d’un hayon élévateur hydraulique",
    position: "object-center",
  },
  {
    title: "Installation des fluides et tuyauterie",
    description: "Pose de réseaux de tuyauterie industrielle conformes aux exigences de sécurité et de performance.",
    image: "tuyauterie",
    alt: "Réseau de tuyauterie en acier inoxydable avec vanne à volant",
    position: "object-center",
  },
  {
    title: "Fournitures industrielles",
    description: "Pièces détachées, consommables techniques et équipements pour limiter les arrêts de production.",
    image: "pieces-detachees",
    alt: "Roulements, pignons et raccords sur des rayonnages industriels",
    position: "object-center",
  },
];

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="wrap section-space">
      <p className="eyebrow text-accent"><Stripes />Nos services</p>
      <h2 id="services-title" className="section-title">Nos domaines d’expertise</h2>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-x-[1.5vw] 2xl:gap-x-6">
        {services.map((service) => (
          <article key={service.image} className="feature-card sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0">
            <div className="card-photo relative aspect-[1.52] bg-slate-100">
              <Image
                src={"/images/" + service.image + ".webp"}
                alt={service.alt}
                fill
                unoptimized
                className={"object-cover " + service.position}
              />
            </div>
            <h3 className="mt-5 text-[21px] leading-tight font-bold tracking-[-0.035em] text-balance lg:text-[clamp(18px,1.48vw,23px)]">{service.title}</h3>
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
        <div className="feature-card max-md:order-last">
          <div className="card-photo">
            <Image
              src="/images/fournitures.webp"
              alt="Moteur, roulement, pignon, raccord, contacteur et vérin pneumatique"
              width={1280}
              height={853}
              unoptimized
              className="w-full"
            />
          </div>
        </div>
        <div>
          <p className="eyebrow text-accent"><Stripes />Pièces et composants</p>
          <h2 id="parts-title" className="section-title">Fournitures industrielles</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 font-semibold tracking-tight lg:text-lg">
            {["Électricité", "Mécanique", "Pneumatique", "Hydraulique"].map((family) => (
              <li key={family} className="supply-family flex items-center gap-2.5 before:h-[2px] before:w-3 before:bg-accent">
                <span>{family}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[48ch] leading-relaxed text-secondary">
            Pour limiter vos arrêts de production, PMI vous approvisionne en pièces détachées, consommables techniques et équipements.
          </p>
          <a href={links.parts} target="_blank" rel="noreferrer" className="btn btn-dark mt-7"><WhatsApp />Rechercher une pièce</a>
        </div>
      </div>
    </section>
  );
}

const references = [
  { id: "ocp", name: "OCP", width: 72 },
  { id: "novatis", name: "Novatis", width: 100 },
  { id: "maghreb-oxygene", name: "Maghreb Oxygène", width: 96 },
  { id: "mondelez", name: "Mondelēz International", width: 154, wide: true },
  { id: "bolton-food", name: "Bolton Food", width: 158, wide: true },
  { id: "skf", name: "SKF", width: 72 },
  { id: "isabel", name: "Isabel", width: 110 },
  { id: "flosit", name: "Flosit – SOL Group", width: 132 },
  { id: "sadagroup", name: "Sadagroup Holding", width: 178, wide: true },
  { id: "cosarno", name: "Société Nouvelle Cosarno", width: 146, wide: true },
  { id: "prefa-maroc", name: "Préfa Maroc", width: 141 },
  { id: "marostone", name: "Marostone", width: 78 },
  { id: "casa-fibre", name: "Casa Fibre – Famacolor Company", width: 134 },
];

function References() {
  return (
    <section id="references" aria-labelledby="references-title" className="wrap section-space">
      <p className="eyebrow text-accent"><Stripes />Nos références</p>
      <h2 id="references-title" className="section-title">Ils nous ont fait confiance</h2>
      <ul className="mt-10 flex flex-wrap justify-center gap-y-8 sm:mt-12 sm:gap-y-10 lg:gap-y-12">
        {references.map(({ id, name, width, wide }) => (
          <li key={id} className={`reference flex items-center justify-center ${wide ? "w-1/2" : "w-1/3"}`}>
            <span className="relative block h-full max-w-[82%]" style={{ width }}>
              <Image src={`/images/references/${id}.webp`} alt={name} fill unoptimized className="object-contain" />
            </span>
          </li>
        ))}
      </ul>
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
        <References />
        <ScrollReveal />
      </main>
      <Footer />
    </>
  );
}
