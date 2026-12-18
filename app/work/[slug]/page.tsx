
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { projects } from "@/lib/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.intro,
  };
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="text-xs font-medium text-[#426bff]">{number}</span>
      <span className="h-px w-8 bg-[#101827]/20" />
      <span className="text-xs uppercase tracking-[0.18em] text-[#101827]/55">
        {children}
      </span>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  const previousProject =
    projectIndex > 0 ? projects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  const heroMedia = project.media[0];
  const remainingMedia = project.media.slice(1);

  return (
    <article className="min-h-screen overflow-hidden bg-[#f5f5f2] text-[#101827]">
      {/* BACK NAVIGATION */}
      <div className="mx-auto max-w-[1440px] px-5 pt-8 sm:px-10 lg:px-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#101827]/55 transition hover:text-[#426bff]"
        >
          <ArrowLeft size={15} />
          Back to selected work
        </Link>
      </div>

      {/* PROJECT HERO */}
      <header className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-24 lg:px-16 lg:pt-32">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#426bff]/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#426bff]">
            {project.category}
          </span>
          <span className="text-xs text-[#101827]/45">
            Project {project.number}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#101827]/30" />
          <span className="text-xs text-[#101827]/45">
            {project.status}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <h1 className="max-w-5xl text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            {project.title}
            <span className="text-[#426bff]">.</span>
          </h1>

          <div className="max-w-md lg:pb-2">
            <p className="text-lg leading-relaxed text-[#101827]/70 sm:text-xl">
              {project.intro}
            </p>
            {project.links && project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#101827] px-5 py-3 text-xs text-white transition hover:bg-[#426bff]"
                  >
                    {link.label}
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* PROJECT COVER */}
      {heroMedia && (
        <section className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#e5e9f0] sm:aspect-[16/8]">
            {heroMedia.type === "video" ? (
              <video
                src={heroMedia.src}
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label={heroMedia.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={heroMedia.src}
                alt={heroMedia.alt}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </section>
      )}

      {/* PROJECT DETAILS */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="grid gap-10 border-y border-[#101827]/15 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "My role", value: project.role },
            { label: "Organisation", value: project.organisation },
            { label: "Project context", value: project.period || "Product design" },
            { label: "Project status", value: project.status },
          ].map((detail) => (
            <div key={detail.label}>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#101827]/45">
                {detail.label}
              </span>
              <p className="mt-3 text-sm font-medium leading-relaxed">
                {detail.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW AND CHALLENGE */}
      <section className="mx-auto grid max-w-[1440px] gap-14 px-5 pb-20 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-16 lg:pb-28">
        <div>
          <SectionLabel number="01">The project</SectionLabel>
          <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
            Understanding the context.
          </h2>
        </div>

        <div className="max-w-3xl">
          <p className="text-xl leading-relaxed text-[#101827]/80 sm:text-2xl">
            {project.overview}
          </p>

          <div className="mt-12 border-t border-[#101827]/15 pt-8">
            <p className="text-xs uppercase tracking-[0.16em] text-[#426bff]">
              The challenge
            </p>
            <p className="mt-5 text-lg leading-relaxed text-[#101827]/65">
              {project.problem || project.description || project.intro}
            </p>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      {project.research && project.research.length > 0 && (
        <section className="bg-[#e9ecf2] py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-16">
            <div>
              <SectionLabel number="02">Research & insights</SectionLabel>
              <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
                What informed the work.
              </h2>
            </div>

            <div className="space-y-0">
              {project.research.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-6 border-b border-[#101827]/15 py-6 first:pt-0"
                >
                  <span className="pt-1 text-xs text-[#426bff]">
                    0{index + 1}
                  </span>
                  <p className="max-w-2xl text-base leading-relaxed text-[#101827]/70 sm:text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PRODUCT DIRECTION */}
      {project.productDirection && project.productDirection.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
          <SectionLabel number="03">Design direction</SectionLabel>

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              The thinking behind the experience.
            </h2>

            <div className="border-t border-[#101827]/15">
              {project.productDirection.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-6 border-b border-[#101827]/15 py-6"
                >
                  <span className="text-xs text-[#426bff]">
                    0{index + 1}
                  </span>
                  <p className="max-w-xl text-base leading-relaxed text-[#101827]/70 sm:text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DESIGN GALLERY */}
      {remainingMedia.length > 0 && (
        <section className="bg-[#101c35] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <SectionLabel number="04">Selected screens</SectionLabel>

            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-6xl">
                A closer look at the work.
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-white/55">
                Selected interfaces and product explorations from this
                project.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {remainingMedia.map((media, index) => (
                <figure
                  key={media.src}
                  className={`overflow-hidden bg-white/5 ${
                    index === 0 && remainingMedia.length > 2
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <div
                    className={`overflow-hidden ${
                      index === 0 && remainingMedia.length > 2
                        ? "aspect-[16/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    {media.type === "video" ? (
                      <video
                        src={media.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        preload="metadata"
                        aria-label={media.alt}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <figcaption className="px-5 py-4 text-xs text-white/55">
                    {media.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}
      {project.process && project.process.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
          <SectionLabel number="05">Process</SectionLabel>

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              How the work came together.
            </h2>

            <div className="border-t border-[#101827]/15">
              {project.process.map((item, index) => (
                <div
                  key={index}
                  className="grid gap-3 border-b border-[#101827]/15 py-6 sm:grid-cols-[55px_1fr]"
                >
                  <span className="text-xs text-[#426bff]">
                    0{index + 1}
                  </span>
                  <p className="max-w-xl text-base leading-relaxed text-[#101827]/70 sm:text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTRIBUTION */}
      <section className="bg-[#e9ecf2] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-16">
          <div>
            <SectionLabel number="06">My contribution</SectionLabel>
            <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
              What I was responsible for.
            </h2>
          </div>

          <div className="border-t border-[#101827]/15">
            {project.contribution.map((item, index) => (
              <div
                key={index}
                className="flex gap-6 border-b border-[#101827]/15 py-6"
              >
                <span className="text-xs text-[#426bff]">
                  0{index + 1}
                </span>
                <p className="max-w-2xl text-base leading-relaxed text-[#101827]/75 sm:text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOME */}
      {project.outcome && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
          <div className="grid gap-10 border-l-2 border-[#426bff] pl-6 sm:pl-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <SectionLabel number="07">Outcome</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                What changed.
              </h2>
            </div>

            <p className="max-w-2xl text-2xl leading-relaxed tracking-[-0.025em] text-[#101827]/80 sm:text-3xl">
              {project.outcome}
            </p>
          </div>
        </section>
      )}

      {/* PROJECT NOTES */}
      {project.notes.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10 lg:px-16">
          <div className="grid gap-10 border-t border-[#101827]/15 pt-10 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <SectionLabel number="08">Project notes</SectionLabel>
              <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.05em]">
                Context matters.
              </h2>
            </div>

            <ul className="space-y-4">
              {project.notes.map((note, index) => (
                <li key={index} className="flex gap-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#426bff]" />
                  <p className="max-w-2xl text-sm leading-relaxed text-[#101827]/60 sm:text-base">
                    {note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* NEXT PROJECT */}
      <section className="bg-[#101c35] px-5 py-20 text-white sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs uppercase tracking-[0.18em] text-[#8da7ff]">
            Continue exploring
          </p>

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-8 flex flex-col justify-between gap-8 border-b border-white/20 pb-8 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-4 text-xs text-white/45">
                  Next project · {nextProject.category}
                </p>
                <h2 className="text-4xl font-semibold tracking-[-0.06em] transition-colors group-hover:text-[#8da7ff] sm:text-6xl lg:text-7xl">
                  {nextProject.title}
                </h2>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#426bff] transition-transform group-hover:rotate-45">
                <ArrowUpRight size={24} />
              </span>
            </Link>
          ) : (
            <Link
              href="/#work"
              className="group mt-8 flex items-center justify-between border-b border-white/20 pb-8"
            >
              <h2 className="text-4xl font-semibold tracking-[-0.06em] sm:text-6xl">
                Explore all projects
              </h2>
              <ArrowUpRight size={28} />
            </Link>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs text-white/55 transition hover:text-white"
            >
              <ArrowLeft size={15} />
              All projects
            </Link>

            {previousProject && (
              <Link
                href={`/work/${previousProject.slug}`}
                className="inline-flex items-center gap-2 text-xs text-white/55 transition hover:text-white"
              >
                Previous: {previousProject.title}
                <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
