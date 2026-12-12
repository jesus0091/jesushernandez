"use client";

import { ArrowRight, Briefcase } from "@/components/icons";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LinkOut } from "./LatestsProjects";
import CoverMosaic from "../Works/CoverMosaic";

export type Category = "frontend" | "design";

export type Project = {
  id: string;
  productName: string;
  stack: string[];
  cover: string;
  mosaic?: string[];
  category: Category;
  links?: LinkOut[];
};

export default function ProjectCard({ project }: { project: Project }) {
  const p = project;
  const t = useTranslations("projects");
  const role = t(`items.${p.id}.role`);

  return (
    <Link
      href={`/works/${p.id}`}
      className="group relative block overflow-hidden rounded-card p-1.5 border border-black/[0.06] bg-white transition-colors duration-300 ease-out hover:border-black/[0.12]"
    >
      <article>
        {/* Covers are exported at 1600×707, inset 6px so the card frames them. */}
        <div className="relative aspect-[1600/707] w-full overflow-hidden rounded-[calc(var(--radius-card)-6px)] bg-zinc-100">
          {p.mosaic ? (
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <CoverMosaic tiles={p.mosaic} />
            </div>
          ) : (
            <Image
              src={p.cover}
              alt={t("coverAlt", { title: t(`items.${p.id}.title`) })}
              fill
              sizes="(max-width: 768px) 100vw, 860px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority={p.id === "ristario"}
            />
          )}

        </div>

        <div className="flex items-center justify-between gap-4 px-3.5 md:px-4.5 pt-4 md:pt-5 pb-3.5 md:pb-4.5">
          <div>
            <h3 className="text-lg md:text-xl font-semibold leading-tight tracking-title text-[var(--black)]">
              {p.productName}
            </h3>

            <p className="mt-2 flex items-center gap-2 text-base md:text-lg leading-none text-[var(--muted)]">
              <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)]">
                <Briefcase size={15} />
              </span>
              {role}
            </p>
          </div>

          <span
            aria-hidden
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--black)] text-white opacity-0 translate-y-1 transition-[opacity,translate] duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0"
          >
            <ArrowRight size={16} />
          </span>
        </div>
      </article>
    </Link>
  );
}
