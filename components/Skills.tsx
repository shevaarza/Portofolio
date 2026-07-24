import Reveal from "./Reveal";
import { skills, toolStack } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-cloud-soft dark:bg-[#122842] py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            Skills
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
            What I bring to the table
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 80}>
              <div className="group rounded-2xl border border-sky-mid/30 dark:border-sky-deep/20 bg-white/70 dark:bg-white/5 backdrop-blur p-6 hover:border-sky-deep/50 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display font-semibold text-lg text-ink dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs text-sky-deep">{skill.level}%</span>
                </div>
                <p className="mt-1 text-sm text-mist dark:text-cloud/50">{skill.note}</p>
                <div className="mt-4 h-1.5 w-full rounded-full bg-sky-pale dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-deep to-sky-mid transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-mist dark:text-cloud/40 mb-4">
            Tools &amp; Stack
          </p>
          <div className="flex flex-wrap gap-2.5">
            {toolStack.map((tool) => (
              <span
                key={tool}
                className="px-3.5 py-1.5 rounded-full text-sm font-mono text-ink/80 dark:text-cloud/70 bg-white/70 dark:bg-white/5 border border-sky-mid/30 dark:border-sky-deep/20 hover:border-sky-deep hover:text-sky-deep transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
