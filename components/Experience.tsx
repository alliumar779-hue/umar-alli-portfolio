
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const experience = [
  {
    number: "01",
    company: "Dala Innovations",
    role: "Product Designer",
    period: "Jul 2025 — Feb 2026",
    type: "Professional experience",
    description:
      "Worked on digital products across healthcare and fintech, contributing to product interfaces, prototypes, and design systems.",
  },
  {
    number: "02",
    company: "Hoop Interactive",
    role: "Product Designer",
    period: "Nov 2025 — Feb 2026",
    type: "Project-based",
    description:
      "Contributed product design work for client projects, including the homepage design for Khayest Cosmetics.",
  },
  {
    number: "03",
    company: "GAO Tech Inc.",
    role: "Product Design Intern",
    period: "Apr 2025 — May 2025",
    type: "Internship",
    description:
      "Gained practical experience contributing to digital product design and interface development.",
  },
];

const learning = [
  {
    institution: "Tecton Academy",
    programme: "Frontend Development",
    detail: "Technical training",
  },
  {
    institution: "PDU Africa",
    programme: "Product Design",
    detail: "Jul 2024 — Dec 2024",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#f5f5f2] px-5 py-24 text-[#101827] sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section introduction */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#101827]/15 pb-10 md:flex-row md:items-end">
          <div>
            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.2em] text-[#426bff]">
              The journey so far / 04
            </span>

            <h2 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
              Experience
              <br />
              <span className="font-normal italic">in progress.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#101827]/65">
            A record of the teams, projects, and learning experiences that
            have shaped how I approach product design.
          </p>
        </div>

        {/* Main content */}
        <div className="grid gap-16 lg:grid-cols-[1.5fr_0.8fr] lg:gap-24">
          {/* Professional experience */}
          <div>
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-[0.16em]">
                Selected experience
              </h3>
              <span className="text-xs text-[#101827]/45">2025 — 2026</span>
            </div>

            <div className="border-t border-[#101827]/20">
              {experience.map((item) => (
                <article
                  key={item.number}
                  className="group grid grid-cols-[42px_1fr] gap-4 border-b border-[#101827]/20 py-8 sm:grid-cols-[54px_1fr] sm:gap-6"
                >
                  <span className="pt-1 text-xs font-semibold tabular-nums text-[#426bff]">
                    / {item.number}
                  </span>

                  <div>
                    <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="text-2xl font-bold tracking-[-0.045em] transition-colors duration-200 group-hover:text-[#426bff] sm:text-3xl">
                          {item.company}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-[#101827]/65">
                          {item.role}
                        </p>
                      </div>

                      <span className="whitespace-nowrap text-xs font-medium text-[#101827]/50">
                        {item.period}
                      </span>
                    </div>

                    <p className="mb-4 max-w-xl text-sm leading-7 text-[#101827]/65">
                      {item.description}
                    </p>

                    <span className="inline-flex rounded-full border border-[#101827]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#101827]/60">
                      {item.type}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Learning */}
          <aside className="lg:border-l lg:border-[#101827]/15 lg:pl-10">
            <div className="mb-8">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.16em] text-[#426bff]">
                Always learning
              </span>
              <h3 className="text-3xl font-bold tracking-[-0.055em]">
                Education & training
              </h3>
            </div>

            <div className="space-y-0 border-t border-[#101827]/20">
              {learning.map((item, index) => (
                <article
                  key={item.institution}
                  className="border-b border-[#101827]/20 py-7"
                >
                  <span className="mb-5 block text-xs font-semibold text-[#426bff]">
                    0{index + 1}
                  </span>

                  <h4 className="text-xl font-bold tracking-[-0.035em]">
                    {item.institution}
                  </h4>

                  <p className="mt-2 text-sm text-[#101827]/70">
                    {item.programme}
                  </p>

                  <p className="mt-1 text-xs text-[#101827]/45">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 bg-[#101c35] p-7 text-white sm:p-8">
              <span className="mb-5 block text-xs font-bold uppercase tracking-[0.16em] text-[#8ea5ff]">
                Beyond the title
              </span>

              <h4 className="text-2xl font-bold leading-tight tracking-[-0.045em]">
                Design thinking.
                <br />
                Technical curiosity.
                <br />
                Continuous growth.
              </h4>

              <p className="mt-5 text-sm leading-7 text-white/60">
                I keep exploring how design and frontend development can
                work together to create better digital experiences.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
