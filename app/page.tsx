
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Gallery from "@/components/Gallery";
import DesignPhilosophy from "@/components/DesignPhilosophy";

export default function Home() {
  const [filter, setFilter] = useState<"all" | "selected">("all");

  const visibleProjects =
    filter === "selected" ? projects.slice(0, 4) : projects;

  return <>
    <section className="hero section-wrap">
      <div className="hero-kicker"><span className="live-dot"/> PRODUCT DESIGNER <span className="kicker-line"/> LAGOS, NIGERIA · OPEN TO OPPORTUNITIES</div>
      <div className="hero-main"><h1>Designing<br/><em>what&apos;s next.</em></h1><div className="hero-aside"><p>I&apos;m Umar Alli, a Product Designer creating thoughtful digital experiences through clear thinking, considered interfaces, and a curiosity for how things work.</p><Link href="#work" className="text-link">Explore selected work <ArrowDown size={16}/></Link></div></div>
      <div className="hero-bottom"><span>PRODUCT DESIGN / UI·UX / DIGITAL EXPERIENCES</span><span>SCROLL TO EXPLORE ↓</span></div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core">UA<span>®</span></div><span className="art-coordinate">06° 27&apos; N / 03° 24&apos; E</span></div>
    </section>

    <section className="section-wrap work-section" id="work">
      <div className="section-heading"><div><span className="eyebrow">01 / SELECTED PROJECTS</span><h2>Work that<br/><em>moves things forward.</em></h2></div><p>A selection of product design projects, concepts, and collaborations. Each one shaped by a different problem to solve.</p></div>

      <div className="project-filters" aria-label="Filter projects">
        <button
          className={filter === "all" ? "filter-button active" : "filter-button"}
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
        >
          All
        </button>
        <button
          className={filter === "selected" ? "filter-button active" : "filter-button"}
          onClick={() => setFilter("selected")}
          aria-pressed={filter === "selected"}
        >
          Selected Projects
        </button>
      </div>

      <div className="projects-grid">
        {visibleProjects.map(project => (
          <ProjectCard key={project.slug} project={project}/>
        ))}
      </div>
    </section>

    <section className="gallery-section section-wrap" id="gallery">
      <div className="section-heading"><div><span className="eyebrow">02 / BEYOND THE CASE STUDIES</span><h2>Selected design<br/><em>work.</em></h2></div><p>Additional visual explorations and design collections. Presented as design work, not as claims of launched products or client engagements.</p></div>
      <Gallery/>
    </section> <DesignPhilosophy />git status

    <section className="about-strip section-wrap">
      <div className="about-strip-label"><span className="eyebrow">03 / A LITTLE ABOUT ME</span><span className="vertical-note">THOUGHTFUL BY DESIGN</span></div>
      <div className="about-strip-content"><h2>Curious about<br/><em>the details.</em></h2><p>I enjoy understanding how people interact with products, making complex things easier to navigate, and collaborating across design and development.</p><Link href="/about" className="text-link">More about me <ArrowUpRight size={16}/></Link></div>
      <div className="about-mark">U.</div>
    </section>

    <section className="experience-section section-wrap">
      <div className="section-heading compact"><div><span className="eyebrow">04 / EXPERIENCE & LEARNING</span><h2>Learning by<br/><em>making.</em></h2></div><p>Experience across product design teams, project-based collaborations, and continued technical learning.</p></div>
      <div className="timeline">
        <div className="timeline-item"><span>JUL 2025 — FEB 2026</span><div><h3>Dala Innovations</h3><p>Product Designer</p></div><span>Product design</span></div>
        <div className="timeline-item"><span>NOV 2025 — FEB 2026</span><div><h3>Hoop Interactive</h3><p>Product Designer · Project-based</p></div><span>Agency projects</span></div>
        <div className="timeline-item"><span>APR 2025 — MAY 2025</span><div><h3>GAO Tech Inc</h3><p>Product Design Intern</p></div><span>Internship</span></div>
        <div className="timeline-item"><span>TRAINING</span><div><h3>Tecton Academy</h3><p>Frontend Development Training</p></div><span>Development</span></div>
        <div className="timeline-item"><span>JUL 2024 — DEC 2024</span><div><h3>PDU Africa</h3><p>Product Design Training</p></div><span>Design</span></div>
        <div className="timeline-item"><span>SEP 2026 — PRESENT</span><div><h3>Caleb University</h3><p>B.Sc. Criminology</p></div><span>Education</span></div>
      </div>
    </section>

    <section className="testimonial-section section-wrap">
      <span className="eyebrow">05 / KIND WORDS</span><h2>Good work is<br/><em>better together.</em></h2>
      <div className="testimonial-grid">
        <article className="testimonial"><p>“A testimonial from Bawo will appear here once the approved wording is added.”</p><div className="person"><img src="/assets/bawo-williams.jpg" alt="Bawo Williams"/><div><strong>Bawo Williams</strong><span>Founder, Dala Innovations</span></div></div></article>
        <article className="testimonial"><p>“A testimonial from Kabod will appear here once the approved wording is added.”</p><div className="person"><img src="/assets/kabod-victor.jpg" alt="Kabod Victor"/><div><strong>Kabod Victor</strong><span>CEO, Leadaff</span></div></div></article>
        <article className="testimonial"><p>“A testimonial from Wisdom will appear here once the approved wording is added.”</p><div className="person initials"><span>WO</span><div><strong>Wisdom Ogundipe</strong><span>Founder, Wisy Global Limited</span></div></div></article>
      </div>
    </section>

    <section className="cv-band section-wrap"><div><span className="eyebrow">A CLOSER LOOK</span><h2>Want the concise<br/><em>version?</em></h2></div><a className="button button-light" href="/assets/Umar_Alli_CV.pdf" target="_blank">View my CV <ArrowUpRight size={16}/></a></section>
  </>;
}
