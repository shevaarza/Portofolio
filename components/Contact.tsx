import { Mail, Phone, Github, Linkedin, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import CloudBackground from "./CloudBackground";
import { profile } from "@/lib/data";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Phone / WhatsApp",
    value: profile.phone,
    href: `https://wa.me/62${profile.phone.replace(/^0/, "")}`,
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/shevaarza",
    href: profile.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "Sheva Arzadina Hizbullah Kurniawan",
    href: profile.linkedin,
    icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-sky-gradient dark:bg-sky-gradient-dark py-24 md:py-32">
      <CloudBackground />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            Contact
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink dark:text-white text-balance">
            Let&apos;s build something with data
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-mist dark:text-cloud/60">
            Open to internships, collaborations, and conversations about data science and AI. Reach out any way that suits you.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-4 text-left">
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <Reveal key={link.label} delay={i * 80}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-sky-mid/30 dark:border-sky-deep/20 bg-white/70 dark:bg-white/5 backdrop-blur p-5 hover:border-sky-deep hover:-translate-y-0.5 transition-all"
                >
                  <span className="shrink-0 w-11 h-11 rounded-xl bg-sky-pale dark:bg-sky-deep/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sky-deep" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] tracking-wider uppercase text-mist dark:text-cloud/40">
                      {link.label}
                    </span>
                    <span className="block truncate text-sm sm:text-base font-medium text-ink dark:text-cloud">
                      {link.value}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto w-4 h-4 text-mist opacity-0 group-hover:opacity-100 group-hover:text-sky-deep transition-all shrink-0" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
