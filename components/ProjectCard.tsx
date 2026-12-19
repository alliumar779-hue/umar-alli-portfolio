
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col items-start border-b border-[#101827]/15 py-8 sm:py-10">
      <h3 className="text-3xl font-semibold tracking-[-0.055em] text-[#101827] transition-colors duration-300 group-hover:text-[#426bff] sm:text-4xl">
        {project.title}
      </h3>

      <Link
        href={`/work/${project.slug}`}
        className="mt-5 inline-flex items-center gap-2 border border-[#101827]/20 px-5 py-3 text-xs font-semibold text-[#101827] transition-all duration-300 hover:border-[#426bff] hover:bg-[#426bff] hover:text-white"
        aria-label={`Read ${project.title} case study`}
      >
        Read case study
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
