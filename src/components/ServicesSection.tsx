import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-sm font-medium text-[#3B82F6]">Design Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Creative Focus Areas
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Portfolio service categories offered under Sahil Design—editable in{' '}
            <code className="font-mono text-zinc-300">portfolioConfig.ts</code>.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0D12] p-6 transition-colors duration-200 hover:border-[#3B82F6]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#3B82F6] tabular-nums">
                    {service.number}.
                  </span>
                  <span className="text-xs text-zinc-500">Service Category</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                <p className="mt-4 text-xs text-zinc-300">
                  {service.deliverableExamples.join(' · ')}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#3B82F6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
