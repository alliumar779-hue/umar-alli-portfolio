
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Umar Alli about product design opportunities, collaborations and projects.",
};

const contactLinks = [
  {
    label: "Email",
    value: "alliumar779@gmail.com",
    href: "mailto:alliumar779@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone / WhatsApp",
    value: "+234 813 537 0972",
    href: "tel:+2348135370972",
    icon: Phone,
  },
];

const socials = [
  { label: "Behance", href: "https://www.behance.net/umaralli779" },
  {
    label: "Contra",
    href: "https://contra.com/umar_alli_knzr6m23/work?r=umar_alli_knzr6m23",
  },
  { label: "GitHub", href: "https://github.com/alliumar779-hue" },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f2] text-[#101827]">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-32 lg:px-16 lg:pb-24">
        <div className="mb-10 flex items-center justify-between border-b border-[#101827]/20 pb-4 text-xs uppercase tracking-[0.2em]">
          <span>Contact / 05</span>
          <span>Open to opportunities</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.18em] text-[#426bff]">
              Have a project or opportunity?
            </p>
            <h1 className="text-[clamp(4rem,11vw,10rem)] font-semibold leading-[0.82] tracking-[-0.08em]">
              LET&apos;S
              <br />
              <span className="text-[#426bff]">TALK.</span>
            </h1>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-xl leading-relaxed text-[#101827]/70 sm:text-2xl">
              Good projects start with a conversation. Tell me what you&apos;re
              working on, what you need, or where you think we could
              collaborate.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-[#101827]/55">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#426bff] opacity-30" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#426bff]" />
              </span>
              Available for remote opportunities
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10 lg:px-16 lg:pb-32">
        <div className="grid items-start gap-5 lg:grid-cols-[0.75fr_1.25fr]">
          {/* LEFT COLUMN */}
          <aside className="flex flex-col gap-5">
            <div className="bg-[#101c35] p-7 text-white sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-white/55">
                  Direct contact
                </span>
                <ArrowDownRight size={20} className="text-[#8da7ff]" />
              </div>

              <div className="mt-12 space-y-8">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group flex items-start gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 transition group-hover:border-[#8da7ff] group-hover:bg-[#426bff]">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-white/50">
                          {item.label}
                        </span>
                        <span className="mt-1 block break-all text-base transition group-hover:text-[#8da7ff]">
                          {item.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="ml-auto shrink-0 text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8da7ff]"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-12 border-t border-white/15 pt-7">
                <div className="flex items-center gap-3 text-sm text-white/65">
                  <MapPin size={17} />
                  Lagos, Nigeria · UTC+1
                </div>
              </div>
            </div>

            <div className="bg-[#e9ecf2] p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.18em] text-[#426bff]">
                Find me elsewhere
              </p>

              <div className="mt-7">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-[#101827]/15 py-4 text-lg transition hover:text-[#426bff]"
                  >
                    {social.label}
                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#426bff] p-7 text-white sm:p-9">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20" />
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-white/20" />

              <p className="relative text-xs uppercase tracking-[0.18em] text-white/65">
                A small reminder
              </p>
              <h2 className="relative mt-12 max-w-xs text-3xl font-medium leading-tight tracking-[-0.045em]">
                You don&apos;t need a perfect brief to start.
              </h2>
              <p className="relative mt-4 max-w-xs text-sm leading-relaxed text-white/75">
                A rough idea, an early-stage product or a question is enough
                to begin.
              </p>
            </div>
          </aside>

          {/* FORM COLUMN */}
          <div className="border border-[#101827]/15 bg-white p-6 sm:p-10 lg:p-12">
            <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#101827]/15 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#426bff]">
                  Start here / 01
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                  Tell me about it.
                </h2>
              </div>
              <p className="max-w-[220px] text-sm leading-relaxed text-[#101827]/50">
                Fill in a few details and I&apos;ll get back to you.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-[#101827]/15 px-5 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[#101827]/55">
            Prefer email? Write directly to me.
          </p>
          <Link
            href="mailto:alliumar779@gmail.com"
            className="group inline-flex items-center gap-3 text-sm font-medium transition hover:text-[#426bff]"
          >
            alliumar779@gmail.com
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
