"use client";

import { useEffect, useRef, useState } from "react";

function FooterYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year ?? ""}</>;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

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
      { threshold: 0.15 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("deborahkiitan0728@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      {/* ── Contact section ── */}
      <section
        id="contact"
        ref={sectionRef}
        className="relative px-6 sm:px-10 lg:px-16 overflow-hidden"
        style={{
          paddingTop: "var(--section-y)",
          paddingBottom: "var(--section-y)",
          background: "var(--espresso)",
        }}
      >
        {/* Background radial glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(92,26,36,0.4) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center flex flex-col items-center gap-10">

          {/* Eyebrow */}
          <span
            data-reveal
            className="inline-block rounded-full px-3.5 py-1.5
              text-[10px] uppercase tracking-[0.2em] font-medium"
            style={{
              background: "rgba(255,255,255,0.07)",
              color: "var(--gold)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            Get In Touch
          </span>

          {/* Headline */}
          <h2
            data-reveal
            data-delay="1"
            className="text-[clamp(2.5rem,7vw,5rem)] font-normal leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
          >
            Let&apos;s build something
            <br />
            <em style={{ color: "var(--gold)" }}>people remember.</em>
          </h2>

          {/* Sub-copy */}
          <p
            data-reveal
            data-delay="2"
            className="max-w-md text-base leading-relaxed"
            style={{ color: "rgba(250,246,241,0.5)" }}
          >
            Whether you&apos;re looking for a marketing partner or exploring collaboration
            opportunities, I&apos;d love to hear from you.
          </p>

          {/* CTA buttons */}
          <div
            data-reveal
            data-delay="3"
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            {/* Primary email CTA */}
            <a
              href="mailto:deborahkiitan0728@gmail.com"
              className="group flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-medium
                transition-all duration-[400ms] [transition-timing-function:cubic-bezier(0.32,0.72,0,1)]
                active:scale-[0.97]"
              style={{
                background: "var(--cream)",
                color: "var(--espresso)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--cream)";
              }}
            >
              Send a Message
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center
                  transition-transform duration-300
                  group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-110"
                style={{ background: "rgba(28,20,16,0.08)" }}
              >
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M2 9L9 2M9 2H4M9 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>

            {/* Copy email */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-full px-6 py-4 text-sm font-medium
                transition-all duration-300 cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.06)",
                color: copied ? "var(--gold)" : "rgba(250,246,241,0.6)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect x="1.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M4 3V2.5A1.5 1.5 0 0 1 5.5 1h3A1.5 1.5 0 0 1 10 2.5v5A1.5 1.5 0 0 1 8.5 9H8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  Copy email
                </>
              )}
            </button>
          </div>

          {/* Social links */}
          <div
            data-reveal
            data-delay="4"
            className="flex items-center gap-6 pt-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "2rem" }}
          >
            {[
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/deborah-ifeoluwaaa",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M2.5 1A1.5 1.5 0 1 0 2.5 4 1.5 1.5 0 0 0 2.5 1zM1 5.5h3V15H1zM5.5 5.5H8V7s.9-1.5 3-1.5C13 5.5 14 7.2 14 9.5V15h-3v-5c0-1.2-.5-2-1.5-2S8 9 8 10v5H5.5V5.5z"/>
                  </svg>
                ),
              },
              {
                label: "Instagram",
                href: "https://instagram.com/deborah.ifeoluwa",
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <rect x="2" y="2" width="12" height="12" rx="3.5"/>
                    <circle cx="8" cy="8" r="3"/>
                    <circle cx="11.5" cy="4.5" r="0.75" fill="currentColor" strokeWidth="0"/>
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition-colors duration-200"
                style={{ color: "rgba(250,246,241,0.4)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(250,246,241,0.4)")}
              >
                {s.icon}
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="px-6 sm:px-10 lg:px-16 py-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{
          background: "var(--espresso)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <span
          className="text-lg font-normal tracking-tight"
          style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
        >
          DI
        </span>
        <span className="text-xs text-center" style={{ color: "rgba(250,246,241,0.3)" }}>
          © <FooterYear /> Deborah Ifeoluwa. All rights reserved.
        </span>
        <a
          href="#"
          className="text-xs uppercase tracking-[0.15em] transition-colors duration-200"
          style={{ color: "rgba(250,246,241,0.3)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(250,246,241,0.3)")}
        >
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
