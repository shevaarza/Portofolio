import Image from "next/image";
import { Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { about, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative bg-cloud dark:bg-[#0B1B2E] py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            About
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
            The story behind the models
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-12 gap-10 md:gap-12 items-start">
          <Reveal className="md:col-span-4">
            <div className="relative mx-auto max-w-xs md:max-w-none">
              {/* decorative sky blobs behind the photo */}
              <div className="absolute -top-8 -left-8 w-40 h-40 rounded-full bg-sky-mid/30 dark:bg-sky-deep/20 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-dawn/20 blur-2xl" />

              <div className="relative animate-float">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-white/60 dark:border-white/10 shadow-[0_25px_60px_-20px_rgba(14,165,233,0.5)]">
                  <Image
                    src="/profile.jpeg"
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(min-width: 768px) 320px, 288px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                </div>

                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 inline-flex items-center gap-2 rounded-full bg-white/90 dark:bg-[#122842]/90 backdrop-blur px-4 py-1.5 shadow-md border border-sky-mid/30 dark:border-sky-deep/20 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-deep animate-pulse" />
                  <span className="font-mono text-[11px] tracking-wide text-ink dark:text-cloud">
                    Malang, Indonesia
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-8 space-y-10">
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 100}>
                  <p className="text-base sm:text-lg leading-relaxed text-ink/80 dark:text-cloud/70">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="rounded-3xl border border-sky-mid/30 dark:border-sky-deep/20 bg-white/70 dark:bg-white/5 backdrop-blur p-7 shadow-[0_20px_50px_-25px_rgba(14,165,233,0.4)]">
                <div className="flex items-center gap-2 text-sky-deep">
                  <Sparkles className="w-4 h-4" strokeWidth={1.75} />
                  <span className="font-mono text-xs tracking-widest uppercase">
                    Focus &amp; Goals
                  </span>
                </div>
                <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {about.goals.map((goal) => (
                    <li key={goal} className="flex gap-3 text-sm sm:text-base text-ink/75 dark:text-cloud/70">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-deep shrink-0" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
