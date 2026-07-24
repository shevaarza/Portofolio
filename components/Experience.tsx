import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="bg-cloud-soft dark:bg-[#122842] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            Experience
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
            Where I&apos;ve grown
          </h2>
        </Reveal>

        <ol className="mt-14 relative border-l border-sky-mid/40 dark:border-sky-deep/25 ml-2">
          {experience.map((exp, i) => (
            <Reveal key={exp.role} as="li" delay={i * 100} className="relative pl-8 pb-12 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-sky-deep ring-4 ring-sky-pale dark:ring-sky-deep/20" />
              <p className="font-mono text-xs tracking-wider uppercase text-sky-deep">
                {exp.period}
              </p>
              <h3 className="mt-1.5 font-display font-semibold text-lg sm:text-xl text-ink dark:text-white">
                {exp.role}
              </h3>
              <p className="text-sm text-mist dark:text-cloud/50">{exp.org}</p>
              <ul className="mt-3 space-y-2">
                {exp.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-sm sm:text-base text-ink/75 dark:text-cloud/65 leading-relaxed"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full bg-mist shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
