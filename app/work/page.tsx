
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import { projects } from "@/lib/projects";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Product design case studies, interface explorations and selected visual work by Umar Alli.",
};

const projectOrder = [
  "dala-care",
  "dala-trading-ai",
  "khayest-cosmetics",
  "klyx-transport",
];

const projectDetails: Record<
  string,
  {
    year: string;
    problem?: string;
    highlights: string[];
    figma?: string;
  }
> = {
  "dala-care": {
    year: "2025",
    problem:
      "Patient-facing healthcare interactions needed to be easier to understand and navigate.",
    highlights: ["48 team survey respondents"],
  },
  "dala-trading-ai": {
    year: "2025",
    problem:
      "Trading information and AI-assisted signals needed a clearer, more approachable mobile experience.",
    highlights: ["6 → 4 onboarding steps", "~10 trader interviews"],
  },
  "khayest-cosmetics": {
    year: "2025",
    problem:
      "An e-commerce brand experiencing low traffic needed a clearer, more engaging homepage presentation.",
    highlights: ["3 homepage iterations", "1 design selected for implementation"],
  },
  "klyx-transport": {
    year: "2026",
    highlights: ["~30 screens", "Passenger and driver experiences"],
    figma:
      "https://www.figma.com/design/BZeRCXOTtR5C5zlpGJcJhS/KLYX-APP?node-id=0-1&t=ejIMYYYBtf6xcc0i-1",
  },
};

export default function WorkPage() {
  const orderedProjects = projectOrder
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(
      (project): project is (typeof projects)[number] =>
        project !== undefined
    );

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f5f2] text-[#101827]">
      {/* Page introduction */}
      <section className="section-shell pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="mb-10 flex items-center justify-between border-b border-[#101827]/20 pb-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#426bff] sm:text-xs">
            (02) / Portfolio
          </span>

          <span className="font-mono text-[10px] text-[#101827]/45 sm:text-xs">
            2025 — 2026
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <h1 className="text-[clamp(5rem,15vw,12rem)] font-medium leading-[0.76] tracking-[-0.105em]">
            WORK<span className="text-[#426bff]">.</span>
          </h1>

          <p className="max-w-xl pb-2 text-base leading-8 text-[#101827]/65 sm:text-lg sm:leading-9">
            Product design focused on solving real user problems through
            thoughtful decisions, functional interfaces, and meaningful
            digital experiences
          </p>
        </div>

        <div className="mt-16 border-t border-[#101827]/20 pt-7 sm:mt-24">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-5">
            <div>
              <p className="text-xs font-medium text-[#101827]/50">
                Design experience
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
                Product design
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#101827]/50">
                Case studies
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
                04
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#101827]/50">
                Selected projects
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
                06
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section
        id="case-studies"
        className="section-shell scroll-mt-24 pb-24 sm:pb-32"
      >
        <div className="mb-8 flex items-center justify-between border-b border-[#101827]/20 pb-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">
            Case studies
          </h2>

          <span className="font-mono text-[10px] text-[#101827]/45">
            01 — 04
          </span>
        </div>

        <div>
          {orderedProjects.map((project, index) => {
            const details = projectDetails[project.slug];

            if (!details) return null;

            return (
              <article
                key={project.slug}
                className="grid gap-7 border-b border-[#101827]/20 py-10 sm:py-12 lg:grid-cols-[0.2fr_1fr_0.65fr] lg:gap-10 lg:py-14"
              >
                <div className="flex items-start justify-between lg:block">
                  <span className="font-mono text-xs text-[#426bff]">
                    / 0{index + 1}
                  </span>

                  <span className="font-mono text-xs text-[#101827]/45 lg:mt-5 lg:block">
                    {details.year}
                  </span>
                </div>

                <div>
                  <h3 className="max-w-2xl text-3xl font-semibold leading-[1.05] tracking-[-0.065em] sm:text-4xl lg:text-5xl">
                    {project.title}
                  </h3>

                  {details.problem && (
                    <div className="mt-7 max-w-2xl">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#101827]/40">
                        The challenge
                      </p>
                      <p className="text-sm leading-7 text-[#101827]/65 sm:text-base">
                        {details.problem}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {details.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="border border-[#101827]/15 px-3 py-2 text-[10px] font-medium text-[#101827]/65 sm:text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-5 lg:items-end">
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#101827]/40">
                    {project.category}
                  </span>

                  <div className="flex flex-wrap items-center gap-5">
                    {details.figma && (
                      <a
                        href={details.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#101827]/65 transition-colors hover:text-[#426bff]"
                      >
                        Figma file
                        <ExternalLink size={14} />
                      </a>
                    )}

                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-3 bg-[#101827] px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#426bff]"
                    >
                      Read case study
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Snapshots */}
      <section
        id="snapshots"
        className="scroll-mt-24 border-t border-[#101827]/15 bg-[#eeefeb] py-20 sm:py-28"
      >
        <div className="section-shell">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#426bff]">
                / Selected visual work
              </p>

              <h2 className="text-[clamp(3.5rem,9vw,7rem)] font-medium leading-[0.85] tracking-[-0.085em]">
                SNAPSHOTS<span className="text-[#426bff]">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#101827]/60">
              A collection of visual explorations, brand work and interface
              studies beyond my main case studies.
            </p>
          </div>

          <div className="border-t border-[#101827]/15 pt-8">
            <Gallery />
          </div>
        </div>
      </section>
    </main>
  );
}
