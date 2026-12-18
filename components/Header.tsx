
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link
        href="/"
        className="header-logo"
        aria-label="Umar Alli — Home"
        onClick={closeMenu}
      >
        <span className="logo-mark">UA</span>
        <span>Umar Alli</span>
      </Link>

      <nav
        id="primary-navigation"
        className={`header-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/contact"
        className="header-cta"
        onClick={closeMenu}
      >
        Let's talk
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>

      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <Menu size={22} aria-hidden="true" />
        )}
      </button>
    </header>
  );
}
