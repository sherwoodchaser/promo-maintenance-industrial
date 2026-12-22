"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const items = document.querySelectorAll<HTMLElement>(".feature-card, .supply-family, .reference");
    const nextStart = new Map<Element, number>();
    const observer = new IntersectionObserver((entries) => {
      // The supplies photo moves below the categories on narrow screens.
      entries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          if (entry.boundingClientRect.top > 0) item.dataset.reveal = "pending";
          continue;
        }

        observer.unobserve(item);
        // Leave content already in view on page load or an anchor visit untouched.
        if (item.dataset.reveal !== "pending") continue;

        const group = item.closest("section")!;
        const start = Math.max(entry.time, nextStart.get(group) ?? 0);
        nextStart.set(group, start + (item.matches(".feature-card") ? 90 : 45));
        item.style.setProperty("--reveal-delay", `${start - entry.time}ms`);
        item.dataset.reveal = "visible";
      }
    }, { rootMargin: "0px 0px -48px" });

    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      items.forEach((item) => {
        delete item.dataset.reveal;
        item.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
