"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { company, links } from "./company";
import { Arrow, Stripes, WhatsApp } from "./icons";

const slides = [
  {
    image: "soudage",
    title: ["Maintenance", "industrielle"],
    description: "Depuis 2018, PMI installe et modernise vos machines et fournit pièces et consommables pour limiter les arrêts de production.",
  },
  {
    image: "automatisme",
    title: ["Automatisme", "industriel"],
    description: "Nos équipes préviennent et diagnostiquent les pannes, optimisent vos automatismes et réparent vos circuits hydrauliques.",
  },
  {
    image: "usinage",
    title: ["Fabrication", "mécanique"],
    description: "Nous usinons et adaptons vos pièces et réalisons vos travaux de chaudronnerie, de carrosserie et de tuyauterie industrielle.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];

  function move(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section
      id="accueil"
      aria-label={`Activités de ${company.name}`}
      aria-roledescription="carrousel"
      className="relative isolate overflow-hidden bg-ink text-white [touch-action:pan-y_pinch-zoom]"
      onTouchStart={({ touches }) => {
        touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={({ changedTouches }) => {
        if (!touch.current) return;
        const dx = changedTouches[0].clientX - touch.current.x;
        const dy = changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      {slides.map(({ image }, i) => (
        <div key={image} className="hero-photo absolute inset-0 -z-20" data-active={index === i}>
          <Image
            src={"/images/" + image + ".webp"}
            alt=""
            fill
            preload={i === 0}
            unoptimized
            className="object-cover"
          />
        </div>
      ))}
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className="wrap hero-content flex flex-col">
        <div className="my-auto">
          <p className="hero-enter flex items-center gap-2.5 sm:gap-3.5 max-lg:drop-shadow-[0_1px_3px_#030a12d9]">
            <Image
              src="/images/pmi.png"
              alt=""
              width={96}
              height={123}
              loading="eager"
              unoptimized
              className="hero-logo shrink-0"
            />
            <span className="flex flex-col items-start gap-1">
              <span className="hero-brand">{company.name}</span>
              <span className="flex items-center gap-2 text-[10px] font-semibold tracking-[.14em] text-white/85 uppercase sm:text-[11px] [&>svg]:h-2.5 [&>svg]:w-5">
                <Stripes />Berrechid, Maroc
              </span>
            </span>
          </p>
          <div aria-live="polite" aria-atomic="true">
            <div key={slide.image} className="hero-enter">
              <h1 className="hero-title">
                {slide.title[0]}<br />{slide.title[1]}<span className="text-accent">.</span>
              </h1>
              <p className="hero-description text-white/90">{slide.description}</p>
            </div>
          </div>
          <div className="hero-enter mt-8 flex items-center gap-3 sm:gap-4">
            <a className="btn btn-red" href="#services">Nos services <Arrow className="size-5 rotate-90" /></a>
            <a className="btn btn-outline" href={links.whatsapp} target="_blank" rel="noreferrer">
              <WhatsApp /> WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-controls flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm font-semibold tabular-nums" aria-hidden="true">
            0{index + 1}
            <span className="h-[2px] w-[clamp(76px,28vw,112px)] bg-white/35 sm:w-36">
              <span className="block h-full bg-accent transition-[width] duration-500" style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
            </span>
            <span className="text-white/70">0{slides.length}</span>
          </div>
          <div className="flex gap-2.5">
            <button type="button" className="circle-button" aria-label="Activité précédente" onClick={() => move(-1)}>
              <Arrow className="size-[21px] rotate-180" />
            </button>
            <button type="button" className="circle-button" aria-label="Activité suivante" onClick={() => move(1)}>
              <Arrow className="size-[21px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
