import { motion, useReducedMotion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-sm font-medium text-[#3B82F6]">Creator Reviews</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted by Nepali Creators
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Feedback from content creators, esports organizers, and digital channels across Nepal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-300 tabular-nums sm:text-sm">
            <span>{portfolioConfig.personal.experienceLabel} Experience</span>
            <span className="text-zinc-600" aria-hidden="true">
              ·
            </span>
            <span>{portfolioConfig.personal.clientsLabel}</span>
            <span className="text-zinc-600" aria-hidden="true">
              ·
            </span>
            <span className="text-[#60A5FA]">3.7M+ Views</span>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.testimonials.map((review, index) => (
            <motion.article
              key={review.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0D12] p-6 transition-colors duration-200 hover:border-[#3B82F6]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#3B82F6] text-[#3B82F6]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-white/[0.08] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#08090D] font-display text-xs font-bold text-[#60A5FA]">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-semibold text-white">
                    {review.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                    <span>{review.creatorRole}</span>
                    <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-zinc-300">{review.category}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          {portfolioConfig.testimonialsNote}
        </p>
      </div>
    </section>
  );
}
