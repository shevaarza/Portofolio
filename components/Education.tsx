import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import { education } from "@/lib/data";
import Image from "next/image";

export default function Education() {
  return (
    <section id="education" className="bg-cloud dark:bg-[#0B1B2E] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        
        {/* TITLE */}
        <Reveal>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-sky-deep">
            Education
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-ink dark:text-white">
            Study history
          </h2>
        </Reveal>

        {/* LIST EDUCATION */}
        <div className="mt-10 flex flex-col gap-6">
          {education.map((edu, index) => (
            <Reveal key={index} delay={100 + index * 100}>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 rounded-3xl border border-sky-mid/30 dark:border-sky-deep/20 bg-white/70 dark:bg-white/5 backdrop-blur p-8">
                
                {/* IMAGE */}
                <div className="shrink-0 w-14 h-14 rounded-2xl overflow-hidden">
                  <Image
                    src={edu.image || "/polinema.jpg"}
                    alt={edu.institution}
                    width={56}
                    height={56}
                    className="object-cover"
                  />
                </div>

                {/* TEXT */}
                <div>
                  <p className="font-mono text-xs tracking-wider uppercase text-sky-deep">
                    {edu.period}
                  </p>

                  <h3 className="mt-1.5 font-display font-semibold text-xl sm:text-2xl text-ink dark:text-white">
                    {edu.institution}
                  </h3>

                  <p className="mt-1 text-base text-ink/70 dark:text-cloud/60 font-medium">
                    {edu.major}
                  </p>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-mist dark:text-cloud/50">
                    {edu.description}
                  </p>
                </div>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}