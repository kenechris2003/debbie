"use client";

import { useEffect, useRef } from "react";

const cases = [
  {
    id: "01",
    client: "True Women Foundation",
    type: "Instagram Revamp · NGO · UK",
    headline: "+22%\nVisibility",
    description:
      "Full Instagram revamp — brand voice alignment, carousel design, short-form video editing, and community growth through influential collaborations.",
    results: ["+22% visibility", "+15% engagement", "Consistent brand grid"],
    span: "lg:col-span-2",
    accent: "var(--maroon)",
    textColor: "var(--cream)",
  },
  {
    id: "02",
    client: "LogiApp Launch",
    type: "Multi-channel · Logistics SaaS",
    headline: "50+\nSignups",
    description:
      "Supported the launch of a logistics app through multi-channel content, webinars, and community-driven marketing.",
    results: ["50+ signups", "30+ webinar attendees", "Positive early testimonials"],
    span: "lg:col-span-1",
    accent: "var(--espresso)",
    textColor: "var(--cream)",
  },
  {
    id: "03",
    client: "Personal Brand Portfolio",
    type: "Social Media · Multi-client",
    headline: "21K+\nViews",
    description:
      "Grew multiple personal brands via Canva-designed carousels, analytics-driven strategy, and community management across Instagram and WhatsApp.",
    results: ["+33% impressions", "21K+ views", "+12% follower growth"],
    span: "lg:col-span-1",
    accent: "var(--gold)",
    textColor: "var(--espresso)",
  },
  {
    id: "04",
    client: "Sales & Content Team",
    type: "Social Media Management · B2B",
    headline: "10–15\nLeads/day",
    description:
      "End-to-end social and community management across Instagram, Pinterest, YouTube, Bluesky, and Reddit — supporting inbound lead generation.",
    results: ["10–15 inbound leads/day", "Faster response time", "Sales-marketing alignment"],
    span: "lg:col-span-2",
    accent: "var(--cream-deep)",
    textColor: "var(--ink)",
  },
];

export default function Work() {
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
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative px-6 sm:px-10 lg:px-16"
      style={{
        paddingTop: "var(--section-y)",
        paddingBottom: "var(--section-y)",
        background: "var(--espresso)",
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-20">
          <div data-reveal>
            <span
              className="inline-block mb-4 rounded-full px-3.5 py-1.5
                text-[10px] uppercase tracking-[0.2em] font-medium"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "var(--gold)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              Selected Work
            </span>
            <h2
              className="text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--cream)" }}
            >
              Ideas. Strategy.
              <br />
              <em style={{ color: "var(--gold)" }}>Impact.</em>
            </h2>
          </div>
          <p
            data-reveal
            data-delay="2"
            className="max-w-xs text-sm leading-relaxed"
            style={{ color: "rgba(250,246,241,0.5)" }}
          >
            From social campaigns to brand revamps — a sample of results delivered
            across markets and industries.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {cases.map((c, i) => (
            <div
              key={c.id}
              data-reveal
              data-delay={String(Math.min(i + 1, 5)) as "1" | "2" | "3" | "4" | "5"}
              className={`group relative p-1.5 rounded-[2rem] ${c.span}`}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "transform 400ms cubic-bezier(0.32,0.72,0,1), box-shadow 400ms cubic-bezier(0.32,0.72,0,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 32px 64px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Inner core */}
              <div
                className="relative h-full flex flex-col gap-6 p-8 rounded-[calc(2rem-0.375rem)] overflow-hidden"
                style={{
                  background: c.accent,
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1)",
                  minHeight: "260px",
                }}
              >
                {/* Large number watermark */}
                <span
                  className="absolute -right-3 -bottom-6 text-[8rem] font-normal leading-none select-none pointer-events-none"
                  style={{
                    fontFamily: "var(--font-dm-serif)",
                    color: c.textColor === "var(--cream)" ? "rgba(255,255,255,0.06)" : "rgba(28,20,16,0.06)",
                  }}
                >
                  {c.id}
                </span>

                {/* Content */}
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="text-[10px] uppercase tracking-[0.18em] font-medium"
                    style={{ color: c.textColor === "var(--cream)" ? "rgba(255,255,255,0.55)" : "var(--ink-muted)" }}
                  >
                    {c.type}
                  </span>
                  <svg
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                    width="14" height="14" viewBox="0 0 14 14" fill="none"
                    style={{ color: c.textColor }}
                  >
                    <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5M11.5 2.5V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <h3
                  className="text-[clamp(2rem,4vw,2.75rem)] font-normal leading-none tracking-tight whitespace-pre-line"
                  style={{ fontFamily: "var(--font-dm-serif)", color: c.textColor }}
                >
                  {c.headline}
                </h3>

                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: c.textColor === "var(--cream)" ? "rgba(255,255,255,0.65)" : "var(--ink-soft)" }}
                >
                  {c.description}
                </p>

                {/* Results pills */}
                <div
                  className="flex flex-wrap gap-2 pt-4"
                  style={{
                    borderTop: `1px solid ${c.textColor === "var(--cream)" ? "rgba(255,255,255,0.12)" : "var(--hairline)"}`,
                  }}
                >
                  {c.results.map((r) => (
                    <span
                      key={r}
                      className="rounded-full px-2.5 py-1 text-[10px] font-medium"
                      style={{
                        background: c.textColor === "var(--cream)" ? "rgba(255,255,255,0.12)" : "var(--cream-deep)",
                        color: c.textColor === "var(--cream)" ? "rgba(255,255,255,0.8)" : "var(--ink-soft)",
                        border: `1px solid ${c.textColor === "var(--cream)" ? "rgba(255,255,255,0.1)" : "var(--hairline)"}`,
                      }}
                    >
                      {r}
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
