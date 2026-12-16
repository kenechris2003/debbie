"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const e = "transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]";

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col"
      style={{ background: "var(--cream)" }}
    >
      {/* ── Layout: left text / right photo ── */}
      <div className="flex flex-col lg:flex-row min-h-[100dvh]">

        {/* Left: text panel */}
        <div
          className="relative z-10 flex flex-col px-6 sm:px-10 lg:px-16 lg:w-[52%]"
          style={{ paddingTop: "clamp(90px, 18vh, 160px)", paddingBottom: "clamp(60px, 10vh, 120px)", minHeight: "calc(100dvh - 0px)" }}
        >

          {/* Eyebrow */}
          <div
            className={`${e} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms" }}
          >
            <span
              className="inline-block text-[10px] uppercase tracking-[0.22em] font-medium mb-6"
              style={{ color: "var(--maroon)" }}
            >
              Brand &amp; Content Marketing Strategist
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`${e} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "180ms", fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
          >
            <span className="block text-[clamp(2.4rem,3.8vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              I turn ideas
            </span>
            <span className="block text-[clamp(2.4rem,3.8vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              into brands people
            </span>
            <span className="block text-[clamp(2.4rem,3.8vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              connect with.
            </span>
          </h1>

          {/* Sub-copy */}
          <p
            className={`mt-5 text-base leading-relaxed max-w-sm ${e} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ color: "var(--ink-soft)", transitionDelay: "280ms" }}
          >
            Strategic marketing, thoughtful storytelling and content that moves businesses forward.
          </p>

          {/* CTAs */}
          <div
            className={`mt-8 flex flex-wrap gap-3 ${e} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "360ms" }}
          >
            <a
              href="#selected-work"
              className="group flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]"
              style={{ background: "var(--maroon)", color: "var(--cream)", boxShadow: "0 4px 20px rgba(92,26,36,0.22)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon-light)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon)")}
            >
              Explore My Work
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2.5 10.5L10.5 2.5M10.5 2.5H4M10.5 2.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="/cv.pdf"
              className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]"
              style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline-mid)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--cream-deep)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              Download CV
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M6.5 2v7M4 6.5l2.5 2.5L9 6.5M2 11h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right: full-bleed photo */}
        <div
          className={`relative lg:w-[48%] ${e} ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"}`}
          style={{ transitionDelay: "200ms", minHeight: "calc(100dvh - 0px)" }}
        >
          {/* Photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/deborah.jpg"
            alt="Deborah Ifeoluwa"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center top" }}
          />
          {/* Gradient fade into cream on the left edge (desktop only) */}
          <div
            className="absolute inset-y-0 left-0 w-24 hidden lg:block"
            style={{ background: "linear-gradient(to right, var(--cream), transparent)" }}
          />
          {/* Circular crop accent behind head — purely decorative */}
          <div
            className="absolute top-[8%] right-[10%] w-[55%] hidden lg:block"
            style={{ aspectRatio: "1", borderRadius: "50%", background: "rgba(92,26,36,0.08)", zIndex: 0 }}
          />
        </div>
      </div>

      {/* Stats strip */}
      <div
        className="relative z-10 w-full"
        style={{ background: "var(--cream-deep)", borderTop: "1px solid var(--hairline-mid)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "03+", label: "Years Experience" },
            { value: "07+", label: "Industries Served" },
            { value: "04",  label: "Global Markets" },
            { value: null, label: "Trusted by forward-thinking brands and organisations." },
          ].map((s, i) => (
            <div
              key={i}
              className={`flex flex-col gap-1 ${i < 3 ? "border-r border-[var(--hairline-mid)] pr-4" : ""}`}
            >
              {s.value ? (
                <>
                  <span
                    className="text-3xl font-normal leading-none tracking-tight"
                    style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
                  >
                    {s.value}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em]" style={{ color: "var(--ink-muted)" }}>
                    {s.label}
                  </span>
                </>
              ) : (
                <span className="text-sm leading-snug" style={{ color: "var(--ink-soft)" }}>
                  {s.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
