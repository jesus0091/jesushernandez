"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Plus } from "@/components/icons";
import { useNearViewport } from "@/components/motion/useNearViewport";
import { getLenis, prefersReducedMotion, setupGsap } from "@/lib/motion";
import SectionHeading from "../motion/SectionHeading";
import SectionLabel from "../SectionLabel";

type Entry = { title?: string; body: string };
type Job = {
  company: string;
  /** The job I'm in now: gets a "Present" tag. */
  current?: boolean;
  client?: string;
  role: string;
  entries: Entry[];
};

// Logos by company; a card without one shows the name alone.
const LOGOS: Record<string, string> = {
  "Resto Experience": "/images/experience/resto-experience.svg",
  KoolUncle: "/images/experience/kooluncle.png",
  "Move The Chain": "/images/experience/move-the-chain-mark.png",
};

// Each card wears its company's colour. Resto: the orange-to-ember gradient of
// its site's CTA sections. KoolUncle: OneUp's yellow, with ink text (white
// falls short of AA on it) and OneUp's mark as a watermark. Move The Chain:
// the dark red of its site.
type Skin = { card: string; role: string; watermark?: string };
// Company names and the headings inside the modals: semibold, as on Resto's site.
const TITLE = "font-semibold tracking-[-0.03em]";
const SKINS: Record<string, Skin> = {
  "Resto Experience": {
    card: "bg-[#9a2c0b] bg-[linear-gradient(150deg,#e04d1e_0%,#9a2c0b_55%,#3a1206_100%)] text-white",
    role: "text-white/80",
  },
  KoolUncle: {
    card: "bg-[#f2b705] text-[var(--color-ink-1)]",
    role: "text-[var(--color-ink-1)]",
    watermark: "/images/experience/oneup-mark.png",
  },
  "Move The Chain": { card: "bg-[#b31426] text-white", role: "text-white/80" },
};
const DEFAULT_SKIN: Skin = { card: "bg-white text-[var(--color-ink-1)]", role: "text-[var(--color-ink-4)]" };

/**
 * Where and for whom: three cards in a row (the current job a little wider),
 * each in its brand colour.
 * A card shows the logo at the top and the company and role at the foot; a click
 * opens a modal in the company's colours with what I did there and its case
 * studies. The cards rise in one after another as the row comes up.
 */
