"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  {
    quote:
      "Deborah has transformed our social media presence and brought our brand to life in a way we hadn't imagined. Her creativity and dedication have truly elevated our digital presence. I highly recommend her to any brand looking for visibility.",
    name: "Client",
    role: "Brand Owner",
    initial: "C",
  },
  {
    quote:
      "Deborah was such a valuable hire for True Women Foundation. She took ownership of our social media and brought a level of consistency and creativity we truly needed. We've seen growth not just in our online presence, but in how our community engages with us.",
    name: "Blossom",
    role: "CEO, True Women Foundation",
    initial: "B",
  },
  {
    quote:
      "Working with Deborah to revamp my LinkedIn profile was transformative. She didn't just update my page — she created an authentic presence that truly reflects who I am. Since the revamp, I've noticed an increase in meaningful connections and new opportunities.",
    name: "Dorcas Damilola",
    role: "Virtual Assistant",
    initial: "D",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const targets = section.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative px-6 sm:px-10 lg:px-16"
      style={{
        paddingTop: "var(--section-y)",
        paddingBottom: "var(--section-y)",
        background: "var(--cream)",
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20" data-reveal>
          <span
            className="inline-block mb-4 rounded-full px-3.5 py-1.5
              text-[10px] uppercase tracking-[0.2em] font-medium"
            style={{
              background: "var(--cream-deep)",
              color: "var(--maroon)",
              border: "1px solid var(--hairline-mid)",
            }}
          >
            Testimonials
          </span>
          <h2
            className="text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
          >
            What clients
            <br />
            <em style={{ color: "var(--maroon)" }}>say.</em>
          </h2>
        </div>

        {/* Quotes — masonry-style stagger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-reveal
              data-delay={String(i + 1) as "1" | "2" | "3"}
              className="relative p-1.5 rounded-[2rem]"
              style={{
                background: "var(--cream-deep)",
                border: "1px solid var(--hairline-mid)",
                transform: i === 1 ? "translateY(2rem)" : "none",
              }}
            >
              {/* Inner core */}
              <div
                className="flex flex-col gap-6 p-8 rounded-[calc(2rem-0.375rem)]"
                style={{
                  background: "var(--cream)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.9)",
                  minHeight: "320px",
                }}
              >
                {/* Large decorative quote mark */}
                <span
                  className="text-[6rem] leading-none font-normal select-none"
                  style={{
                    fontFamily: "var(--font-dm-serif)",
                    color: "var(--cream-deep)",
                    lineHeight: "0.6",
                    marginBottom: "-1rem",
                  }}
                >
                  &ldquo;
                </span>

                <p
                  className="text-base leading-relaxed flex-1 italic"
                  style={{
                    fontFamily: "var(--font-dm-serif)",
                    color: "var(--ink-soft)",
                    fontSize: "1.0625rem",
                  }}
                >
                  {t.quote}
                </p>

                {/* Attribution */}
                <div
                  className="flex items-center gap-3 pt-4"
                  style={{ borderTop: "1px solid var(--hairline)" }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0"
                    style={{
                      background: "var(--maroon)",
                      color: "var(--cream)",
                      fontFamily: "var(--font-dm-serif)",
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--ink)" }}
                    >
                      {t.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
