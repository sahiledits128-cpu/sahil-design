import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioProject } from '../config/portfolioConfig';
import { ProjectVisual } from './ConceptArtboard';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C0D12] p-5 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#3B82F6]">
                  {project.category}
                  <span className="mx-2 text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-zinc-400">{project.statusLabel}</span>
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#08090D] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Visual Preview Frame (Exact Natural Proportions) */}
            <div
              className={`mt-6 w-full overflow-hidden rounded-xl border border-white/10 ${
                project.image ? '' : 'aspect-[16/10]'
              } ${project.visualSurface === 'light' ? 'bg-white' : 'bg-[#050505]'}`}
            >
              <ProjectVisual project={project} fit={project.image ? 'natural' : 'cover'} />
            </div>

            {project.isConceptPlaceholder && (
              <p className="mt-3 text-xs text-zinc-400">
                Concept / Demonstration Preview: Replace with Sahil&apos;s supplied artwork in{' '}
                <code className="font-mono text-zinc-300">src/config/portfolioConfig.ts</code>.
              </p>
            )}

            {/* Case Study Breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Brief</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.brief}</p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Design Objective</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.objective}</p>
              </div>
              <div className="sm:col-span-2">
                <h3 className="font-display text-sm font-semibold text-white">Creative Approach</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.creativeApproach}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Deliverables</h3>
                <p className="mt-2 text-sm text-zinc-300">
                  {project.deliverables.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Tools Used</h3>
                <p className="mt-2 text-sm text-zinc-400">{project.toolsPlaceholder}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>View Live Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Request Similar Design</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
