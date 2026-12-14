"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Magnetic button hook ───────────────────────────────────── */
function useMagnetic(strength = 0.35) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const onLeave = () => {
      el.style.transform = "translate(0, 0)";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return ref;
}

/* ─── Photo with fallback ───────────────────────────────────── */
function PhotoFrame() {
  const [errored, setErrored] = useState(false);

  useEffect(() => { setErrored(false); }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/deborah.jpg"
        alt="Deborah Ifeoluwa — Brand & Content Marketing Strategist"
        className="absolute inset-0 w-full h-full object-cover object-top"
        style={{ opacity: errored ? 0 : 1, transition: "opacity 300ms" }}
        onError={() => setErrored(true)}
        onLoad={() => setErrored(false)}
      />
      {errored && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ background: "var(--cream-deep)" }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ background: "var(--maroon)" }}
          >
            <span
              className="text-3xl font-normal"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
            >
              DI
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--ink-muted)" }}>
            Add photo → /public/deborah.jpg
          </span>
        </div>
      )}
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const primaryRef = useMagnetic(0.3);
  const secondaryRef = useMagnetic(0.25);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const enter =
    "transition-all duration-[900ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]";

  return (
    /* h-[100dvh] locks to exactly one screen height on all devices */
    <section
      className="relative h-auto lg:h-[100dvh] flex flex-col overflow-hidden"
      style={{ backgroundColor: "var(--cream)" }}
    >
      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, #C9A96E22 0%, #5C1A2412 50%, transparent 70%)",
        }}
      />

      {/* ── Floating nav ── */}
      <nav
        className={`relative z-40 mx-auto mt-6 px-6 py-3 flex items-center gap-8
          rounded-full border backdrop-blur-xl flex-shrink-0
          ${enter} ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        style={{
          background: "rgba(250,246,241,0.75)",
          borderColor: "var(--hairline-mid)",
          boxShadow: "0 1px 32px rgba(28,20,16,0.06)",
        }}
      >
        <span
          className="font-serif text-lg tracking-tight mr-4 select-none"
          style={{ color: "var(--maroon)", fontFamily: "var(--font-dm-serif)" }}
        >
          DI
        </span>
        {["About", "Expertise", "Work", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hidden sm:block text-sm font-medium tracking-wide transition-colors duration-200"
            style={{ color: "var(--ink-muted)" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--maroon)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--ink-muted)")}
          >
            {item}
          </a>
        ))}
        <a
          href="#contact"
          className="ml-auto group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium
            transition-all duration-300 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
          style={{ background: "var(--maroon)", color: "var(--cream)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon-light)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon)")}
        >
          Let&apos;s Talk
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center
              transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-110"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </nav>

      {/* ── Main body ── */}
      <div className="relative z-10 flex-1 min-h-0 flex items-start px-6 sm:px-10 lg:px-16 pt-4 pb-2">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 lg:gap-8 lg:items-center">

          {/* ── Left: Typography ── */}
          <div className="flex flex-col gap-3 lg:gap-5">

            {/* Eyebrow */}
            <div
              className={`${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-sm"}`}
              style={{ transitionDelay: "120ms" }}
            >
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5
                  text-[10px] uppercase tracking-[0.2em] font-medium"
                style={{
                  background: "var(--cream-deep)",
                  color: "var(--maroon)",
                  border: "1px solid var(--hairline-mid)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--gold)" }} />
                Brand &amp; Content Marketing Strategist
              </span>
            </div>

            {/* Headline */}
            <h1 className="max-w-2xl" style={{ fontFamily: "var(--font-dm-serif)" }}>
              <span
                className={`block text-[clamp(1.75rem,5vw,5.5rem)] font-normal leading-[1.0] tracking-[-0.025em]
                  ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-sm"}`}
                style={{ color: "var(--ink)", transitionDelay: "220ms" }}
              >
                I turn ideas
              </span>
              <span
                className={`block text-[clamp(1.75rem,5vw,5.5rem)] font-normal italic leading-[1.0] tracking-[-0.025em]
                  ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-sm"}`}
                style={{ color: "var(--maroon)", transitionDelay: "320ms" }}
              >
                into brands
              </span>
              <span
                className={`block text-[clamp(1.75rem,5vw,5.5rem)] font-normal leading-[1.0] tracking-[-0.025em]
                  ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-sm"}`}
                style={{ color: "var(--ink)", transitionDelay: "400ms" }}
              >
                people connect with.
              </span>
            </h1>

            {/* Sub-copy */}
            <p
              className={`hidden sm:block max-w-md text-sm lg:text-base leading-relaxed
                ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-sm"}`}
              style={{ color: "var(--ink-soft)", transitionDelay: "480ms" }}
            >
              Strategic marketing, thoughtful storytelling, and content that moves
              businesses forward — across US, UK, India &amp; Nigerian markets.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-wrap gap-3 ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-sm"}`}
              style={{ transitionDelay: "560ms" }}
            >
              <a
                ref={primaryRef}
                href="#work"
                className="group flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-medium
                  transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
                style={{ background: "var(--maroon)", color: "var(--cream)", boxShadow: "0 4px 24px rgba(92,26,36,0.25)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--maroon-light)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(92,26,36,0.35)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--maroon)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(92,26,36,0.25)";
                }}
              >
                Explore My Work
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center
                    transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.18)" }}
                >
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M2 9L9 2M9 2H4M9 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <a
                ref={secondaryRef}
                href="#contact"
                className="group flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium
                  transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
                style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--hairline-mid)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--cream-deep)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--ink-muted)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--hairline-mid)";
                }}
              >
                Download CV
                <svg className="transition-transform duration-300 group-hover:translate-y-0.5" width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 2v7M3.5 6.5l3 3 3-3M2 11h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-4 lg:gap-6 ${enter} ${mounted ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-sm"}`}
              style={{ transitionDelay: "660ms", borderTop: "1px solid var(--hairline)", paddingTop: "0.75rem" }}
            >
              {[
                { value: "3+", label: "Years Experience" },
                { value: "7+", label: "Industries Served" },
                { value: "4",  label: "Global Markets" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0">
                  <span
                    className="text-[1.5rem] lg:text-[1.75rem] font-normal leading-tight tracking-tight"
                    style={{ fontFamily: "var(--font-dm-serif)", color: "var(--maroon)" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.12em] font-medium" style={{ color: "var(--ink-muted)" }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Mobile photo — below text, full width, only on small screens ── */}
          <div
            className={`block lg:hidden w-full
              ${enter} ${mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-[0.98]"}`}
            style={{ transitionDelay: "500ms" }}
          >
            <div
              className="relative p-1.5 rounded-[1.5rem] w-full"
              style={{
                background: "var(--cream-deep)",
                border: "1px solid var(--hairline-mid)",
                boxShadow: "0 12px 40px rgba(28,20,16,0.10)",
              }}
            >
              <div
                className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] w-full"
                style={{ height: "320px", background: "var(--cream-deep)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/deborah.jpg"
                  alt="Deborah Ifeoluwa"
                  className="absolute inset-0 w-full h-full"
                  style={{ objectFit: "cover", objectPosition: "center 10%" }}
                />
                <div
                  className="absolute bottom-3 left-1/2 -translate-x-1/2
                    flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md
                    text-[10px] font-medium whitespace-nowrap z-10"
                  style={{
                    background: "rgba(250,246,241,0.88)",
                    border: "1px solid var(--hairline-mid)",
                    color: "var(--ink)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E", boxShadow: "0 0 5px #22C55E" }} />
                  Available for work
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Photo frame — hidden on mobile, visible lg+ ── */}
          <div
            className={`hidden lg:block relative
              ${enter} ${mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-[0.97]"}`}
            style={{ transitionDelay: "300ms" }}
          >
            {/* Outer shell */}
            <div
              className="relative p-2 rounded-[2.5rem] w-full"
              style={{
                background: "var(--cream-deep)",
                border: "1px solid var(--hairline-mid)",
                boxShadow: "0 24px 80px rgba(28,20,16,0.10), 0 2px 8px rgba(28,20,16,0.06)",
              }}
            >
              {/* Inner core — height = viewport minus nav (~80px) minus body padding (~32px) minus scroll indicator (~56px) minus outer padding (~16px) */}
              <div
                className="relative overflow-hidden rounded-[calc(2.5rem-0.375rem)] w-full"
                style={{
                  height: "calc(100dvh - 80px - 32px - 56px - 16px)",
                  maxHeight: "560px",
                  minHeight: "280px",
                  background: "var(--cream-deep)",
                  boxShadow: "inset 0 1px 2px rgba(255,255,255,0.8)",
                }}
              >
                <PhotoFrame />

                {/* Availability badge */}
                <div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2
                    flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md
                    text-xs font-medium whitespace-nowrap z-10"
                  style={{
                    background: "rgba(250,246,241,0.85)",
                    border: "1px solid var(--hairline-mid)",
                    color: "var(--ink)",
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: "#22C55E", boxShadow: "0 0 6px #22C55E" }} />
                  Available for work
                </div>
              </div>
            </div>

            {/* Floating accent — bottom left */}
            <div
              className="absolute -bottom-2 -left-6 flex flex-col gap-1 px-5 py-4 rounded-2xl"
              style={{
                background: "var(--maroon)",
                color: "var(--cream)",
                boxShadow: "0 16px 48px rgba(92,26,36,0.3)",
                transform: "rotate(-2deg)",
              }}
            >
              <span className="text-2xl font-normal leading-none" style={{ fontFamily: "var(--font-dm-serif)" }}>+22%</span>
              <span className="text-[10px] uppercase tracking-[0.15em] opacity-75">Visibility increase</span>
            </div>

            {/* Floating accent — top right */}
            <div
              className="absolute -top-2 -right-6 flex flex-col gap-0.5 px-4 py-3 rounded-2xl"
              style={{
                background: "var(--gold)",
                color: "var(--espresso)",
                boxShadow: "0 8px 24px rgba(201,169,110,0.4)",
                transform: "rotate(1.5deg)",
              }}
            >
              <span className="text-xl font-normal leading-none" style={{ fontFamily: "var(--font-dm-serif)" }}>+33%</span>
              <span className="text-[9px] uppercase tracking-[0.15em] opacity-80">Impressions</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className={`relative z-10 flex justify-center flex-shrink-0
          ${enter} ${mounted ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDelay: "900ms" }}
      >
        <div className="flex flex-col items-center gap-2" style={{ color: "var(--ink-muted)" }}>
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-px h-8 animate-pulse" style={{ background: "linear-gradient(to bottom, var(--ink-muted), transparent)" }} />
        </div>
      </div>

    </section>
  );
}
