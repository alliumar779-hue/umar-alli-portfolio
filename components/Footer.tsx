
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Selected work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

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
  return (
    <footer className="bg-[#101c35] px-5 pb-6 pt-16 text-[#f5f5f2] sm:px-8 sm:pt-20 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 border-b border-white/15 pb-14 md:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div className="max-w-xl">
            <Link
              href="/"
              aria-label="Umar — Home"
              className="inline-block"
            >
              <Image
                src="/assets/umar-logo.png"
                alt="Umar logo"
                width={100}
                height={100}
                className="h-12 w-12 rounded-xl object-contain"
                priority
              />
            </Link>

            <p className="mt-8 max-w-md text-2xl font-medium leading-snug tracking-[-0.045em] sm:text-3xl">
              Designing digital experiences with{" "}
              <span className="text-[#426bff]">clarity, purpose</span> and
              curiosity.
            </p>

            <a
              href="mailto:alliumar779@gmail.com"
              className="mt-8 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm transition-colors hover:border-[#426bff] hover:text-[#426bff]"
            >
              <Mail size={16} />
              alliumar779@gmail.com
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Explore
              </p>

              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/75 transition-colors hover:text-[#426bff]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Elsewhere
              </p>

              <ul className="space-y-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#426bff]"
                    >
                      {item.label}
                      <ArrowUpRight size={13} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-2 lg:col-span-1">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Based in
              </p>

              <p className="text-sm text-white/75">
                Lagos, Nigeria
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#426bff]" />
                <span className="text-xs text-white/65">
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Umar Alli. All rights reserved.</p>

          <p>
            Designed with intent. Built with curiosity.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
