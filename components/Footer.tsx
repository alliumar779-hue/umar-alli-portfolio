
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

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

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <span className="section-label">HAVE A PROJECT IN MIND?</span>

          <h2>
            Let's make
            <br />
            something <span>useful.</span>
          </h2>

          <a
            href="mailto:alliumar779@gmail.com"
            className="footer-email"
          >
            alliumar779@gmail.com
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-side">
          <div className="footer-links-group">
            <span className="footer-label">EXPLORE</span>

            <Link href="/#work">Selected work</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-links-group">
            <span className="footer-label">ELSEWHERE</span>

            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Umar Alli. All rights reserved.</p>

        <p className="footer-location">Designed in Lagos, Nigeria.</p>

        <a href="#top" className="back-to-top">
          Back to top
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
