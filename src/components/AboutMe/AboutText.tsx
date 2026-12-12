"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { useNearViewport } from "@/components/motion/useNearViewport";
import { prefersReducedMotion, setupGsap } from "@/lib/motion";
import { useRecede } from "../motion/useRecede";
import SectionLabel from "../SectionLabel";

type Fact = { term: string; value: string };

/**
 * About, kept short: one paragraph that writes itself in word by word (the
 * entrance from the Resto Experience AI audit: each word rises out of a blur in
 * orange and settles in its own color), the portrait beside it at its height,
 * and four facts.
 */
export default function AboutText() {
  const t = useTranslations("about");
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const near = useNearViewport(sectionRef);

  useRecede(sectionRef, contentRef);

  const facts = t.raw("facts") as Fact[];
  // Each word is its own inline block (for the entrance), which text-wrap can't
  // balance; glue the last two together so the paragraph never ends on one word.
  const words = (text: string) => {
    const w = text.split(" ");
    return w.length > 2 ? [...w.slice(0, -2), w.slice(-2).join("\u00a0")] : w;
  };
  const lead = words(t("lead"));
  const body = words(t("body"));

  useLayoutEffect(() => {
    if (!near) return;
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;
    const gsap = setupGsap();

    const ctx = gsap.context(() => {
      // Everything here is scrubbed: it plays forward as the section scrolls in
      // and rewinds when it scrolls back out, instead of firing once.
      //
      // Word by word: up 0.35em, from orange to the paragraph's own color. No
      // blur: a scrubbed blur on every word stutters while scrolling.
      const text = root.querySelector<HTMLElement>("[data-about-text]")!;
      const em = parseFloat(getComputedStyle(text).fontSize);
      gsap.from(text.querySelectorAll("[data-word]"), {
        opacity: 0.08,
        y: 0.35 * em,
        color: "#ff6600",
        ease: "power2.out",
        stagger: 0.04,
        scrollTrigger: { trigger: text, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
      });
      // The portrait opens from the bottom while the photo settles from a zoom.
      const portrait = root.querySelector<HTMLElement>("[data-portrait]")!;
      const scrub = { trigger: portrait, start: "top 92%", end: "top 40%", scrub: 0.6 };
      gsap.fromTo(portrait, { clipPath: "inset(100% 0 0 0 round 28px)" }, { clipPath: "inset(0% 0 0 0 round 28px)", ease: "power2.out", scrollTrigger: scrub });
      gsap.fromTo(portrait.querySelector("img"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: scrub });
      gsap.from("[data-fact]", {
        autoAlpha: 0,
        y: 32,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: { trigger: "[data-facts]", start: "top 95%", end: "top 65%", scrub: 0.6 },
      });
    }, root);

    return () => ctx.revert();
  }, [near]);

  const renderWords = (words: string[], tone: string) =>
    words.map((w, i) => (
      <span key={i}>
        <span data-word className={`inline-block ${tone}`}>
          {w}
        </span>{" "}
      </span>
    ));

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-20 pt-28 pb-20 md:pt-40 md:pb-32">
      <div ref={contentRef} className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 md:px-8">
        <SectionLabel>{t("label")}</SectionLabel>

        {/* The portrait sits left of the paragraph and takes its height. Phones get a short
            band framed on the face, above the text. */}
        <div className="flex flex-col gap-6 md:flex-row md:items-stretch md:gap-12">
          <div
            data-portrait
            className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-card bg-[var(--color-line-1)] md:aspect-auto md:min-h-[360px] md:w-[clamp(240px,24vw,360px)]"
          >
            <Image
              src="/images/about_me.webp"
              alt="Jesús Hernández"
              fill
              className="object-cover object-[50%_15%]"
              sizes="(max-width: 768px) 100vw, 360px"
            />
            {/* Film grain over the portrait, like the rest of the page. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[image:var(--grain-image)] bg-[size:var(--grain-size)_var(--grain-size)] opacity-75 mix-blend-overlay"
            />
          </div>

          <p
            data-about-text
            className="min-w-0 max-w-[1040px] self-center text-2xl md:text-[clamp(1.75rem,1.1rem+1.35vw,2.625rem)] leading-[1.25] font-medium tracking-[-0.02em] text-pretty"
          >
            {renderWords(lead, "font-extrabold tracking-[-0.03em] text-[var(--black)]")}
            {renderWords(body, "text-[var(--color-ink-4)]")}
          </p>
        </div>

        {/* One row of four from lg up, split by vertical rules; two by two, then stacked, below. */}
        <dl data-facts className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:border-t lg:border-[var(--color-line-2)] lg:pt-7">
          {facts.map((f, i) => (
            <div
              key={f.term}
              data-fact
              className={`flex flex-col gap-2.5 border-t border-[var(--color-line-2)] py-5 lg:border-t-0 lg:py-1 ${
                i === 0 ? "lg:pr-8" : "lg:border-l lg:px-8"
              } ${i % 2 === 1 ? "sm:pl-8" : ""}`}
            >
              <dt className="font-mono text-base uppercase text-[var(--color-ink-4)]">{f.term}</dt>
              <dd className="text-2xl leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--black)]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
