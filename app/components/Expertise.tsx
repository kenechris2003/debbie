"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    num: "01",
    title: "Social Media Management",
    description:
      "End-to-end management of your social presence — content calendars, daily publishing, community engagement, and monthly performance reporting.",
    tags: ["Instagram", "LinkedIn", "TikTok", "Pinterest", "YouTube"],
  },
  {
    num: "02",
    title: "Content Marketing",
    description:
      "Strategic content that educates, engages, and converts — carousels, long-form copy, email campaigns, designed for your specific audience and brand voice.",
    tags: ["Carousels", "Long-form Copy", "Email & Newsletters", "Blog Articles"],
  },
  {
    num: "03",
    title: "Community Building",
    description:
      "Building loyal, active communities that turn followers into advocates through engagement strategy, events, and audience nurturing.",
    tags: ["Community Strategy", "Event Marketing", "Audience Retention"],
  },
  {
    num: "04",
    title: "Marketing Strategy",
    description:
      "Clear, actionable roadmaps that align your marketing with your business objectives — from audience research to KPI tracking.",
    tags: ["Platform Audits", "Go-to-Market", "Audience Research", "KPI Tracking"],
  },
];

export default function Expertise() {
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
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative px-6 sm:px-10 lg:px-16"
      style={{
        paddingTop: "var(--section-y)",
        paddingBottom: "var(--section-y)",
        backgroundColor: "var(--cream)",
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-20">
          <div data-reveal>
            <span
              className="inline-block mb-4 rounded-full px-3.5 py-1.5
                text-[10px] uppercase tracking-[0.2em] font-medium"
              style={{
                background: "var(--cream-deep)",
                color: "var(--maroon)",
                border: "1px solid var(--hairline-mid)",
              }}
            >
              What I Do
            </span>
            <h2
              className="text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
            >
              Marketing solutions
              <br />
              <em style={{ color: "var(--maroon)" }}>that drive growth.</em>
            </h2>
          </div>
          <p
            data-reveal
            data-delay="2"
            className="max-w-xs text-base leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            I help brands move from random posting to structured, results-driven
            marketing that actually converts.
          </p>
        </div>

        {/* Service cards — Z-axis cascade */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <div
              key={s.num}
              data-reveal
              data-delay={String(i + 1) as "1" | "2" | "3" | "4"}
              className="group relative p-1.5 rounded-[2rem] cursor-default"
              style={{
                background: "var(--cream-deep)",
                border: "1px solid var(--hairline-mid)",
                transform: i % 2 === 1 ? "translateY(1.5rem)" : "none",
                transition: "box-shadow 400ms cubic-bezier(0.32,0.72,0,1), transform 400ms cubic-bezier(0.32,0.72,0,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 24px 60px rgba(28,20,16,0.10)";
                (e.currentTarget as HTMLElement).style.transform =
                  i % 2 === 1 ? "translateY(1.25rem)" : "translateY(-0.25rem)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform =
                  i % 2 === 1 ? "translateY(1.5rem)" : "none";
              }}
            >
              {/* Inner core */}
              <div
                className="relative h-full flex flex-col gap-6 p-8 rounded-[calc(2rem-0.375rem)]"
                style={{
                  background: "var(--cream)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.9)",
                }}
              >
                {/* Number + title row */}
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="text-[0.65rem] font-medium tracking-[0.2em] uppercase mt-1"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {s.num}
                  </span>
                  <svg
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    style={{ color: "var(--maroon)", flexShrink: 0 }}
                  >
                    <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <h3
                  className="text-2xl font-normal leading-snug tracking-tight"
                  style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
                >
                  {s.title}
                </h3>

                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--ink-soft)" }}>
                  {s.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: "1px solid var(--hairline)" }}>
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em]"
                      style={{
                        background: "var(--cream-deep)",
                        color: "var(--ink-muted)",
                        border: "1px solid var(--hairline-mid)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
