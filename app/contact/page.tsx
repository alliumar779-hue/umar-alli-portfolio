
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Umar Alli about product design, UI/UX projects, frontend development and collaboration.",
};

const socialLinks = [
  {
    label: "Behance",
    href: "https://www.behance.net/umaralli779",
  },
  {
    label: "Contra",
    href: "https://contra.com/umar_alli_knzr6m23/work?r=umar_alli_knzr6m23",
  },
  {
    label: "GitHub",
    href: "https://github.com/alliumar779-hue",
  },
];

export default function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <section className="contact-hero">
        <span className="section-label">LET'S CONNECT / 05</span>

        <h1>
          Have something
          <br />
          <span>in mind?</span>
        </h1>

        <p>
          Whether you have a project, an opportunity or just want to talk
          about design, my inbox is open.
        </p>

        <span className="availability">
          <span className="availability-dot" />
          Open to opportunities
        </span>
      </section>

      <section className="contact-content">
        <div className="contact-details">
          <div className="contact-details-heading">
            <span className="section-label">GET IN TOUCH</span>
            <h2>Let's start a conversation.</h2>
          </div>

          <a
            href="mailto:alliumar779@gmail.com"
            className="contact-detail"
          >
            <span className="contact-detail-icon">
              <Mail size={19} aria-hidden="true" />
            </span>
            <span>
              <small>Email</small>
              <strong>alliumar779@gmail.com</strong>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <a href="tel:+2348135370972" className="contact-detail">
            <span className="contact-detail-icon">
              <Phone size={19} aria-hidden="true" />
            </span>
            <span>
              <small>Phone</small>
              <strong>+234 813 537 0972</strong>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <div className="contact-detail">
            <span className="contact-detail-icon">
              <MapPin size={19} aria-hidden="true" />
            </span>
            <span>
              <small>Location</small>
              <strong>Lagos, Nigeria</strong>
            </span>
          </div>

          <div className="contact-socials">
            <span className="section-label">FIND ME ELSEWHERE</span>

            {socialLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span className="section-label">SEND A MESSAGE</span>
            <h2>Tell me what you're working on.</h2>
            <p>
              Share a few details and I'll get back to you as soon as I can.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      <div className="contact-back-link">
        <Link href="/#work">
          <ArrowUpRight size={15} aria-hidden="true" />
          Explore selected work
        </Link>
      </div>
    </div>
  );
}
