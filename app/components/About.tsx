"use client";

import Image from "next/image";
import { useReveal } from "../hooks/useReveal";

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
  const sectionRef = useReveal(0.12);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative px-6 sm:px-10 lg:px-16"
      style={{
        paddingTop: "var(--section-y)",
        paddingBottom: "var(--section-y)",
        background: "var(--cream-deep)",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 lg:gap-20 items-center">
        <div
          data-reveal
          className="p-1.5 rounded-[2rem] w-full max-w-md"
          style={{ background: "var(--cream)", border: "1px solid var(--hairline-mid)" }}
        >
          <Image
            src="/deborah-about.webp"
            alt="Deborah Ifeoluwa in a tailored maroon suit against a teal studio backdrop"
            width={1400}
            height={1750}
            sizes="(min-width: 768px) 28rem, 92vw"
            className="w-full h-auto rounded-[calc(2rem-0.375rem)]"
          />
        </div>

        <div data-reveal data-delay="1">
          <span
            className="inline-block mb-4 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium"
            style={{ background: "var(--cream)", color: "var(--maroon)", border: "1px solid var(--hairline-mid)" }}
          >
            About Me
          </span>
          <h2
            id="about-title"
            className="text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-tight tracking-tight"
          >
            Who <em style={{ color: "var(--maroon)" }}>I am.</em>
          </h2>

          <p
            className="mt-6 text-xl sm:text-2xl leading-snug max-w-[32ch]"
            style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
          >
            Most brands don&rsquo;t struggle with content. They struggle with
            direction. That&rsquo;s where I come in.
          </p>

          <div className="mt-6 space-y-4 text-base leading-relaxed max-w-[62ch]">
            <p>
              I&rsquo;m a marketing professional with experience across the US,
              UK, India and Nigerian markets, specializing in social media
              strategy, content marketing and community management.
            </p>
            <p>
              I help brands move from random posting to structured,
              results-driven marketing by understanding their audience, refining
              their messaging and building systems that actually convert.
            </p>
            <p>
              I work best with brands that value intentional growth over quick
              wins.
            </p>
          </div>

          <h3 className="mt-10 text-xl">Core skills</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full px-3.5 py-1.5 text-sm"
                style={{ background: "var(--cream)", border: "1px solid var(--hairline-mid)" }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
