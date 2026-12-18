
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Umar Alli, a Product Designer based in Lagos, Nigeria, interested in thoughtful digital experiences and frontend development.",
};

const values = [
  {
    number: "01",
    title: "Clarity",
    description:
      "Good design makes things easier to understand. I try to remove unnecessary complexity and make important information easier to find.",
  },
  {
    number: "02",
    title: "Curiosity",
    description:
      "I ask questions, explore different directions and stay open to better ways of solving a problem.",
  },
  {
    number: "03",
    title: "Craft",
    description:
      "Details matter. From spacing and typography to interactions and responsive behaviour, I care about how the complete experience comes together.",
  },
];

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <section className="about-hero">
        <span className="section-label">A LITTLE ABOUT ME / 06</span>

        <h1>
          Design is more
          <br />
          than how it <span>looks.</span>
        </h1>

        <p className="about-hero-description">
          I'm Umar, a Product Designer based in Lagos, Nigeria. I enjoy
          working through complex problems and turning them into digital
          experiences that feel clear, useful and considered.
        </p>

        <a href="#my-approach" className="scroll-link">
          A little more about me
          <ArrowDownRight size={17} aria-hidden="true" />
        </a>
      </section>

      <section className="about-story" id="my-approach">
        <div className="about-story-label">
          <span className="section-label">01 / HOW I THINK</span>
        </div>

        <div className="about-story-content">
          <h2>
            I care about the thinking behind the interface.
          </h2>

          <p>
            My approach starts with understanding what a product is trying
            to achieve, who it serves and where people might struggle. From
            there, I explore possible directions and work towards an
            interface that communicates clearly.
          </p>

          <p>
            I've contributed to projects across healthcare, fintech and
            e-commerce. Each has taught me something different about
            information, interaction and the decisions people make when
            using digital products.
          </p>

          <p>
            I also spend time learning frontend development. Understanding
            HTML, CSS, JavaScript and React helps me think more carefully
            about responsive layouts, reusable components and the practical
            relationship between design and implementation.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="section-label">02 / WHAT MATTERS</span>
          <h2>
            Principles I
            <br />
            <span>work by.</span>
          </h2>
        </div>

        <div className="about-values-list">
          {values.map((value) => (
            <article className="about-value-item" key={value.number}>
              <span className="about-value-number">{value.number}</span>

              <div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-outside">
        <span className="section-label">03 / OUTSIDE THE SCREEN</span>

        <h2>
          Always observing.
          <br />
          Always <span>learning.</span>
        </h2>

        <p>
          Outside design, I'm interested in football tactics, films,
          philosophy and criminal investigation. Different interests, but
          they all feed the same habit: paying attention to how things work
          and why people make the decisions they do.
        </p>
      </section>

      <section className="about-cta">
        <div>
          <span className="section-label">HAVE A PROJECT OR OPPORTUNITY?</span>
          <h2>
            Let's make
            <br />
            something <span>meaningful.</span>
          </h2>
        </div>

        <Link href="/contact" className="about-cta-link">
          Get in touch
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
