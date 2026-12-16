"use client";

import { useEffect, useRef, useState } from "react";

const caseStudies = [
  {
    index: "01",
    brand: "True Women Foundation",
    industry: "Non-profit / Women's Empowerment",
    tagline: "Turning advocacy into a visible, recognisable brand.",
    challenge:
      "The foundation's Instagram had no visual consistency, irregular posting, and an engagement rate that didn't reflect the quality of their work on the ground.",
    objectives: [
      "Increase brand visibility and audience reach",
      "Establish a consistent visual identity and voice",
      "Grow meaningful community engagement",
    ],
    responsibilities: [
      "Redesigned the Instagram page to align with brand voice, colors, and messaging",
      "Created carousel designs and visual assets in Canva",
      "Edited short-form videos to improve reach",
      "Collaborated with influential women to expand audience reach",
      "Maintained a consistent, cohesive content grid",
    ],
    strategy:
      "Led with storytelling over promotion — spotlighting real women, real impact. Built a visual system that felt warm and credible rather than institutional, and scheduled content around community conversation moments.",
    execution:
      "Ran a full page audit, rebuilt the content calendar around weekly themes, and introduced a Canva template library so the brand's visuals stayed consistent across all formats — carousels, Reels covers, and Stories.",
    results: [
      { stat: "+22%", label: "Visibility increase" },
      { stat: "+15%", label: "Engagement boost" },
      { stat: "Reliable", label: "Brand identity established" },
    ],
    recommendation:
      "NGOs often underestimate how much a cohesive visual identity signals credibility to donors and partners. The next step here is building an email list to own the audience off-platform.",
    accent: "var(--maroon)",
  },
  {
    index: "02",
    brand: "Personal Brand Portfolio",
    industry: "Personal Branding / LinkedIn",
    tagline: "Turning professionals into recognisable thought leaders.",
    challenge:
      "Multiple clients had strong careers but invisible online presences. Their LinkedIn profiles read like CVs, not brands, and they were missing connection and opportunity as a result.",
    objectives: [
      "Create authentic personal brand presences that reflect each client's voice",
      "Increase profile visibility and meaningful connections",
      "Build content systems clients can sustain independently",
    ],
    responsibilities: [
      "Designed carousels and visual content using Canva",
      "Optimised content strategy using performance analytics",
      "Managed and engaged communities across Instagram and WhatsApp",
      "Maintained consistent posting and brand messaging",
    ],
    strategy:
      "Led with the person, not the profession. Built positioning around each client's specific story, extracted their real opinions on their industry, and translated those into content formats audiences actually share.",
    execution:
      "Conducted positioning sessions to uncover what made each client distinctive. Rewrote profiles from scratch, built a content calendar around three content pillars, and produced the first 30 days of content to establish momentum.",
    results: [
      { stat: "+33%", label: "Impressions increase" },
      { stat: "21K+", label: "Views on a single post" },
      { stat: "+12%", label: "Follower growth" },
    ],
    recommendation:
      "Personal brand content works best when it reflects genuine perspective, not polished self-promotion. The highest-performing pieces were always the ones that said something specific, even if it risked being disagreed with.",
    accent: "#2D1A0E",
  },
  {
    index: "03",
    brand: "Logistics App Launch",
    industry: "Tech / Logistics SaaS",
    tagline: "Generating real signups for a product launch with no existing audience.",
    challenge:
      "The app was launching with strong functionality but zero community and no content infrastructure. The team needed to generate awareness, educate users, and drive signups across multiple channels simultaneously.",
    objectives: [
      "Drive app signups from content and community efforts",
      "Build pre-launch awareness across social and email",
      "Educate the market on the app's core value proposition",
    ],
    responsibilities: [
      "Collaborated with the marketing lead and designer on campaign execution",
      "Created content for social media, blog articles, website pages, and email marketing",
      "Co-hosted webinars to drive awareness and educate users",
      "Engaged and nurtured the brand's community pre- and post-launch",
    ],
    strategy:
      "Built a launch arc from curiosity to conversion. Teaser content built anticipation before launch. Webinars gave prospects a live reason to trust the product. Email sequences nurtured the warm leads.",
    execution:
      "Mapped a 6-week content calendar across four channels. Wrote the email onboarding sequence, scripted and co-hosted two webinars, and produced social content that walked audiences through how the app solved a specific pain point.",
    results: [
      { stat: "50+", label: "App signups from campaign efforts" },
      { stat: "30+", label: "Active webinar attendees" },
      { stat: "Positive", label: "Early-user testimonials" },
    ],
    recommendation:
      "For product launches with no existing audience, webinars consistently outperform passive content because they let people ask questions in real time — the trust conversion is much faster.",
    accent: "var(--maroon)",
  },
  {
    index: "04",
    brand: "B2B SaaS Visibility Support",
    industry: "B2B SaaS / Sales Enablement",
    tagline: "Bridging the gap between content and inbound lead generation.",
    challenge:
      "The sales and content teams were working in silos, with no clear handoff between social engagement and inbound leads. Content was being produced but not moving people into the pipeline.",
    objectives: [
      "Align content output with inbound lead generation",
      "Improve response times and lead tracking across platforms",
      "Establish a feedback loop between marketing and sales",
    ],
    responsibilities: [
      "Managed content creation across Instagram, Pinterest, YouTube, Bluesky, and Reddit",
      "Handled daily responses across social platforms and website inquiries",
      "Maintained communication between marketing and sales teams",
      "Tracked and reported inbound inquiries and engagement metrics",
    ],
    strategy:
      "Treated every inbound enquiry as a live signal about messaging gaps. Built a simple tracking system that let the sales team see which content was driving enquiries, so they could follow up with context.",
    execution:
      "Introduced a weekly content-to-sales briefing. Standardised response templates that were warm and on-brand, not robotic. Created platform-specific content variations rather than cross-posting the same asset everywhere.",
    results: [
      { stat: "10–15", label: "Inbound leads generated daily" },
      { stat: "Faster", label: "Response time and lead tracking" },
      { stat: "Stronger", label: "Content-to-sales alignment" },
    ],
    recommendation:
      "Most B2B teams treat social as a broadcast channel. The real leverage is in the comments and DMs — that's where buying intent signals surface first, and they're almost always missed.",
    accent: "#2D1A0E",
  },
];

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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
      { threshold: 0.06 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="selected-work"
      ref={ref}
      className="py-20 lg:py-28"
      style={{ background: "var(--cream-deep)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div data-reveal className="mb-12 lg:mb-16">
          <span className="text-[10px] uppercase tracking-[0.22em] font-medium" style={{ color: "var(--maroon)" }}>
            Selected Work
          </span>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2
              className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-normal leading-tight tracking-tight max-w-lg"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
            >
              Ideas. Strategy. Impact.
            </h2>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--ink-soft)" }}>
              Real projects, real outcomes. Click any case study to see the full breakdown.
            </p>
          </div>
        </div>

        {/* Case study list */}
        <div className="flex flex-col" style={{ borderTop: "1px solid var(--hairline-mid)" }}>
          {caseStudies.map((cs, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={cs.index}
                data-reveal
                data-delay={String(Math.min(i + 1, 5)) as "1" | "2" | "3" | "4" | "5"}
                style={{ borderBottom: "1px solid var(--hairline-mid)" }}
              >
                {/* Row header — always visible */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full text-left py-6 flex items-start lg:items-center gap-6 group transition-all duration-200"
                >
                  {/* Index */}
                  <span
                    className="text-xs font-medium tabular-nums flex-shrink-0 mt-1 lg:mt-0 w-6"
                    style={{ color: "var(--maroon)", opacity: 0.5 }}
                  >
                    {cs.index}
                  </span>

                  {/* Brand + industry */}
                  <div className="flex-1 flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-6">
                    <span
                      className="text-lg font-normal"
                      style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
                    >
                      {cs.brand}
                    </span>
                    <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                      {cs.industry}
                    </span>
                  </div>

                  {/* Results preview */}
                  <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
                    {cs.results.slice(0, 2).map((r) => (
                      <div key={r.stat} className="flex flex-col items-end">
                        <span className="text-base font-normal" style={{ fontFamily: "var(--font-dm-serif)", color: "var(--maroon)" }}>
                          {r.stat}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em]" style={{ color: "var(--ink-muted)" }}>
                          {r.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Toggle icon */}
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      border: "1px solid var(--hairline-mid)",
                      background: isOpen ? "var(--maroon)" : "transparent",
                      color: isOpen ? "var(--cream)" : "var(--ink-muted)",
                      transform: isOpen ? "rotate(45deg)" : "none",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </button>

                {/* Expandable detail */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: isOpen ? "1200px" : "0",
                    opacity: isOpen ? 1 : 0,
                    transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  <div
                    className="pb-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
                    style={{ borderTop: "1px solid var(--hairline)" }}
                  >

                    {/* Left col: overview + challenge + objectives */}
                    <div className="flex flex-col gap-6 pt-6">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Brand overview
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                          {cs.tagline}
                        </p>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Business challenge
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                          {cs.challenge}
                        </p>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Objectives
                        </div>
                        <ul className="flex flex-col gap-1.5">
                          {cs.objectives.map((o) => (
                            <li key={o} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                              <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--maroon)" }} />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Middle col: responsibilities + strategy + execution */}
                    <div className="flex flex-col gap-6 pt-6">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          My responsibilities
                        </div>
                        <ul className="flex flex-col gap-1.5">
                          {cs.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                              <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--maroon)" }} />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Strategy
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                          {cs.strategy}
                        </p>
                      </div>
                    </div>

                    {/* Right col: results + execution + recommendation */}
                    <div className="flex flex-col gap-6 pt-6">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Execution
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                          {cs.execution}
                        </p>
                      </div>
                      {/* Results */}
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-3 font-medium" style={{ color: "var(--maroon)" }}>
                          Results
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {cs.results.map((r) => (
                            <div
                              key={r.stat}
                              className="flex flex-col gap-1 p-3 rounded-xl"
                              style={{ background: "var(--cream)", border: "1px solid var(--hairline-mid)" }}
                            >
                              <span
                                className="text-xl font-normal leading-none"
                                style={{ fontFamily: "var(--font-dm-serif)", color: "var(--maroon)" }}
                              >
                                {r.stat}
                              </span>
                              <span className="text-[10px] leading-tight" style={{ color: "var(--ink-muted)" }}>
                                {r.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Recommendation */}
                      <div
                        className="rounded-xl p-4"
                        style={{ background: "rgba(92,26,36,0.06)", border: "1px solid rgba(92,26,36,0.1)" }}
                      >
                        <div className="text-[10px] uppercase tracking-[0.18em] mb-2 font-medium" style={{ color: "var(--maroon)" }}>
                          Lessons &amp; recommendations
                        </div>
                        <p className="text-sm leading-relaxed italic" style={{ color: "var(--ink-soft)", fontFamily: "var(--font-dm-serif)" }}>
                          &ldquo;{cs.recommendation}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div data-reveal className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300"
            style={{ background: "var(--maroon)", color: "var(--cream)" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon-light)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--maroon)")}
          >
            Start your project
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2.5 10.5L10.5 2.5M10.5 2.5H4M10.5 2.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
