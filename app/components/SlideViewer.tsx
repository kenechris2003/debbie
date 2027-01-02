"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { slideSrc, type Piece } from "@/lib/proof";

const GAP = 24;

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={flip ? "rotate-180" : ""}>
      <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const round =
  "grid place-items-center size-12 rounded-full cursor-pointer transition-colors duration-200 text-cream bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-default disabled:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Full-screen viewer: one slide in focus, its neighbours dimmed beside it. */
export default function SlideViewer({ piece, onClose }: { piece: Piece; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const last = piece.slides.length - 1;
  const unit = piece.kind === "Article drafts" ? "Page" : "Slide";

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    close.current?.focus();
  }, []);

  const step = () => ((strip.current?.firstElementChild as HTMLElement)?.offsetWidth ?? 1) + GAP;
  const go = (i: number) => {
    const next = Math.max(0, Math.min(last, i));
    target.current = next;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.current?.scrollTo({ left: next * step(), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="viewer-title"
      onClose={onClose}
      onKeyDown={(e) => {
        const move = { ArrowRight: target.current + 1, ArrowLeft: target.current - 1, Home: 0, End: last }[e.key];
        if (move === undefined) return;
        e.preventDefault();
        go(move);
      }}
      className="m-0 w-screen h-dvh max-w-none max-h-none overflow-hidden outline-none bg-espresso"
    >
      <div className="h-full grid grid-rows-[auto_minmax(0,1fr)_auto] grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 py-4 sm:py-6">
        <div className="flex items-start justify-between gap-6 px-4 sm:px-8">
          <div>
            <h3 id="viewer-title" className="text-xl sm:text-2xl" style={{ color: "var(--cream)" }}>
              {piece.title}
            </h3>
            <p className="mt-1 text-sm" style={{ color: "rgba(250,246,241,0.7)" }}>
              {piece.client}. {piece.kind}
            </p>
          </div>
          <button ref={close} type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`shrink-0 ${round}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul
          ref={strip}
          onScroll={(e) => setActive(Math.max(0, Math.min(last, Math.round(e.currentTarget.scrollLeft / step()))))}
          onScrollEnd={(e) => {
            target.current = Math.max(0, Math.min(last, Math.round(e.currentTarget.scrollLeft / step())));
          }}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="viewer-strip flex items-center overflow-x-auto overflow-y-hidden snap-x snap-mandatory"
          style={{ gap: GAP }}
        >
          {piece.slides.map((s, i) => (
            <li
              key={s.alt}
              onClick={() => i !== active && go(i)}
              className={`viewer-slide snap-center shrink-0 transition-opacity duration-300 ${i === active ? "" : "opacity-30 cursor-pointer"}`}
            >
              <Image
                src={slideSrc(piece, i)}
                alt={s.alt}
                width={1080}
                height={1350}
                sizes="(min-width: 640px) 40rem, 86vw"
                loading={Math.abs(i - active) <= 2 ? "eager" : "lazy"}
                className="block w-full h-auto rounded-[0.5rem]"
              />
            </li>
          ))}
        </ul>

        <div className="px-4 sm:px-8 grid gap-4 justify-items-center">
          <div className="flex items-center gap-5">
            <button type="button" aria-label="Previous" disabled={active === 0} onClick={() => go(target.current - 1)} className={round}>
              <Arrow flip />
            </button>
            <p className="min-w-24 text-center text-sm tabular-nums" aria-live="polite" style={{ color: "var(--cream)" }}>
              {unit} {active + 1} of {last + 1}
            </p>
            <button type="button" aria-label="Next" disabled={active === last} onClick={() => go(target.current + 1)} className={round}>
              <Arrow />
            </button>
          </div>
          <ul className="viewer-thumbs w-full flex justify-center gap-2">
            {piece.slides.map((s, i) => (
              <li key={s.alt} className="flex-1 min-w-0 max-w-12">
                <button
                  type="button"
                  aria-label={`${unit} ${i + 1}`}
                  aria-current={i === active || undefined}
                  onClick={() => go(i)}
                  className={`block w-full cursor-pointer rounded-[0.25rem] overflow-hidden transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${i === active ? "ring-2 ring-gold" : "opacity-50 hover:opacity-100"}`}
                >
                  <Image src={slideSrc(piece, i)} alt="" width={96} height={120} sizes="48px" className="block w-full h-auto" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
