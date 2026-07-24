import { ArrowDown, Github, Linkedin } from "lucide-react";
import CloudBackground from "./CloudBackground";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-sky-gradient dark:bg-sky-gradient-dark overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32"
    >
      <CloudBackground />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="animate-fade-in [animation-delay:0ms] opacity-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-deep/20 bg-white/60 dark:bg-white/5 dark:border-sky-deep/30 px-4 py-1.5 text-xs font-mono tracking-wide text-ink/70 dark:text-cloud/70 backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-deep animate-pulse" />
            Open to Data Science &amp; AI opportunities
          </span>
        </div>

        <h1
          className="mt-8 font-display font-bold text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-balance text-ink dark:text-white animate-fade-in opacity-0"
          style={{ animationDelay: "120ms" }}
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-sky-deep via-[#38BDF8] to-sky-mid bg-clip-text text-transparent">
            {profile.shortName}
          </span>
        </h1>

        <p
          className="mt-6 font-display text-xl sm:text-2xl md:text-3xl text-ink/80 dark:text-cloud/90 animate-fade-in opacity-0"
          style={{ animationDelay: "220ms" }}
        >
          {profile.tagline}
        </p>

        <p
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-mist dark:text-cloud/60 animate-fade-in opacity-0"
          style={{ animationDelay: "320ms" }}
        >
          {profile.intro}
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0"
          style={{ animationDelay: "420ms" }}
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-sky-deep px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(14,165,233,0.6)] hover:bg-ink transition-all hover:-translate-y-0.5"
          >
            View My Work
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 dark:border-white/20 bg-white/50 dark:bg-white/5 backdrop-blur px-7 py-3.5 text-sm font-medium text-ink dark:text-cloud hover:border-sky-deep hover:text-sky-deep transition-all hover:-translate-y-0.5"
          >
            Contact Me
          </a>
        </div>

        <div
          className="mt-10 flex items-center justify-center gap-5 animate-fade-in opacity-0"
          style={{ animationDelay: "520ms" }}
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="text-ink/50 dark:text-cloud/50 hover:text-sky-deep transition-colors"
          >
            <Github className="w-5 h-5" strokeWidth={1.75} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="text-ink/50 dark:text-cloud/50 hover:text-sky-deep transition-colors"
          >
            <Linkedin className="w-5 h-5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
}
