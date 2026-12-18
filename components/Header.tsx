"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [{ href: "/", label: "Home" }, { href: "/#work", label: "Work" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="wordmark" onClick={() => setOpen(false)}>UA<span>®</span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
    </nav>
    <Link href="/contact" className="header-cta">Let&apos;s talk <ArrowUpRight size={15}/></Link>
    <button className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>}
  </header>;
}
