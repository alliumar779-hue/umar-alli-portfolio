
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export default function ProjectCard({
  project,
  index = 0,
}: ProjectCardProps) {
  const coverImage = project.media.find(
    (item) => item.type === "image"
  );

  const coverVideo = project.media.find(
    (item) => item.type === "video"
  );

  return (
    <article className="project-card">
      <Link
        href={`/work/${project.slug}`}
        className="project-card-link"
        aria-label={`View ${project.title} case study`}
      >
        <div className="project-card-media">
          {coverImage ? (
            <img
              src={coverImage.src}
              alt={coverImage.alt}
              loading={index < 2 ? "eager" : "lazy"}
            />
          ) : coverVideo ? (
            <video
              src={coverVideo.src}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              aria-label={coverVideo.alt}
            />
          ) : (
            <div className="project-card-placeholder">
              <span>{project.title}</span>
            </div>
          )}

          <span className="project-card-arrow">
            <ArrowUpRight size={21} aria-hidden="true" />
          </span>
        </div>

        <div className="project-card-content">
          <div className="project-card-meta">
            <span>{String(project.number).padStart(2, "0")}</span>
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>

          <h3>{project.title}</h3>

          <p>{project.problem || project.intro}</p>

          {project.outcome && (
            <p className="project-card-outcome">
              {project.outcome}
            </p>
          )}

          <span className="project-card-cta">
            View case study
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
