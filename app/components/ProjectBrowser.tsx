"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import type { EditedLine, Slide } from "@/lib/projects";
import Edited from "./Edited";

export type Card = {
  slug: string;
  title: string;
  sector: string;
  categories: string[];
  note?: string;
  line?: EditedLine;
  headline?: string;
  cover?: Slide;
  stat?: string;
};

export default function ProjectBrowser({
  cards,
  filters,
}: {
  cards: Card[];
  filters: { id: string; label: string; count: number }[];
}) {
  const [active, setActive] = useState("all");
  const shown = cards.filter(
    (c) => active === "all" || c.categories.includes(active),
  );

  function choose(id: string) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return setActive(id);
    document.startViewTransition(() => flushSync(() => setActive(id)));
  }

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by type">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => choose(f.id)}
          >
            {f.label} <span>{f.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown.length} projects shown
      </p>
      <ul className="cards">
        {shown.map((c, i) => (
          <li key={c.slug} style={{ viewTransitionName: `card-${c.slug}` }}>
            <Link href={`/work/${c.slug}`} className="card">
              <div className={c.cover ? "card__page" : "card__page card__page--draft"}>
                {c.cover ? (
                  <Image
                    src={c.cover.src}
                    alt=""
                    width={1080}
                    height={1350}
                    loading={i < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 60rem) 24rem, (min-width: 36rem) 46vw, 92vw"
                  />
                ) : (
                  <>
                    <p>{c.line ? <Edited line={c.line} /> : c.headline}</p>
                    {c.stat && <p className="card__stat">{c.stat}</p>}
                  </>
                )}
              </div>
              <h2>{c.title}</h2>
              <p>
                {c.sector}
                {c.note && <em>{c.note}</em>}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
