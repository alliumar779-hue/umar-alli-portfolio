
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from "lucide-react";

import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Experience from "@/components/Experience";

const featuredProjectSlugs = ["dala-care", "klyx-transport"];

const featuredProjects = featuredProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(
    (project): project is (typeof projects)[number] =>
      project !== undefined
  );

const capabilities = [
  {
    number: "01",
    title: "Product Design",
    description:
      "Turning product requirements and user needs into clear, usable digital experiences.",
    details: [
      "Interface design for web and mobile products",
      "User flows, wireframes and interactive prototypes",
      "Responsive layouts and interaction states",
    ],
  },
  {
    number: "02",
    title: "UX Research",
    description:
      "Using available research and product context to make more informed design decisions.",
    details: [
      "Reviewing user feedback and research findings",
      "Understanding product problems and user needs",
      "Using insights to guide interface decisions",
    ],
  },
  {
    number: "03",
    title: "Design Systems",
    description:
      "Creating consistent interface patterns that make products easier to maintain and extend.",
    details: [
      "Reusable components and interface patterns",
      "Typography, spacing and visual consistency",
      "Organised Figma files for collaboration",
    ],
  },
  {
    number: "04",
    title: "Frontend Handoff",
    description:
      "Understanding how interfaces are built helps me design with implementation in mind.",
    details: [
      "HTML, CSS and JavaScript fundamentals",
      "React and Tailwind CSS",
      "Considering responsive behaviour and component structure",
    ],
  },
];

const workingPrinciples = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "I start by understanding the product, its users and the problem the team is trying to solve.",
  },
  {
    number: "02",
    title: "Explore directions",
    description:
      "I explore layouts, interactions and possible solutions before settling on an interface direction.",
  },
  {
    number: "03",
    title: "Build the system",
    description:
      "I bring the interface together with reusable components and consistent visual decisions.",
  },
  {
    number: "04",
    title: "Hand off and review",
    description:
      "I consider implementation requirements and work with developers to support the design handoff.",
  },
];

const testimonials = [
  {
    quote:
      "Umar contributed to our product interfaces and website at Dala Innovation. He brought consistent attention to detail, clear communication, and worked well within the team. He delivered on time and improved our user experience across key touchpoints.",
    name: "Bawo Williams",
    organisation: "Dala Innovation",
    initials: "BW",
  },
  {
    quote:
      "Umar handled our rebranding and built responsive platforms for Iteach Digital Academy. He was reliable, met deadlines, and required minimal oversight. The work was clean and functional.",
    name: "Kabod Victor",
    organisation: "Iteach Digital Academy",
    initials: "KV",
  },
  {
    quote:
      "I worked with Umar on a logo redesign and brochure for WGL. He communicated clearly throughout, paid attention to the details, and delivered a clean, professional result without delays.",
    name: "Wisdom Ogundipe",
    organisation: "WGL",
    initials: "WO",
  },
];

const collaborators = [
  "Dala Innovations",
  "Hoop Interactive",
  "Khayest Cosmetics",
];

