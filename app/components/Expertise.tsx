"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 8h20M4 14h14M4 20h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="22" cy="20" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M22 18v2l1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Social Media Management",
    sub: "Plan. Engage. Grow.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22l4-4 4 4 4-8 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 6h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Content Marketing",
    sub: "Create. Inspire. Convert.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="16" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="4" y="16" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M20 20h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 24h8M20 16v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Brand Strategy",
    sub: "Position. Differentiate. Thrive.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="20" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="14" cy="20" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 6v8M10 14l4 6M20 14l-4 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Community Building",
    sub: "Connect. Build Loyalty. Grow Together.",
  },
];

export default function Expertise() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-visible", ""); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="expertise"
      ref={ref}
      className="py-20 lg:py-28"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Two-column: left label, right cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 lg:gap-16 items-start">

          {/* Left */}
          <div data-reveal>
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium" style={{ color: "var(--maroon)" }}>
              What I Do
            </span>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3rem)] font-normal leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
            >
              Marketing solutions that drive growth.
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              I help businesses build strong brands, engage their audiences and achieve measurable results through:
            </p>
            <a
              href="#selected-work"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--maroon)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.7")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
            >
              Learn more about my services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right: 2x2 on mobile, 4-col on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <div
                key={s.title}
                data-reveal
                data-delay={String(i + 1) as "1" | "2" | "3" | "4"}
                className="flex flex-col gap-4 p-5 rounded-2xl border transition-all duration-300 cursor-default group"
                style={{
                  background: "var(--cream)",
                  borderColor: "var(--hairline-mid)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--maroon)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(92,26,36,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--hairline-mid)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div style={{ color: "var(--maroon)" }}>{s.icon}</div>
                <div>
                  <div
                    className="text-sm font-semibold leading-snug"
                    style={{ color: "var(--ink)" }}
                  >
                    {s.title}
                  </div>
                  <div
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {s.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
