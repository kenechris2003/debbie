"use client";

import { useEffect, useRef, useState } from "react";

function FooterYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year ?? ""}</>;
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-visible", "");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* ── Contact banner ── */}
      <section
        id="contact"
        ref={ref}
        className="relative overflow-hidden"
        style={{ background: "var(--maroon)", minHeight: "340px" }}
      >
        {/* Botanical texture right side */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 hidden lg:block"
          style={{
            background: "linear-gradient(to left, rgba(92,26,36,0.3) 0%, var(--maroon) 100%)",
            zIndex: 1,
          }}
        />
        {/* SVG botanical accent */}
        <svg
          className="absolute right-0 inset-y-0 h-full hidden lg:block"
          style={{ zIndex: 0, opacity: 0.18, width: "55%" }}
          viewBox="0 0 500 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <ellipse cx="350" cy="200" rx="180" ry="250" fill="var(--cream)" opacity="0.3"/>
          <path d="M250 50 Q400 150 350 350 Q200 300 150 150 Q200 100 250 50Z" fill="var(--cream)" opacity="0.15"/>
          <path d="M400 80 Q480 180 420 320 Q340 280 360 160 Q380 120 400 80Z" fill="var(--cream)" opacity="0.1"/>
          <circle cx="350" cy="200" r="140" stroke="var(--cream)" strokeWidth="1" opacity="0.1"/>
          <circle cx="350" cy="200" r="100" stroke="var(--cream)" strokeWidth="0.5" opacity="0.08"/>
          <path d="M300 100 Q420 160 380 300" stroke="var(--cream)" strokeWidth="1.5" opacity="0.2" fill="none"/>
          <path d="M200 80 Q160 200 220 320" stroke="var(--cream)" strokeWidth="1" opacity="0.15" fill="none"/>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-xl" data-reveal>
            <h2
              className="text-[clamp(2rem,5vw,3.5rem)] font-normal leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
            >
              Let&apos;s create something extraordinary together.
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(250,246,241,0.65)" }}>
              Whether you&apos;re looking for a marketing partner or exploring collaboration opportunities, I&apos;d love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:hello@deborahifeoluwa.com"
                className="group flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]"
                style={{ background: "var(--cream)", color: "var(--maroon)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--gold)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--cream)")}
              >
                Get in Touch
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2.5 10.5L10.5 2.5M10.5 2.5H4M10.5 2.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-8 px-6 lg:px-10"
        style={{ background: "var(--espresso)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 select-none group">
            {/* DI monogram */}
            <div className="flex items-baseline gap-0.5" style={{ fontFamily: "var(--font-dm-serif)" }}>
              <span
                className="text-[2rem] font-normal leading-none"
                style={{ color: "white" }}
              >
                D
              </span>
              <span
                className="text-[2rem] font-normal leading-none"
                style={{ color: "var(--gold)" }}
              >
                I
              </span>
            </div>
            {/* Vertical divider */}
            <div
              className="hidden sm:block w-px self-stretch"
              style={{ background: "var(--ink)" }}
            />
            {/* Name stack */}
            <div className="hidden sm:flex flex-col justify-center leading-tight">
              <span
                className="text-sm font-normal tracking-tight"
                style={{ color: "white", fontFamily: "var(--font-dm-serif)" }}
              >
                Deborah
              </span>
              <span
                className="text-sm font-normal tracking-tight"
                style={{ color: "white", fontFamily: "var(--font-dm-serif)" }}
              >
                Ifeoluwa
              </span>
            </div>
          </a>

          {/* Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {["Home", "About", "Expertise", "Work", "Testimonials", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-xs transition-colors duration-200"
                style={{ color: "rgba(250,246,241,0.4)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(250,246,241,0.4)")}
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Socials + copyright */}
          <div className="flex items-center gap-4">
            {[
              {
                label: "LinkedIn",
                href: "https://linkedin.com",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M2.5 1A1.5 1.5 0 1 0 2.5 4 1.5 1.5 0 0 0 2.5 1zM1 5.5h3V15H1zM5.5 5.5H8V7s.9-1.5 3-1.5C13 5.5 14 7.2 14 9.5V15h-3v-5c0-1.2-.5-2-1.5-2S8 9 8 10v5H5.5V5.5z"/>
                  </svg>
                ),
              },
              {
                label: "Instagram",
                href: "https://instagram.com",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <rect x="2" y="2" width="12" height="12" rx="3.5"/>
                    <circle cx="8" cy="8" r="3"/>
                    <circle cx="11.5" cy="4.5" r="0.75" fill="currentColor" strokeWidth="0"/>
                  </svg>
                ),
              },
              {
                label: "Email",
                href: "mailto:hello@deborahifeoluwa.com",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <rect x="2" y="4" width="12" height="9" rx="1.5"/>
                    <path d="M2 4.5l6 4.5 6-4.5" strokeLinecap="round"/>
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="transition-colors duration-200"
                style={{ color: "rgba(250,246,241,0.4)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(250,246,241,0.4)")}
              >
                {s.icon}
              </a>
            ))}
            <span className="text-xs" style={{ color: "rgba(250,246,241,0.25)" }}>
              &copy; <FooterYear /> Deborah Ifeoluwa. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
