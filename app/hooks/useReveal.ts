"use client";

import { useEffect, useRef } from "react";

/**
 * Wires up IntersectionObserver on every [data-reveal] element
 * inside the ref'd container (or document if no ref given).
 * When an element enters the viewport it gets [data-visible],
 * which triggers the CSS entrance animation in globals.css.
 */
export function useReveal(threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = containerRef.current ?? document;
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "");
            observer.unobserve(entry.target); // fire once
          }
        });
      },
      { threshold }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold]);

  return containerRef;
}
