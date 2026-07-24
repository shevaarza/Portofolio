import { Github, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-cloud dark:bg-[#0B1B2E] py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            Projects
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
            Things I&apos;ve built
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 90}>
              <article className="group h-full flex flex-col rounded-3xl border border-sky-mid/30 dark:border-sky-deep/20 bg-white/70 dark:bg-white/5 backdrop-blur p-7 shadow-[0_20px_50px_-30px_rgba(14,165,233,0.5)] hover:shadow-[0_25px_60px_-25px_rgba(14,165,233,0.5)] hover:-translate-y-1.5 transition-all duration-300">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display font-semibold text-xl text-ink dark:text-white">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-mist dark:text-cloud/40">
                    {project.year}
                  </span>
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/70 dark:text-cloud/60 flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs font-mono text-sky-deep bg-sky-pale/70 dark:bg-sky-deep/10 dark:text-sky-mid"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-cloud group-hover:text-sky-deep transition-colors w-fit"
                  >
                    <Github className="w-4 h-4" strokeWidth={1.75} />
                    View on GitHub
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
