"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brandLines, company, links, phoneLink } from "./company";
import { Arrow, Phone } from "./icons";

const navigation = [
  { id: "accueil", name: "Accueil" },
  { id: "services", name: "Nos services" },
  { id: "fournitures", name: "Fournitures" },
  { id: "references", name: "Références" },
  { id: "contact", name: "Contact" },
];

export default function Header() {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState("accueil");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)!);
    const header = document.querySelector("header")!;

    function trackSection() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (bottom) {
        // On tall screens the last two links can lead to the same scroll position.
        const target = sections.find((section) => "#" + section.id === location.hash);
        const visible = target && target.getBoundingClientRect().top >= header.offsetHeight - 2;
        setActive(visible ? target.id : "contact");
        return;
      }
      const threshold = Math.max(header.offsetHeight + 1, window.innerHeight * 0.32);
      const current = sections.filter((section) => section.getBoundingClientRect().top <= threshold);
      setActive(current.at(-1)?.id ?? "accueil");
    }
    trackSection();
    window.addEventListener("hashchange", trackSection);
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("hashchange", trackSection);
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  function menuLinks() {
    return navigation.map(({ id, name }) => (
      <a
        key={id}
        href={"#" + id}
        aria-current={active === id ? "location" : undefined}
        onClick={() => setOpened(false)}
        className="nav-link"
      >
        {name}
      </a>
    ));
  }

  return (
    <header
      className="sticky top-0 z-20 bg-white shadow-[0_1px_0_#1018280f]"
      onKeyDown={(event) => {
        if (opened && event.key === "Escape") {
          setOpened(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpened(false);
      }}
    >
      <div className="wrap flex h-(--header-height) items-center justify-between gap-3">
        <a href="#accueil" onClick={() => setOpened(false)} className="flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label={company.name + " — Accueil"}>
          <Image src="/images/pmi.png" alt="PMI" width={96} height={123} unoptimized className="w-8 [clip-path:inset(0_0_0_1px)] sm:w-10 lg:w-[44px]" />
          <span className="brand font-[780]">
            {brandLines[0]}{" "}
            <span className="block text-accent">{brandLines[1]}</span>
          </span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-[clamp(22px,2.45vw,42px)] lg:flex">
          {menuLinks()}
        </nav>
        <div className="flex items-center gap-3 sm:gap-5 xl:gap-7">
          <a href={phoneLink(company.mobile)} className="hidden items-center gap-2 text-[15px] font-semibold tracking-tight whitespace-nowrap transition-colors hover:text-accent md:flex lg:hidden xl:flex">
            <Phone className="size-[18px] text-accent" />
            {company.mobile}
          </a>
          <a className="btn btn-red header-quote" href={links.quote} aria-label="Demander un devis sur WhatsApp" target="_blank" rel="noreferrer" onClick={() => setOpened(false)}>
            <span className="hidden sm:inline">Demander un devis</span>
            <span className="sm:hidden">Devis</span>
            <Arrow className="size-[18px] -rotate-45" />
          </a>
          <button
            ref={toggle}
            type="button"
            className="-mr-2 grid size-10 place-content-center lg:hidden"
            aria-expanded={opened}
            aria-controls="menu-mobile"
            aria-label={opened ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpened(!opened)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d={opened ? "M5 5l14 14M5 19 19 5" : "M2 5.5h20M2 12h20M2 18.5h20"} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="menu-mobile" aria-label="Navigation mobile" hidden={!opened} className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-slate-100 bg-white shadow-xl lg:hidden">
        <div className="wrap flex flex-col items-start py-5">
          {menuLinks()}
          <a className="mt-4 flex w-full items-center gap-3 border-t border-slate-200 pt-5 pb-2 font-semibold" href={phoneLink(company.mobile)} onClick={() => setOpened(false)}>
            <Phone className="size-5 text-accent" /> {company.mobile}
          </a>
        </div>
      </nav>
    </header>
  );
}
