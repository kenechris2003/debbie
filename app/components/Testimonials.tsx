"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote: "Deborah's strategic approach and creative execution helped us achieve a 22% increase in visibility. Her work is outstanding!",
    name: "Head of Communications",
    org: "True Women Foundation",
  },
  {
    quote: "Deborah has transformed our social media presence and brought our brand to life in a way we hadn't imagined. Her creativity and dedication have truly elevated our digital presence.",
    name: "Brand Owner",
    org: "Client",
  },
  {
    quote: "Working with Deborah to revamp my LinkedIn profile was transformative. She didn't just update my page — she created an authentic presence that truly reflects who I am. I've noticed an increase in meaningful connections and new opportunities.",
    name: "Dorcas Damilola",
    org: "Virtual Assistant",
  },
  {
    quote: "Deborah was such a valuable hire for True Women Foundation. She took ownership of our social media and brought consistency and creativity we truly needed. We've seen growth not just online, but in how our community engages with us.",
    name: "Blossom",
    org: "CEO, True Women Foundation",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-visible", ""); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-20 lg:py-28"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 items-start">

          {/* Left label */}
          <div data-reveal>
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium" style={{ color: "var(--maroon)" }}>
              Testimonials
            </span>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3rem)] font-normal leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
            >
              What Clients Say
            </h2>
          </div>

          {/* Right: carousel */}
          <div data-reveal data-delay="2" className="flex flex-col gap-6">
            {/* Quote */}
            <div className="relative min-h-[140px]">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? "translateX(0)" : i < active ? "translateX(-16px)" : "translateX(16px)",
                    pointerEvents: i === active ? "auto" : "none",
                  }}
                >
                  {/* Large opening quote */}
                  <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="mb-4" style={{ color: "var(--maroon)", opacity: 0.4 }}>
                    <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0L16 3.2C11.2 4.8 8.8 7.2 8.8 10.4H14.4V24H0ZM17.6 24V14.4C17.6 6.4 22.4 1.6 32 0L33.6 3.2C28.8 4.8 26.4 7.2 26.4 10.4H32V24H17.6Z" fill="currentColor"/>
                  </svg>
                  <p
                    className="text-base leading-relaxed"
                    style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink-soft)", fontStyle: "italic" }}
                  >
                    {t.quote}
                  </p>
                  <div className="mt-4">
                    <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>— {t.name}</span>
                    <span className="text-sm ml-1" style={{ color: "var(--maroon)" }}>{t.org}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mt-16">
              {/* Dots */}
              <div className="flex items-center gap-2 flex-1">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === active ? "24px" : "8px",
                      height: "8px",
                      background: i === active ? "var(--maroon)" : "var(--hairline-mid)",
                    }}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 active:scale-[0.95]"
                  style={{ border: "1px solid var(--hairline-mid)", color: "var(--ink)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--maroon)"; (e.currentTarget as HTMLElement).style.color = "var(--maroon)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--hairline-mid)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
                  aria-label="Previous testimonial"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 active:scale-[0.95]"
                  style={{ border: "1px solid var(--hairline-mid)", color: "var(--ink)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--maroon)"; (e.currentTarget as HTMLElement).style.color = "var(--maroon)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--hairline-mid)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
                  aria-label="Next testimonial"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
