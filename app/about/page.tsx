
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Get to know Umar Alli, a Product Designer based in Lagos, Nigeria.",
};

const experience = [
  {
    number: "01",
    role: "Product Designer",
    company: "Dala Innovations",
    period: "Jul 2025 — Feb 2026",
    description:
      "Worked on digital health and fintech experiences, contributing to product interfaces, prototypes and design systems.",
  },
  {
    number: "02",
    role: "Product Designer",
    company: "Hoop Interactive",
    period: "Nov 2025 — Feb 2026",
    description:
      "Contributed to client-facing design projects, including a homepage design for a cosmetics brand.",
  },
  {
    number: "03",
    role: "Product Design Intern",
    company: "GAO Tech",
    period: "Apr 2025 — May 2025",
    description:
      "Gained practical experience working on digital product interfaces and design tasks.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Product design",
    description:
      "Turning product requirements into clear, useful and considered digital experiences.",
    tags: ["Interface design", "Prototyping", "Responsive design"],
  },
  {
    number: "02",
    title: "UX thinking",
    description:
      "Understanding the problem, exploring user needs and making interface decisions with purpose.",
    tags: ["User flows", "Wireframing", "Product thinking"],
  },
  {
    number: "03",
    title: "Design systems",
    description:
      "Building reusable components and consistent visual patterns that make products easier to scale.",
    tags: ["Components", "Design libraries", "Consistency"],
  },
  {
    number: "04",
    title: "Frontend understanding",
    description:
      "Working with the fundamentals of the web to make design handoff and collaboration more practical.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#101827]">
      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-24 sm:px-10 sm:pt-32 lg:px-16 lg:pb-28">
        <div className="mb-10 flex items-center justify-between border-b border-[#101827]/20 pb-4 text-xs uppercase tracking-[0.2em]">
          <span>About me</span>
          <span>Based in Lagos, Nigeria</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr] lg:items-end">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-[#426bff]">
              A little context
            </p>
            <h1 className="max-w-5xl text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              I MAKE
              <br />
              COMPLEXITY
              <br />
              <span className="text-[#426bff]">FEEL SIMPLE.</span>
            </h1>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-xl leading-relaxed text-[#101827]/75 sm:text-2xl">
              I&apos;m Umar, a Product Designer interested in how thoughtful
              design can make digital products clearer, more useful and easier
              to navigate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#work"
                className="inline-flex items-center gap-3 rounded-full bg-[#101827] px-6 py-4 text-sm text-white transition hover:bg-[#426bff]"
              >
                Explore my work
                <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#101827]/25 px-6 py-4 text-sm transition hover:border-[#426bff] hover:text-[#426bff]"
              >
                Get in touch
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL INTRO */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[340px] overflow-hidden bg-[#dce4f5] sm:min-h-[480px]">
            <img
              src="/assets/Dala Care website screenshot (2).png"
              alt="Dala Care website design"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute bottom-5 left-5 bg-[#f5f5f2] px-4 py-3 text-xs uppercase tracking-[0.15em]">
              Digital health
            </div>
          </div>

          <div className="flex min-h-[340px] flex-col justify-between bg-[#101c35] p-7 text-white sm:min-h-[480px] sm:p-10">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/60">
              <span>My perspective</span>
              <ArrowDownRight size={20} />
            </div>
            <div>
              <p className="mb-5 text-sm uppercase tracking-[0.15em] text-[#8da7ff]">
                Design is more than appearance.
              </p>
              <h2 className="max-w-lg text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-5xl">
                It&apos;s about helping people understand what to do next.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-white/65">
                I&apos;m especially interested in products where clarity
                matters: healthcare, fintech and everyday digital services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:px-16 lg:py-32">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#426bff]">
            01 / How I think
          </p>
          <h2 className="mt-5 max-w-sm text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
            Good design starts with understanding.
          </h2>
        </div>

        <div className="max-w-2xl">
          <p className="text-xl leading-relaxed text-[#101827]/75 sm:text-2xl">
            Before thinking about screens, I want to understand the problem
            behind them. Who is this for? What are they trying to achieve?
            Where might the experience become confusing?
          </p>
          <p className="mt-6 text-lg leading-relaxed text-[#101827]/60">
            Those questions shape how I approach structure, hierarchy,
            interaction and visual design. I&apos;m still growing as a
            designer, but I care about making decisions I can explain rather
            than adding elements just because they look good.
          </p>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-[#e9ecf2] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#426bff]">
                02 / What I bring
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
                My toolkit.
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-[#101827]/60">
              A combination of product design practice and frontend knowledge
              that helps me think beyond individual screens.
            </p>
          </div>

          <div className="grid gap-px bg-[#101827]/15 sm:grid-cols-2">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="group bg-[#e9ecf2] p-7 transition-colors duration-300 hover:bg-white sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.15em] text-[#426bff]">
                    {item.number}
                  </span>
                  <MoveUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <h3 className="mt-12 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-[#101827]/65">
                  {item.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#101827]/15 px-3 py-2 text-xs text-[#101827]/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#426bff]">
              03 / The journey
            </p>
            <h2 className="mt-5 max-w-sm text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
              Where I&apos;ve been learning.
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-[#101827]/60">
              Each experience has helped me understand a little more about
              design, collaboration and building digital products.
            </p>
          </div>

          <div className="border-t border-[#101827]/20">
            {experience.map((item) => (
              <article
                key={item.number}
                className="grid gap-4 border-b border-[#101827]/20 py-8 sm:grid-cols-[55px_1fr_auto] sm:gap-6"
              >
                <span className="text-xs text-[#426bff]">{item.number}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#101827]/55">
                    {item.company}
                  </p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#101827]/65">
                    {item.description}
                  </p>
                </div>
                <span className="text-xs text-[#101827]/50 sm:pt-2">
                  {item.period}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUTSIDE DESIGN */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10 lg:px-16">
        <div className="grid overflow-hidden bg-[#dce4f5] md:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-16">
            <p className="text-xs uppercase tracking-[0.2em] text-[#426bff]">
              04 / Outside the screen
            </p>
            <div className="mt-16">
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
                Curiosity doesn&apos;t stop at design.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-[#101827]/65">
                Outside product design, I enjoy films, football tactics,
                philosophy and exploring how people think and make decisions.
                Those interests keep me curious about the world beyond a
                design tool.
              </p>
            </div>
          </div>

          <div className="grid min-h-[320px] grid-cols-2 gap-px bg-[#101827]/10">
            <div className="flex flex-col justify-between bg-[#101c35] p-6 text-white sm:p-8">
              <span className="text-xs uppercase tracking-[0.15em] text-white/50">
                Interest 01
              </span>
              <span className="text-2xl font-medium tracking-tight sm:text-3xl">
                Cinema
              </span>
            </div>
            <div className="flex flex-col justify-between bg-[#426bff] p-6 text-white sm:p-8">
              <span className="text-xs uppercase tracking-[0.15em] text-white/65">
                Interest 02
              </span>
              <span className="text-2xl font-medium tracking-tight sm:text-3xl">
                Football
              </span>
            </div>
            <div className="flex flex-col justify-between bg-white p-6 text-[#101827] sm:p-8">
              <span className="text-xs uppercase tracking-[0.15em] text-[#101827]/45">
                Interest 03
              </span>
              <span className="text-2xl font-medium tracking-tight sm:text-3xl">
                Philosophy
              </span>
            </div>
            <div className="flex flex-col justify-between bg-[#c3d0ed] p-6 text-[#101827] sm:p-8">
              <span className="text-xs uppercase tracking-[0.15em] text-[#101827]/45">
                Interest 04
              </span>
              <span className="text-2xl font-medium tracking-tight sm:text-3xl">
                Technology
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101c35] px-5 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8da7ff]">
              Have something in mind?
            </p>
            <h2 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.065em] sm:text-7xl">
              LET&apos;S MAKE
              <br />
              SOMETHING
              <br />
              <span className="text-[#8da7ff]">MEANINGFUL.</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-4 rounded-full bg-[#426bff] px-7 py-5 text-sm transition hover:bg-white hover:text-[#101827]"
          >
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
