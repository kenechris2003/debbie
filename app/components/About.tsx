"use client";

import { useEffect, useRef } from "react";

const skills = [
  "Social Media Strategy",
  "Content Marketing",
  "Long-form Copy",
  "Email & Newsletters",
  "Carousel Design",
  "Community Building",
  "Community Management",
  "Marketing Strategy",
  "Go-to-Market Content",
];

export default function About() {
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
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 lg:py-32"
      style={{ background: "var(--espresso)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top rule + label */}
        <div data-reveal className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px" style={{ background: "rgba(250,246,241,0.1)" }} />
          <span
            className="text-[10px] font-medium tracking-[0.22em]"
            style={{ color: "var(--gold)" }}
          >
            About
          </span>
          <div className="flex-1 h-px" style={{ background: "rgba(250,246,241,0.1)" }} />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-20 items-start">

          {/* Left: narrative */}
          <div className="flex flex-col gap-8">

            {/* Opening statement */}
            <h2
              data-reveal
              className="text-[clamp(2rem,4.5vw,3.4rem)] font-normal leading-[1.1] tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
            >
              Most brands don&apos;t struggle with content — they struggle with direction.
            </h2>

            {/* Experience block */}
            <div data-reveal data-delay="2" className="flex flex-col gap-4">
              <p className="text-base leading-relaxed" style={{ color: "rgba(250,246,241,0.65)" }}>
                I&apos;m a marketing professional with over three years of cross-industry experience spanning seven sectors and four global markets — including the US, UK, India and Nigeria. I specialise in social media strategy, content marketing and community management.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "rgba(250,246,241,0.65)" }}>
                Before I&apos;d ever formalised my approach, I was already building brands: managing communications for a startup founder, sitting in on every team meeting, and figuring out what audiences actually respond to. That hands-on start shaped everything about how I work today.
              </p>
            </div>

            {/* Approach block */}
            <div data-reveal data-delay="3" className="flex flex-col gap-3">
              <div
                className="text-sm font-semibold tracking-wide"
                style={{ color: "var(--gold)" }}
              >
                How I approach it
              </div>
              <p className="text-base leading-relaxed" style={{ color: "rgba(250,246,241,0.65)" }}>
                I move brands from random posting to structured, results-driven marketing. That means understanding the audience first, refining the messaging second, and then building systems that actually convert — not just content that looks good in isolation. Strategy is what gives content direction, purpose and results.
              </p>
              <blockquote
                className="mt-2 pl-4 text-base leading-relaxed italic"
                style={{
                  borderLeft: "2px solid var(--gold)",
                  color: "rgba(250,246,241,0.5)",
                  fontFamily: "var(--font-dm-serif)",
                }}
              >
                &ldquo;I don&apos;t believe you can content-create your way out of a positioning problem.&rdquo;
              </blockquote>
            </div>

            {/* Perspective block */}
            <div data-reveal data-delay="4" className="flex flex-col gap-3">
              <div
                className="text-sm font-semibold tracking-wide"
                style={{ color: "var(--gold)" }}
              >
                My perspective on helping businesses
              </div>
              <p className="text-base leading-relaxed" style={{ color: "rgba(250,246,241,0.65)" }}>
                Founders and their teams are among the most underutilised assets in a growing business. When their voices are built into the content strategy — not as an afterthought but as a distribution channel — it changes what&apos;s possible. I work best with brands that value intentional growth over quick wins, and that want a genuine marketing partner, not just someone to fill a content calendar.
              </p>
            </div>

            {/* Markets strip */}
            <div data-reveal data-delay="5" className="flex flex-wrap gap-3 pt-2">
              {["US", "UK", "India", "Nigeria"].map((m) => (
                <span
                  key={m}
                  className="px-4 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "var(--gold)",
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Right: skills list + availability badge */}
          <div className="flex flex-col gap-8">

            {/* Skills */}
            <div data-reveal data-delay="2" className="flex flex-col gap-1">
              <div
                className="text-sm font-semibold tracking-wide mb-4"
                style={{ color: "var(--gold)" }}
              >
                Core skills
              </div>
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="py-3 flex items-center justify-between"
                  style={{ borderBottom: "1px solid rgba(250,246,241,0.07)" }}
                >
                  <span className="text-sm" style={{ color: "rgba(250,246,241,0.8)" }}>
                    {skill}
                  </span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: "var(--gold)", opacity: 0.5 }}>
                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              ))}
            </div>

            {/* Availability card */}
            <div
              data-reveal
              data-delay="3"
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.2)" }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#4ADE80", boxShadow: "0 0 0 3px rgba(74,222,128,0.2)" }}
                />
                <span className="text-xs font-medium" style={{ color: "rgba(250,246,241,0.7)" }}>
                  Available for work
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(250,246,241,0.5)" }}>
                Open to freelance projects, retainer arrangements and full-time roles. Let&apos;s talk about what you&apos;re building.
              </p>
              <a
                href="#contact"
                className="self-start flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300"
                style={{ background: "var(--gold)", color: "var(--espresso)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--gold-muted)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--gold)")}
              >
                Get in touch
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
