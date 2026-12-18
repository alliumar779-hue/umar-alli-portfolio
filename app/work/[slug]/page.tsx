
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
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

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  return (
    <article className="case-study-page">
      <section className="case-study-hero">
        <Link href="/#work" className="case-study-back">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to selected work
        </Link>

        <div className="case-study-heading">
          <div className="case-study-meta">
            <span>{project.number}</span>
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>

          <h1>{project.title}</h1>

          <p className="case-study-intro">
            {project.intro}
          </p>
        </div>

        <div className="case-study-details">
          <div>
            <span>ROLE</span>
            <p>{project.role}</p>
          </div>

          <div>
            <span>ORGANISATION</span>
            <p>{project.organisation}</p>
          </div>

          {project.period && (
            <div>
              <span>PROJECT CONTEXT</span>
              <p>{project.period}</p>
            </div>
          )}

          <div>
            <span>STATUS</span>
            <p>{project.status}</p>
          </div>
        </div>
      </section>

      {project.media.length > 0 && (
        <section className="case-study-media">
          {project.media.map((item, index) => (
            <div
              className="case-study-media-item"
              key={`${item.src}-${index}`}
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={item.alt}
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              )}
            </div>
          ))}
        </section>
      )}

      <section className="case-study-overview">
        <div className="case-study-section-label">
          <span className="section-label">01 / THE PROBLEM</span>
        </div>

        <div className="case-study-section-content">
          <h2>
            {project.problem || "Understanding the challenge"}
          </h2>

          <p>{project.overview}</p>

          {project.description && (
            <p>{project.description}</p>
          )}
        </div>
      </section>

      {project.research && project.research.length > 0 && (
        <section className="case-study-section">
          <div className="case-study-section-label">
            <span className="section-label">02 / RESEARCH & CONTEXT</span>
          </div>

          <div className="case-study-section-content">
            <h2>What informed the direction.</h2>

            <ul className="case-study-list">
              {project.research.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {project.productDirection &&
        project.productDirection.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-label">
              <span className="section-label">03 / PRODUCT DIRECTION</span>
            </div>

            <div className="case-study-section-content">
              <h2>Turning context into direction.</h2>

              <ul className="case-study-list">
                {project.productDirection.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

      <section className="case-study-section">
        <div className="case-study-section-label">
          <span className="section-label">DESIGN CONTRIBUTION</span>
        </div>

        <div className="case-study-section-content">
          <h2>What I worked on.</h2>

          <ul className="case-study-list">
            {project.contribution.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {project.process && project.process.length > 0 && (
        <section className="case-study-section">
          <div className="case-study-section-label">
            <span className="section-label">DESIGN PROCESS</span>
          </div>

          <div className="case-study-section-content">
            <h2>How the work came together.</h2>

            <ol className="case-study-list case-study-process">
              {project.process.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {project.outcome && (
        <section className="case-study-outcome">
          <span className="section-label">OUTCOME</span>
          <h2>{project.outcome}</h2>
        </section>
      )}

      {project.notes.length > 0 && (
        <section className="case-study-section case-study-notes">
          <div className="case-study-section-label">
            <span className="section-label">SCOPE & CONTEXT</span>
          </div>

          <div className="case-study-section-content">
            <h2>Important context.</h2>

            <ul className="case-study-list">
              {project.notes.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {project.links && project.links.length > 0 && (
        <section className="case-study-links">
          <span className="section-label">EXPLORE THE PROJECT</span>

          <div>
            {project.links.map((link) => (
              <a
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}

      <nav className="case-study-navigation" aria-label="Other projects">
        <Link
          href={`/work/${previousProject.slug}`}
          className="case-study-nav-link"
        >
          <span>
            <ArrowLeft size={15} aria-hidden="true" />
            Previous project
          </span>
          <strong>{previousProject.title}</strong>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          className="case-study-nav-link case-study-nav-next"
        >
          <span>
            Next project
            <ArrowRight size={15} aria-hidden="true" />
          </span>
          <strong>{nextProject.title}</strong>
        </Link>
      </nav>
    </article>
  );
}
