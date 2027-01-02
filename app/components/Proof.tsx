"use client";

import Image from "next/image";
import { useState } from "react";
import { accounts, pieces, slideSrc, type Account, type Piece } from "@/lib/proof";
import { useReveal } from "../hooks/useReveal";
import SlideViewer from "./SlideViewer";

const [lead, ...others] = accounts;
const leadPieces = pieces.filter((p) => p.client === lead.name);
const otherPieces = pieces.filter((p) => p.client !== lead.name);

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4";
const bezel = { background: "var(--cream)", border: "1px solid var(--hairline-mid)" };
/** Back to front: how each fanned slide sits behind the first. */
const fan = [
  "z-30 group-hover:-translate-y-1",
  "z-20 translate-x-[34%] rotate-6 scale-90 group-hover:translate-x-[42%]",
  "z-10 -translate-x-[34%] -rotate-6 scale-90 group-hover:-translate-x-[42%]",
];

function InstagramLink({ account, color }: { account: Account; color: string }) {
  if (!account.href) return null;
  return (
    <a
      href={account.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${account.name} on Instagram`}
      className={`self-start inline-flex items-center min-h-11 text-sm font-medium underline-offset-4 ${focusRing}`}
      style={{ color, textDecorationLine: "underline" }}
    >
      View on Instagram
    </a>
  );
}

export default function Proof() {
  const sectionRef = useReveal(0.08);
  const [open, setOpen] = useState<Piece | null>(null);

  return (
    <section
      id="proof"
      ref={sectionRef}
      aria-labelledby="proof-title"
      className="relative px-6 sm:px-10 lg:px-16"
      style={{
        paddingTop: "var(--section-y)",
        paddingBottom: "var(--section-y)",
        background: "var(--cream-deep)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div data-reveal className="mb-12">
          <span
            className="inline-block mb-4 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium"
            style={{ ...bezel, color: "var(--maroon)" }}
          >
            Proof of Work
          </span>
          <h2 id="proof-title" className="text-[clamp(2.25rem,5vw,3.5rem)] font-normal leading-tight tracking-tight">
            The accounts
            <br />
            <em style={{ color: "var(--maroon)" }}>and the work itself.</em>
          </h2>
        </div>

        {/* Lead account: the result beside the carousels behind it */}
        <article
          data-reveal
          className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-14 p-6 sm:p-10 rounded-[2rem]"
          style={{ background: "var(--maroon)" }}
        >
          <div className="flex flex-col">
            <h3 className="text-3xl" style={{ color: "var(--cream)" }}>{lead.name}</h3>
            <p className="mt-2 text-sm" style={{ color: "rgba(250,246,241,0.75)" }}>{lead.role}</p>
            <p className="mt-8 lg:mt-auto lg:pt-10" style={{ color: "var(--cream)" }}>
              <strong
                className="block text-[clamp(4rem,8vw,6.5rem)] font-normal leading-none tracking-tight"
                style={{ fontFamily: "var(--font-dm-serif)", color: "var(--gold)" }}
              >
                {lead.stat}
              </strong>
              <span className="block mt-3 text-lg">{lead.statLabel}</span>
              <span className="block mt-1 text-lg">{lead.more}</span>
            </p>
            <p className="mt-6 mb-3 text-base leading-relaxed max-w-[44ch]" style={{ color: "rgba(250,246,241,0.8)" }}>
              {lead.detail}
            </p>
            <InstagramLink account={lead} color="var(--cream)" />
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-4 sm:grid-rows-2 gap-3">
            {leadPieces.map((p, i) => (
              <li key={p.title} className={i === 0 ? "col-span-2 sm:row-span-2" : ""}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Open carousel: ${p.title}, ${p.slides.length} slides`}
                  onClick={() => setOpen(p)}
                  className={`group relative block w-full h-full aspect-[4/5] overflow-hidden rounded-[0.75rem] cursor-pointer focus-visible:outline-gold ${focusRing}`}
                >
                  <Image
                    src={slideSrc(p, 0)}
                    alt=""
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 22rem, 88vw" : "(min-width: 1024px) 11rem, 44vw"}
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                </button>
              </li>
            ))}
          </ul>
        </article>

        {/* The other accounts */}
        <ul className="mt-5 grid md:grid-cols-3 gap-5">
          {others.map((a) => (
            <li key={a.name} data-reveal className="flex flex-col p-6 sm:p-8 rounded-[2rem]" style={bezel}>
              <h3 className="text-xl">{a.name}</h3>
              <p className="mt-1 text-sm">{a.role}</p>
              <strong
                className="mt-8 block text-[clamp(3rem,5vw,4rem)] font-normal leading-none tracking-tight"
                style={{ fontFamily: "var(--font-dm-serif)", color: "var(--maroon)" }}
              >
                {a.stat}
              </strong>
              <p className="mt-2 text-base">{a.statLabel}</p>
              {a.more && <p className="text-base">{a.more}</p>}
              <p className="mt-5 mb-3 text-sm leading-relaxed">{a.detail}</p>
              <div className="mt-auto">
                <InstagramLink account={a} color="var(--maroon)" />
              </div>
            </li>
          ))}
        </ul>

        {/* Work for other brands */}
        <h3 data-reveal className="mt-20 mb-8 text-3xl">More designs and writing</h3>
        <ul className="grid md:grid-cols-3 gap-x-5 gap-y-10">
          {otherPieces.map((p) => (
            <li key={p.title} data-reveal>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setOpen(p)}
                className={`group block w-full text-left cursor-pointer rounded-[2rem] focus-visible:outline-maroon ${focusRing}`}
              >
                <span
                  className="relative grid place-items-center aspect-[5/4] overflow-hidden rounded-[2rem]"
                  style={bezel}
                >
                  <span
                    className={`absolute inset-0 grid place-items-center ${p.peek?.length === 2 ? "-translate-x-[6%]" : ""}`}
                  >
                  {(p.peek ?? [0]).map((slide, i) => (
                    <span
                      key={slide}
                      className={`absolute h-[78%] aspect-[4/5] overflow-hidden rounded-[0.5rem] shadow-[0_8px_24px_rgba(28,20,16,0.18)] transition-transform duration-500 ease-spring motion-reduce:transition-none ${fan[i]}`}
                    >
                      <Image src={slideSrc(p, slide)} alt="" fill sizes="16rem" className="object-cover" />
                    </span>
                  ))}
                  </span>
                </span>
                <span
                  className="block mt-5 text-xl leading-snug group-hover:underline underline-offset-4"
                  style={{ fontFamily: "var(--font-dm-serif)", color: "var(--ink)" }}
                >
                  {p.title}
                </span>
                <span className="block mt-1 text-sm" style={{ color: "var(--ink-soft)" }}>
                  {p.client}. {p.kind}, {p.slides.length} {p.kind === "Article drafts" ? "pages" : "slides"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && <SlideViewer piece={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
