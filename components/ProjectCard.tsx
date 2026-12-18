import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
export default function ProjectCard({ project }: { project: Project }) {
  const preview = project.media.find(m => m.type === "image")?.src ?? project.media[0]?.src;
  return <Link href={`/work/${project.slug}`} className="project-card">
    <div className="project-preview">
      {preview && (project.media.find(m => m.type === "image") ? <img src={preview} alt={`${project.title} preview`} /> : <video src={preview} muted playsInline autoPlay loop />)}
      <span className="preview-number">{project.number}</span><span className="preview-arrow"><ArrowUpRight/></span>
    </div>
    <div className="project-card-meta"><div><h3>{project.title}</h3><p>{project.category}</p></div><span className="status">{project.status}</span></div>
  </Link>;
}
