import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "About — Umar Alli" };
export default function About() {
  return <section className="inner-page section-wrap">
    <div className="inner-kicker"><span className="eyebrow">ABOUT / 01</span><span>PRODUCT DESIGNER · LAGOS, NIGERIA</span></div>
    <h1 className="inner-title">A curious mind.<br/><em>A considered approach.</em></h1>
    <div className="about-copy-grid"><div className="about-copy-label">A LITTLE CONTEXT<br/>↓</div><div className="about-copy"><p className="lead">I&apos;m Umar Alli, a Product Designer interested in how people, technology, and everyday decisions meet.</p><p>I enjoy working through the details of a product: understanding the problem, exploring possible directions, shaping an interface, and thinking about how the experience will work beyond the screen.</p><p>My work has taken me across different kinds of digital products. I value clarity, useful interactions, thoughtful visual systems, and collaboration with people who care about making things work well.</p><p>Alongside design, I&apos;ve been learning frontend development. Understanding the implementation side helps me think more carefully about responsive behaviour, reusable components, and the relationship between design and code.</p><p>Outside the screen, I&apos;m interested in football tactics, films, philosophy, and criminal investigation — subjects that reward curiosity, pattern recognition, and paying attention to the details.</p><Link href="/contact" className="text-link">Have something in mind? <ArrowUpRight size={16}/></Link></div></div>
    <div className="about-values"><div><span>01</span><h3>Clarity</h3><p>Make the important things easier to understand.</p></div><div><span>02</span><h3>Curiosity</h3><p>Ask better questions before settling on answers.</p></div><div><span>03</span><h3>Craft</h3><p>Care about the details without losing sight of the whole.</p></div></div>
  </section>;
}
