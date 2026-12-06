import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, Instagram, MessageCircle } from 'lucide-react';
import { portfolioConfig, type PortfolioProject } from '../config/portfolioConfig';
import { ProjectVisual } from './ConceptArtboard';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const roles = portfolioConfig.personal.rotatingRoles;
  const featuredProjects = portfolioConfig.projects.filter((p) => p.featured);

  const [roleIndex, setRoleIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [showcasePaused, setShowcasePaused] = useState(false);

  const stepFeatured = useCallback(
    (delta: number) => {
      if (featuredProjects.length <= 1) return;
      setSlideDirection(delta >= 0 ? 1 : -1);
      setFeaturedIndex((prev) => (prev + delta + featuredProjects.length) % featuredProjects.length);
    },
    [featuredProjects.length]
  );

  const selectFeatured = (idx: number) => {
    setSlideDirection(idx >= featuredIndex ? 1 : -1);
    setFeaturedIndex(idx);
  };

  useEffect(() => {
    if (shouldReduceMotion) return;
    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(roleTimer);
  }, [roles.length, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion || showcasePaused || featuredProjects.length <= 1) return;
    const slideTimer = window.setInterval(() => {
      stepFeatured(1);
    }, 4200);
    return () => window.clearInterval(slideTimer);
  }, [featuredProjects.length, shouldReduceMotion, showcasePaused, stepFeatured]);

  const activeFeatured = featuredProjects[featuredIndex] ?? portfolioConfig.projects[0];

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.06] pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      {/* Subtle ambient electric-blue studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[420px] rounded-full bg-[#2563EB]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-[#1D4ED8]/10 blur-[110px]"
      />

      {/* Restrained abstract geometric accent (desktop only) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-12 top-14 hidden h-28 w-28 rounded-full border border-[#3B82F6]/15 lg:block"
        />
      )}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium text-zinc-400"
              >
                <span>{portfolioConfig.personal.brandName}</span>
                <span className="mx-2 text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>{portfolioConfig.personal.location}</span>
              </motion.p>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 font-display text-[clamp(2.35rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-tight text-white"
              >
                {portfolioConfig.personal.heroHeadline}
              </motion.h1>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium sm:text-xl"
              >
                <span className="text-zinc-400">{portfolioConfig.personal.role}</span>
                <span className="text-zinc-600" aria-hidden="true">
                  /
                </span>
                <div className="relative h-7 min-w-[230px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex]}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="block font-display font-semibold text-[#3B82F6]"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-[17px]"
              >
                {portfolioConfig.personal.heroIntro}
              </motion.p>

              {/* Primary Calls to Action */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <MagneticButton>
                  <a
                    href="#portfolio"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  >
                    <span>Explore My Work</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </MagneticButton>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0C0D12] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>Let&apos;s Work Together</span>
                </a>
              </motion.div>
            </div>

            {/* Experience, Client Count & Direct Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 space-y-5 border-t border-white/[0.08] pt-6"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#0C0D12] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
                  <p className="font-display text-base font-bold text-white tabular-nums sm:text-xl">
                    {portfolioConfig.personal.experienceLabel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">Experience</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0C0D12] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
                  <p className="font-display text-base font-bold text-white tabular-nums sm:text-xl">
                    100+
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">Clients Served</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0C0D12] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
                  <p className="font-display text-base font-bold text-[#60A5FA] tabular-nums sm:text-xl">
                    3.7M+
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">Platform Views</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
                <a
                  href={portfolioConfig.personal.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-zinc-300 transition-colors hover:text-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
                >
                  <Instagram className="h-4 w-4 text-[#3B82F6]" />
                  <span>{portfolioConfig.personal.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>

                <a
                  href={portfolioConfig.personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-zinc-300 transition-colors hover:text-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
                >
                  <MessageCircle className="h-4 w-4 text-[#3B82F6]" />
                  <span>WhatsApp · {portfolioConfig.personal.whatsappNumber}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Featured Work Interactive Showcase */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div
              onMouseEnter={() => setShowcasePaused(true)}
              onMouseLeave={() => setShowcasePaused(false)}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0D12] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="min-w-0 truncate text-xs font-medium text-zinc-400">
                  <span>Featured Showcase</span>
                  <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-zinc-300">{activeFeatured.category}</span>
                </div>

                <div className="flex items-center gap-1 shrink-0" role="tablist" aria-label="Switch featured preview">
                  <button
                    type="button"
                    onClick={() => stepFeatured(-1)}
                    aria-label="Previous featured project"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  {featuredProjects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === featuredIndex}
                      aria-label={`Show featured concept ${idx + 1}: ${project.title}`}
                      onClick={() => selectFeatured(idx)}
                      className={`h-7 min-w-[28px] rounded-md px-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                        idx === featuredIndex
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.09] hover:text-white'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => stepFeatured(1)}
                    aria-label="Next featured project"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(activeFeatured)}
                className={`group relative flex w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                  activeFeatured.image ? 'min-h-[240px] bg-[#050505]' : 'aspect-[4/3] bg-[#050505]'
                } ${activeFeatured.visualSurface === 'light' ? 'bg-white' : ''}`}
              >
                <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
                  <motion.div
                    key={activeFeatured.id}
                    custom={slideDirection}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: slideDirection * 40 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: slideDirection * -40 }
                    }
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className="flex w-full items-center justify-center"
                  >
                    <ProjectVisual
                      project={activeFeatured}
                      fit={activeFeatured.image ? 'contain-bounded' : 'cover'}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="text-xs font-medium text-white">Open Case Study</span>
                  <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" />
                </div>
              </button>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    {activeFeatured.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {activeFeatured.statusLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(activeFeatured)}
                  className="shrink-0 rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  Inspect
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Category Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-white/[0.06] bg-[#08090D] py-3 sm:mt-16"
      >
        <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-wide text-zinc-400">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 whitespace-nowrap">
              <span>Sports Graphics</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Social Media Posts</span>
              <span className="text-[#3B82F6]">·</span>
              <span>YouTube Thumbnails</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Visual Branding</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Event &amp; Campaign Posters</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Sahil Design · Bharatpur, Nepal</span>
              <span className="text-[#3B82F6]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
