"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { useNearViewport } from "@/components/motion/useNearViewport";
import { prefersReducedMotion, setupGsap } from "@/lib/motion";
import SectionHeading from "../motion/SectionHeading";
import SectionLabel from "../SectionLabel";

type Entry = { title?: string; body: string };
type Job = {
  company: string;
  client?: string;
  role: string;
  entries: Entry[];
};

// Logos by company; a row without one shows the name alone.
const LOGOS: Record<string, string> = {
  "Resto Experience": "/images/experience/resto-experience.svg",
  KoolUncle: "/images/experience/kooluncle.png",
  "Move The Chain": "/images/experience/move-the-chain-mark.png",
};

/**
 * Where and for whom: one row per company or client. Each divider grows across
 * with the scroll and the row rises in, as in Skills.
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
    const q = gsap.utils.selector(root);

    const ctx = gsap.context(() => {
      q<HTMLElement>("[data-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: line, start: "top bottom", end: "top 50%", scrub: 0.6 } }
        );
      });
      q<HTMLElement>("[data-job]").forEach((row) => {
        gsap.from(row.querySelectorAll("[data-rise]"), {
          autoAlpha: 0,
          y: 16,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [near]);

  return (
    <section id="experience" ref={rootRef} className="relative scroll-mt-20 pt-20 md:pt-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-8">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <SectionLabel>{t("label")}</SectionLabel>
            <SectionHeading className="text-2xl sm:text-3xl md:text-6xl leading-tighter font-semibold tracking-title text-[var(--black)]">
              {t("heading")}
            </SectionHeading>
          </div>
          <p className="max-w-[480px] text-lg text-pretty text-[var(--muted)]">{t("lead")}</p>
        </div>

        <ol className="relative">
          {jobs.map((job) => (
            <li
              key={job.company}
              data-job
              className="relative grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-6"
            >
              <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-black/15" />

              {/* Logo centred on the name; the client line sits under the name. */}
              <div data-rise className="grid grid-cols-[auto_1fr] content-start items-center gap-x-3 gap-y-1 md:col-span-4">
                {LOGOS[job.company] ? (
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-black/[0.06] bg-white p-1.5 md:size-10">
                    <Image src={LOGOS[job.company]} alt="" width={28} height={28} className="size-full object-contain" />
                  </span>
                ) : (
                  <span aria-hidden />
                )}
                <h3 className="text-2xl md:text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--black)]">
                  {job.company}
                </h3>
                {job.client && <p className="col-start-2 text-lg text-[var(--color-ink-4)]">{job.client}</p>}
              </div>

              <div className="flex min-w-0 flex-col gap-4 md:col-span-8">
                <p data-rise className="text-xl font-semibold text-[var(--black)]">
                  {job.role}
                </p>
                {job.entries.map((entry, i) => (
                  <div key={i} data-rise className="flex flex-col gap-1.5">
                    <p className="text-lg text-pretty text-[var(--color-ink-2)]">
                      {entry.title && <strong className="font-semibold text-[var(--black)]">{entry.title} </strong>}
                      {entry.body}
                    </p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <span aria-hidden className="block h-px bg-black/15" />
      </div>
    </section>
  );
}
