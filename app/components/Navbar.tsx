"use client";

import { useState, useEffect } from "react";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Expertise", "Selected Work", "Testimonials"];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "rgba(253,251,247,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled ? "1px solid rgba(28,20,16,0.08)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 select-none group">
            {/* DI monogram */}
            <div className="flex items-baseline gap-0.5" style={{ fontFamily: "var(--font-dm-serif)" }}>
              <span
                className="text-[2rem] font-normal leading-none"
                style={{ color: "var(--maroon)" }}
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
              style={{ background: "var(--hairline-mid)" }}
            />
            {/* Name stack */}
            <div className="hidden sm:flex flex-col justify-center" style={{ gap: "1px", lineHeight: 1.15 }}>
              <span
                className="text-sm font-normal tracking-tight"
                style={{ color: "var(--maroon)", fontFamily: "var(--font-dm-serif)" }}
              >
                Deborah
              </span>
              <span
                className="text-sm font-normal tracking-tight"
                style={{ color: "var(--maroon)", fontFamily: "var(--font-dm-serif)" }}
              >
                Ifeoluwa
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200"
                style={{ color: "var(--ink-muted)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--maroon)"; (e.currentTarget as HTMLElement).style.background = "rgba(92,26,36,0.06)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--ink-muted)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Right: CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden sm:flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 active:scale-[0.97]"
              style={{ background: "var(--maroon)", color: "var(--cream)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon-light)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon)")}
            >
              Let&apos;s Talk
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M2 9L9 2M9 2H4M9 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-full transition-colors"
              style={{ background: "var(--cream-deep)" }}
              aria-label="Toggle menu"
            >
              <span className="block w-[18px] h-[1.5px] transition-all duration-300" style={{ background: "var(--ink)", transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none" }} />
              <span className="block w-[18px] h-[1.5px] transition-all duration-300" style={{ background: "var(--ink)", opacity: menuOpen ? 0 : 1 }} />
              <span className="block w-[18px] h-[1.5px] transition-all duration-300" style={{ background: "var(--ink)", transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <ScrollProgress
          className="absolute bottom-0 left-0 h-[2px] bg-[linear-gradient(to_right,var(--maroon),var(--gold))]"
        />
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 lg:hidden flex flex-col items-center justify-center gap-2 transition-all duration-300"
        style={{
          background: "rgba(253,251,247,0.98)",
          backdropFilter: "blur(16px)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
        }}
      >
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-normal py-2 transition-all duration-300"
            style={{
              fontFamily: "var(--font-dm-serif)",
              color: "var(--ink)",
              transitionDelay: `${i * 60}ms`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--maroon)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--ink)")}
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-8 rounded-full px-8 py-3.5 text-sm font-medium transition-all duration-300"
          style={{ background: "var(--maroon)", color: "var(--cream)", transitionDelay: `${links.length * 60}ms`, opacity: menuOpen ? 1 : 0 }}
        >
          Let&apos;s Talk
        </a>
      </div>
    </>
  );
}