export default function Home() {
  const [openCapability, setOpenCapability] = useState<number | null>(null);

  return (
    <>
      <section className="hero section-shell" id="home">
        <div className="hero-topline">
          <span>PRODUCT DESIGNER</span>
          <span>LAGOS, NIGERIA · OPEN TO OPPORTUNITIES</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow">DIGITAL PRODUCTS · INTERFACES · SYSTEMS</p>

            <h1>
              GOOD DESIGN
              <br />
              STARTS WITH
              <br />
              <span>GOOD QUESTIONS.</span>
            </h1>

            <p className="hero-description">
              I&apos;m Umar, a Product Designer interested in making complex
              ideas easier to understand and use. I work across product
              interfaces, visual systems and the details that connect design
              to development.
            </p>

            <Link href="#work" className="button-primary">
              See the work <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-frame">
              <div className="hero-art-circle hero-art-circle-one" />
              <div className="hero-art-circle hero-art-circle-two" />
              <div className="hero-art-cross">+</div>
              <span className="hero-art-index">UA / 001</span>
              <span className="hero-art-caption">
                DESIGN IS A WAY OF THINKING.
              </span>
            </div>
          </div>
        </div>

        <a href="#approach" className="scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      <section className="approach-section section-shell" id="approach">
        <div className="section-heading">
          <span className="section-number">01 / APPROACH</span>
          <span className="section-kicker">HOW I THINK ABOUT DESIGN</span>
        </div>

        <div className="approach-content">
          <h2>
            I turn product problems into experiences that feel clear,
            considered and useful.
          </h2>

          <div className="approach-sequence">
            <span>UNDERSTAND</span>
            <ArrowRight size={16} />
            <span>DESIGN</span>
            <ArrowRight size={16} />
            <span>HAND OFF</span>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-shell" id="capabilities">
        <div className="section-heading">
          <span className="section-number">02 / CAPABILITIES</span>
          <span className="section-kicker">WHAT I BRING TO A TEAM</span>
        </div>

        <div className="section-intro-row">
          <h2>What I do</h2>
          <p>
            My work sits at the intersection of product thinking, interface
            design and an understanding of how digital products are built.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((capability, index) => {
            const isOpen = openCapability === index;

            return (
              <div
                className={`capability-item ${isOpen ? "is-open" : ""}`}
                key={capability.number}
              >
                <button
                  type="button"
                  className="capability-trigger"
                  onClick={() => setOpenCapability(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="capability-number">
                    {capability.number}
                  </span>

                  <span className="capability-title">
                    {capability.title}
                  </span>

                  <span className="capability-summary">
                    {capability.description}
                  </span>

                  <span className="capability-toggle" aria-hidden="true">
                    <Plus size={19} />
                  </span>
                </button>

                {isOpen && (
                  <div className="capability-details">
                    <ul>
                      {capability.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="skills-ticker" aria-label="Design and development skills">
        <div className="skills-ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="skills-ticker-group" key={index}>
              <span>PRODUCT DESIGN</span>
              <span>✳</span>
              <span>UX RESEARCH</span>
              <span>✳</span>
              <span>DESIGN SYSTEMS</span>
              <span>✳</span>
              <span>PROTOTYPING</span>
              <span>✳</span>
              <span>FRONTEND</span>
              <span>✳</span>
            </div>
          ))}
        </div>
      </div>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <span className="section-number">03 / SELECTED WORK</span>
          <span className="section-kicker">A SELECTION OF PROJECTS</span>
        </div>

        <div className="section-intro-row work-intro">
          <h2>
            Selected work<span>.</span>
          </h2>
          <p>
            A closer look at selected product design projects, the decisions
            behind them and the experiences I helped shape.
          </p>
        </div>

        <div className="project-list">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#101827] transition-colors hover:text-[#426bff]"
          >
            Explore all work
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="process-section section-shell" id="process">
        <div className="section-heading">
          <span className="section-number">04 / PROCESS</span>
          <span className="section-kicker">HOW I WORK</span>
        </div>

        <div className="section-intro-row">
          <h2>From problem to product.</h2>
          <p>
            My process adapts to the project, the available information and
            the people involved. These are the principles that guide my work.
          </p>
        </div>

        <div className="process-grid">
          {workingPrinciples.map((principle) => (
            <article className="process-card" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="collaborators-section section-shell">
        <div className="section-heading">
          <span className="section-number">05 / COLLABORATION</span>
          <span className="section-kicker">WORKED WITH</span>
        </div>

        <div className="collaborators-list">
          {collaborators.map((name, index) => (
            <div className="collaborator" key={name}>
              <span>0{index + 1}</span>
              <p>{name}</p>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>
      </section>

      <section className="experience-section section-shell" id="experience">
        <div className="section-heading">
          <span className="section-number">06 / EXPERIENCE</span>
          <span className="section-kicker">WHERE I&apos;VE BEEN</span>
        </div>

        <div className="section-intro-row">
          <h2>Experience & learning.</h2>
          <p>
            The teams, projects and learning experiences that have shaped
            how I approach design and development.
          </p>
        </div>

        <Experience />
      </section>

      <section className="testimonials-section section-shell" id="testimonials">
        <div className="section-heading">
          <span className="section-number">07 / WORDS</span>
          <span className="section-kicker">WORKING TOGETHER</span>
        </div>

        <div className="section-intro-row">
          <h2>What people say.</h2>
          <p>
            A few words from people I&apos;ve had the opportunity to work with.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <span className="testimonial-mark" aria-hidden="true">
                “
              </span>

              <blockquote>{testimonial.quote}</blockquote>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  <span>{testimonial.initials}</span>
                </div>

                <div className="testimonial-author-info">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.organisation}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-strip section-shell" id="about">
        <div className="section-heading">
          <span className="section-number">08 / A LITTLE ABOUT ME</span>
          <span className="section-kicker">THE PERSON BEHIND THE WORK</span>
        </div>

        <div className="about-strip-content">
          <h2>
            Curious about people, technology and the decisions that shape
            everyday experiences.
          </h2>

          <div>
            <p>
              I&apos;m Umar, a Product Designer based in Lagos, Nigeria. I enjoy
              understanding how products work, questioning assumptions and
              turning ideas into interfaces people can navigate with
              confidence.
            </p>

            <p>
              Outside design, I spend time with films, football tactics,
              philosophy and criminal investigation.
            </p>

            <Link href="/about" className="text-link">
              More about me <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="cv-section section-shell">
        <div className="cv-section-content">
          <span className="section-number">THE NEXT CHAPTER</span>
          <h2>Let&apos;s make something useful.</h2>
          <p>
            I&apos;m open to product design opportunities, freelance projects
            and thoughtful collaborations.
          </p>

          <div className="cv-actions">
            <Link href="/contact" className="button-primary button-light">
              Get in touch <ArrowUpRight size={17} />
            </Link>

            <a
              href="/assets/Umar_Alli_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-link"
            >
              View my CV <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
