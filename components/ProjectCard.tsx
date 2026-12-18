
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
  const cover = project.media.find((item) => item.type === "image") ?? project.media[0];

  return (
    <article className="group min-w-0">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className="block"
      >
        {/* PROJECT PREVIEW */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#e9ecf2]">
          {cover.type === "video" ? (
            <video
              src={cover.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={cover.alt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <img
              src={cover.src}
              alt={cover.alt}
              loading={index < 2 ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          )}

          <span className="absolute left-4 top-4 rounded-full bg-[#f5f5f2] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#101827]">
            Project {project.number}
          </span>

          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#426bff] text-white transition duration-300 group-hover:rotate-45 group-hover:bg-[#101827]">
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </div>

        {/* PROJECT INFORMATION */}
        <div className="pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#426bff]">
              {project.category}
            </span>

            <span className="text-[11px] uppercase tracking-[0.12em] text-[#101827]/45">
              {project.status}
            </span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-[-0.045em] text-[#101827] transition-colors duration-300 group-hover:text-[#426bff] sm:text-3xl">
              {project.title}
            </h3>
          </div>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#101827]/65 sm:text-base">
            {project.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#101827]/15 pt-4">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.15em] text-[#101827]/40">
                Role
              </span>
              <span className="mt-1 block text-xs font-medium text-[#101827]/80">
                {project.role}
              </span>
            </div>

            <div>
              <span className="block text-[10px] uppercase tracking-[0.15em] text-[#101827]/40">
                Organisation
              </span>
              <span className="mt-1 block text-xs font-medium text-[#101827]/80">
                {project.organisation}
              </span>
            </div>

            <span className="ml-auto inline-flex items-center gap-2 text-xs font-medium text-[#101827] transition-colors group-hover:text-[#426bff]">
              View case study
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
