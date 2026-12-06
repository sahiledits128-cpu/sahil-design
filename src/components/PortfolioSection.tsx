import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  portfolioConfig,
  resolveAssetUrl,
  type PortfolioCategory,
  type PortfolioProject,
} from '../config/portfolioConfig';
import { ProjectVisual } from './ConceptArtboard';
import { trackEvent } from '../utils/analytics';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

interface TiltCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

function ProjectCard({ project, onSelect }: TiltCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 4).toFixed(2)),
      rotateY: Number((x * 4).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="mb-6 break-inside-avoid" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }
        }
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0C0D12] text-left transition-colors duration-200 hover:border-[#3B82F6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
      >
        <div
          className={`relative w-full overflow-hidden border-b border-white/[0.08] ${
            project.image ? '' : 'aspect-[4/3]'
          } ${project.visualSurface === 'light' ? 'bg-white' : 'bg-[#050505]'}`}
        >
          <ProjectVisual
            project={project}
            fit={project.image ? 'natural' : 'cover'}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div>
              <p className="text-xs font-medium text-[#60A5FA]">{project.category}</p>
              <p className="text-sm font-medium text-white">View Project Details</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-white" />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-xs text-zinc-400">
              <span>{project.category}</span>
              <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span>{project.yearLabel}</span>
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#60A5FA]">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
            <span>{project.statusLabel}</span>
            <span className="font-medium text-zinc-200 group-hover:text-white">Case Study →</span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [reelPaused, setReelPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const reelProjects = useMemo(() => {
    const categoriesOrder: Exclude<PortfolioCategory, 'All'>[] = [
      'Sports Graphics',
      'Social Media Posts',
      'Thumbnails',
      'Branding',
      'Posters',
      'Esports Works',
      'Merch Design',
    ];
    const picked: PortfolioProject[] = [];
    for (const cat of categoriesOrder) {
      const items = portfolioConfig.projects
        .filter((p) => p.category === cat && Boolean(p.image))
        .slice(0, 2);
      picked.push(...items);
    }
    return picked;
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-sm font-medium text-[#3B82F6]">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Portfolio &amp; Case Studies
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Selected visual work across sports graphics, social media posts, thumbnails, branding, posters, esports works, and merch design by Sahil Design.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setReelPaused((prev) => !prev)}
            aria-pressed={reelPaused}
            className="inline-flex min-h-[38px] w-fit items-center gap-2 rounded-lg border border-white/10 bg-[#0C0D12] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#3B82F6]/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {reelPaused ? <Play className="h-3.5 w-3.5 text-[#3B82F6]" /> : <Pause className="h-3.5 w-3.5 text-[#3B82F6]" />}
            <span>{reelPaused ? 'Resume Work Slider' : 'Pause Work Slider'}</span>
          </button>
        </motion.div>

        {/* Continuous Horizontal Sliding Showcase Reel (Exact Proportions) */}
        <div
          aria-label="Continuous sliding showcase of selected works"
          className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08090D] py-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#08090D] to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#08090D] to-transparent sm:w-16"
          />
          <div
            className={`animate-works-reel flex w-max gap-4 px-4 ${
              reelPaused ? 'animate-works-reel-paused' : ''
            }`}
          >
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex shrink-0 gap-4">
                {reelProjects.map((project) => (
                  <button
                    key={`${dupIdx}-${project.id}`}
                    type="button"
                    tabIndex={dupIdx === 1 ? -1 : 0}
                    aria-hidden={dupIdx === 1}
                    onClick={() => onSelectProject(project)}
                    className="group relative flex w-fit min-w-[160px] shrink-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0C0D12] text-left transition-colors hover:border-[#3B82F6]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    <div
                      className={`flex h-44 w-full items-center justify-center overflow-hidden sm:h-52 ${
                        project.visualSurface === 'light' ? 'bg-white' : 'bg-[#050505]'
                      }`}
                    >
                      <img
                        src={resolveAssetUrl(project.image)}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block h-full w-auto max-w-none transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex w-0 min-w-full items-center justify-between gap-2 px-3 py-2.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-medium text-[#60A5FA]">
                          {project.category}
                        </p>
                        <p className="truncate font-display text-xs font-semibold text-white">
                          {project.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-white" />
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0C0D12] p-1.5"
        >
          {portfolioConfig.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  trackEvent('filter_portfolio_category', { category });
                }}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Masonry Grid (Exact Uncropped Image Dimensions) */}
        {filteredProjects.length > 0 ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0C0D12] p-8 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No {activeCategory} projects added yet
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Add entries for this category in{' '}
              <code className="font-mono text-zinc-300">src/config/portfolioConfig.ts</code> or view all current work.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Show All Work
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
