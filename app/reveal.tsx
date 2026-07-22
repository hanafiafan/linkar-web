"use client";

import { useEffect } from "react";

/**
 * Adds `.in` to every [data-reveal] element as it scrolls into view.
 * No wrapper DOM — keeps grid/flex layouts intact.
 * ponytail: single global observer; if bundle fails after the inline
 * ready-script ran, content stays hidden — acceptable for JS-on users.
 */
export default function RevealInit() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)")
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return null;
}
