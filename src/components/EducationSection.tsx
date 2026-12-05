import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#3B82F6]">Academic Background</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Education
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              Combining formal Information Technology studies with visual communication and creative social media design.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
              {portfolioConfig.education.map((edu) => (
                <div
                  key={edu.id}
                  className="relative rounded-2xl border border-white/10 bg-[#0C0D12] p-6"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#3B82F6] bg-[#050505] sm:-left-[41px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#3B82F6]">
                      <GraduationCap className="h-4 w-4" />
                      <span>{edu.statusNote}</span>
                    </div>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      Class of {edu.graduationYear}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {edu.institution}
                    <span className="mx-2 text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-zinc-400">{edu.location}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {edu.focusSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