export default function Experience() {
  const t = useTranslations("experience");
  const rootRef = useRef<HTMLElement | null>(null);
  const near = useNearViewport(rootRef);
  const jobs = t.raw("jobs") as Job[];

  useLayoutEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const gsap = setupGsap();

    const ctx = gsap.context(() => {
      // Scrubbed, so it plays forward as the row scrolls in and rewinds as it
      // scrolls back out. Each card opens upward like a curtain while it
      // rises; then its logo, name and role come in, and OneUp's mark swings
      // into place.
      const cards = gsap.utils.toArray<HTMLElement>("[data-job]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "[data-jobs]", start: "top 100%", end: "top 45%", scrub: 0.8 },
      });
      cards.forEach((card, i) => {
        const at = i * 0.18;
        tl.fromTo(
          card,
          { clipPath: "inset(100% 0% 0% 0% round 28px)", y: 120 },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", y: 0, ease: "power3.out", duration: 1 },
          at
        )
          .from(card.querySelector("[data-job-top]"), { autoAlpha: 0, y: 24, ease: "power2.out", duration: 0.6 }, at + 0.35)
          .from(card.querySelector("[data-job-name]"), { autoAlpha: 0, y: 40, ease: "power2.out", duration: 0.6 }, at + 0.45);
        const mark = card.querySelector(":scope > [data-job-mark]");
        if (mark) tl.from(mark, { rotation: -40, yPercent: 25, autoAlpha: 0, ease: "power2.out", duration: 0.8 }, at + 0.3);
      });
    }, root);

    return () => ctx.revert();
  }, [near]);

  return (
    <section id="experience" ref={rootRef} className="relative scroll-mt-20 pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8">
        <div className="mb-6 flex flex-col gap-6 md:mb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <SectionLabel>{t("label")}</SectionLabel>
            <SectionHeading className="text-2xl sm:text-3xl md:text-6xl leading-[0.98] font-light tracking-[-0.035em] text-[var(--black)]">
              {t.rich("heading", { b: (chunks) => <b className="font-black">{chunks}</b> })}
            </SectionHeading>
          </div>
          <p className="max-w-[480px] text-lg text-pretty text-[var(--muted)]">{t("lead")}</p>
        </div>

        <ol data-jobs className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
          {jobs.map((job, i) => (
            <JobCard key={job.company} job={job} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * One company: the card and its modal. The card keeps its own state so opening
 * it re-renders only the card: re-rendering the section would touch the heading,
 * whose lines SplitText has already rearranged, and React would trip over them.
 */
function JobCard({ job, index }: { job: Job; index: number }) {
  const t = useTranslations("experience");
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const skin = SKINS[job.company] ?? DEFAULT_SKIN;
  const titleId = `job-${index}-title`;

  // The page holds still behind the modal: Lenis stops and the root can't scroll.
  const lock = (on: boolean) => {
    const lenis = getLenis();
    if (on) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = on ? "hidden" : "";
  };
  const openModal = () => {
    dialogRef.current?.showModal();
    lock(true);
  };
  // Leaving the page with it open (a case study link) must not leave it locked.
  useEffect(() => () => lock(false), []);

  return (
    <li
      data-job
      className={`relative isolate flex min-h-[260px] flex-col overflow-hidden rounded-card p-6 md:p-8 lg:min-h-[300px] motion-safe:transition-[translate] motion-safe:duration-500 motion-safe:ease-out pointer-fine:hover:-translate-y-1.5 ${skin.card}`}
    >
      <Grain />
      {skin.watermark && <Watermark src={skin.watermark} card />}

      {/* The whole card opens the modal: the button stretches over it. */}
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openModal}
        className="absolute inset-0 z-10 cursor-pointer rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
      >
        <span className="sr-only">{t("open", { company: job.company })}</span>
      </button>

      {/* Logo (and the "Present" tag on the current job) at the top, a plus in the corner. */}
      <div data-job-top className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {LOGOS[job.company] && <Logo src={LOGOS[job.company]} />}
          {job.current && <Present label={t("current")} />}
        </div>
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-current/30">
          <Plus size={20} />
        </span>
      </div>

      {/* Company and role at the foot, at least 40px under the logo. */}
      <div data-job-name className="mt-auto pt-10">
        <h3 className={`text-[1.75rem] md:text-[clamp(1.75rem,2.3vw,2.25rem)] leading-[1.05] ${TITLE}`}>
          {job.company}
        </h3>
        {job.client && <p className="mt-1 text-lg opacity-80">{job.client}</p>}
        <p className={`mt-2 font-mono text-base uppercase tracking-[0.06em] ${skin.role}`}>{job.role}</p>
      </div>

      {/* The modal: the card blown up into a poster for the company. Native
          dialog, so focus stays inside and Escape closes it; a click on the
          backdrop closes it too. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => lock(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-[calc(100svh-2rem)] w-[min(100%-2rem,56rem)] overflow-visible bg-transparent p-0 text-left backdrop:bg-black/60 motion-safe:transition-[opacity,scale,display,overlay] motion-safe:transition-discrete motion-safe:duration-300 motion-safe:ease-out open:opacity-100 open:scale-100 starting:open:opacity-0 starting:open:scale-95"
      >
        <div className={`relative isolate max-h-[calc(100svh-2rem)] overflow-y-auto overscroll-contain rounded-card p-6 [scrollbar-width:none] sm:p-10 md:p-12 ${skin.card}`}>
          <Grain />
          {skin.watermark && <Watermark src={skin.watermark} big />}

          <div className="flex items-start justify-between gap-4">
            {LOGOS[job.company] ? <Logo src={LOGOS[job.company]} big /> : <span aria-hidden />}
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-current/30 transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              <Plus size={22} className="rotate-45" />
              <span className="sr-only">{t("close")}</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
            <p className={`font-mono text-base uppercase tracking-[0.06em] ${skin.role}`}>{job.role}</p>
            {job.current && <Present label={t("current")} />}
          </div>
          <h2
            id={titleId}
            className={`mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.92] text-balance ${TITLE}`}
          >
            {job.company}
          </h2>
          {job.client && <p className="mt-3 text-xl opacity-80">{job.client}</p>}

          <div className="mt-8 h-px bg-current opacity-20 md:mt-10" />

          <div className={`mt-8 grid gap-6 ${job.entries.length > 1 ? "md:grid-cols-2 md:gap-12" : ""}`}>
            {job.entries.map((entry, j) => (
              <div key={j} className="flex flex-col gap-2">
                {entry.title && <h3 className={`text-2xl ${TITLE}`}>{entry.title}</h3>}
                <p className="text-xl leading-[1.5] text-pretty">{entry.body}</p>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </li>
  );
}

/** The page grain, strong, over a card's colour. */
function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--grain-image)] bg-[size:var(--grain-size)_var(--grain-size)] mix-blend-overlay"
    />
  );
}

/** A brand mark in the card's text colour, faint and oversized in a corner. */
function Watermark({ src, big = false, card = false }: { src: string; big?: boolean; card?: boolean }) {
  return (
    <span
      aria-hidden
      data-job-mark={card || undefined}
      style={{ mask: `url(${src}) center / contain no-repeat`, WebkitMask: `url(${src}) center / contain no-repeat` }}
      className={`pointer-events-none absolute top-1/2 -z-10 aspect-[233/400] -translate-y-1/2 rotate-[-12deg] bg-current opacity-[0.1] ${
        big ? "right-6 h-[80%] md:right-12" : "right-6 h-[110%] md:right-10"
      }`}
    />
  );
}

function Logo({ src, big = false }: { src: string; big?: boolean }) {
  return (
    <span className={`grid place-items-center bg-white ${big ? "size-16 rounded-[18px] p-3" : "size-14 rounded-2xl p-2.5"}`}>
      <Image src={src} alt="" width={big ? 40 : 36} height={big ? 40 : 36} className="size-full object-contain" />
    </span>
  );
}

/** "Present": a small tag with a dot, on the current job. */
function Present({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-ink-1)] py-2 pr-3.5 pl-3 font-mono text-base uppercase leading-none tracking-[0.08em] text-[var(--color-bg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_20px_-8px_rgba(0,0,0,0.5)]">
      <span aria-hidden className="live-dot relative grid size-2.5 place-items-center">
        <span className="size-2.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_1px_rgba(74,222,128,0.7)]" />
      </span>
      {label}
    </span>
  );
}
