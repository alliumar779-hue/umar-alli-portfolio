
"use client";

import { useEffect, useState } from "react";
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
  const [localTime, setLocalTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });

    const updateClock = () => {
      setLocalTime(formatter.format(new Date()));
    };

    updateClock();

    const interval = window.setInterval(updateClock, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link
        href="/"
        className="header-logo !gap-0"
        aria-label="Umar — Home"
        onClick={closeMenu}
      >
        <span className="text-[29px] font-black leading-none tracking-[-0.095em] text-[#101827] sm:text-[34px]">
          <span className="inline-block -rotate-6">U</span>
          mar
          <span className="ml-0.5 inline-block -rotate-12 text-[#426bff]">
            !
          </span>
        </span>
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

      {/* Lagos local time */}
      <div
        className="flex shrink-0 flex-col items-start justify-center border-l border-[#101827]/15 pl-3 sm:pl-4"
        aria-label={`Current time in Lagos, Nigeria: ${localTime}, West Africa Time`}
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#101827]/45 sm:text-[10px]">
          LAGOS, NG
        </span>

        <span
          className="font-mono text-[12px] font-semibold tabular-nums tracking-[-0.04em] text-[#101827] sm:text-sm"
          aria-live="off"
        >
          {localTime}
        </span>

        <span className="text-[8px] font-medium uppercase tracking-[0.12em] text-[#426bff] sm:text-[9px]">
          WAT · UTC+1
        </span>
      </div>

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
        aria-label={
          menuOpen ? "Close navigation menu" : "Open navigation menu"
        }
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
