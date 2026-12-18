
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "visuals", label: "Visuals" },
    { id: "contribution", label: "Contribution" },
    { id: "context", label: "Scope & Context" },
    ...(project.links?.length ? [{ id: "explore", label: "Explore" }] : []),
  ];

  return (
    <article className="project-page section-wrap">
      <Link href="/#work" className="back-link">
        <ArrowLeft size={15} /> Back to selected work
      </Link>

      <div className="project-hero-meta">
        <span>{project.number} / 04</span>
        <span>{project.category}</span>
        <span>{project.status}</span>
      </div>

      <h1 className="project-title">
        {project.title}<span>.</span>
      </h1>

      <p className="project-intro">{project.intro}</p>

      <div className="project-facts">
        <div><span>ROLE</span><strong>{project.role}</strong></div>
        <div><span>PERIOD</span><strong>{project.period}</strong></div>
        <div><span>ORGANISATION</span><strong>{project.organisation}</strong></div>
        <div><span>STATUS</span><strong>{project.status}</strong></div>
      </div>

      <nav className="case-study-nav" aria-label="Case study sections">
        <span className="case-study-nav-label">ON THIS PAGE</span>
        <div className="case-study-nav-links">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="overview" className="project-story anchor-section">
        <span className="eyebrow">PROJECT OVERVIEW</span>
        <p>{project.overview}</p>
      </section>

      <section id="visuals" className="anchor-section">
        <span className="eyebrow">PROJECT VISUALS</span>
        <div className="project-media-grid">
          {project.media.map((item, i) => (
            <div className={`project-media media-${i}`} key={item.src}>
              {item.type === "video" ? (
                <video
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img src={item.src} alt={item.alt} loading="lazy" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="contribution" className="anchor-section">
        <div className="project-details-grid">
          <div>
            <span className="eyebrow">MY CONTRIBUTION</span>
            <ul>
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div id="context">
            <span className="eyebrow">SCOPE & CONTEXT</span>
            <ul>
              {project.notes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {project.links && (
        <section id="explore" className="project-links anchor-section">
          <span className="eyebrow">EXPLORE</span>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}<ArrowUpRight size={16} />
            </a>
          ))}
        </section>
      )}

      <div className="project-next">
        <Link href={`/work/${previous.slug}`}>
          <span>PREVIOUS PROJECT</span>
          <strong>{previous.title} ↗</strong>
        </Link>

        <Link href={`/work/${next.slug}`}>
          <span>NEXT PROJECT</span>
          <strong>{next.title} ↗</strong>
        </Link>
      </div>
    </article>
  );
}
