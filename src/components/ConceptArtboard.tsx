import { useState } from 'react';
import { resolveAssetUrl, type PortfolioProject } from '../config/portfolioConfig';

interface ConceptArtboardProps {
  theme: PortfolioProject['artboardTheme'];
  title: string;
}

/**
 * High-craft bespoke demonstration artboards rendered via clean vector geometry & typography.
 * Clearly labeled as Concept Placeholder visuals until real artwork paths are added to portfolioConfig.ts.
 */
export function ConceptArtboard({ theme, title }: ConceptArtboardProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A0C12] select-none">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {theme === 'sports-matchday' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#2563EB]/30 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>MATCHDAY CONCEPT</span>
            <span className="text-[#3B82F6]">4:5 SOCIAL FRAME</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                MATCH
                <br />
                <span className="text-[#3B82F6]">DAY</span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">Fixture Hierarchy · Rim Contrast</p>
            </div>

            <svg
              viewBox="0 0 120 120"
              className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
              <circle cx="60" cy="60" r="34" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M36 78 L60 32 L84 78 Z" fill="rgba(37,99,235,0.22)" stroke="#FAFAFA" strokeWidth="1.5" />
              <circle cx="60" cy="58" r="6" fill="#3B82F6" />
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">SAHIL DESIGN</span>
          </div>
        </div>
      )}

      {theme === 'social-campaign' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 left-1/3 h-44 w-44 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>CAROUSEL SYSTEM</span>
            <span className="text-[#3B82F6]">SLIDE 01 / 05</span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-2.5">
            <div className="col-span-2 rounded-lg border border-white/15 bg-[#111520] p-3.5">
              <div className="h-1.5 w-10 rounded-full bg-[#3B82F6]" />
              <div className="mt-3 font-display text-lg font-bold leading-tight text-white">
                Visual Story Architecture
              </div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/15" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/10" />
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-[#2563EB]/40 bg-[#2563EB]/10 p-3">
              <span className="font-mono text-[10px] text-[#60A5FA]">02</span>
              <div className="space-y-1.5">
                <div className="h-6 rounded bg-white/10" />
                <div className="h-1.5 w-full rounded-full bg-white/20" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">FEED + STORY</span>
          </div>
        </div>
      )}

      {theme === 'brand-identity' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/4 h-44 w-44 rounded-full bg-[#2563EB]/20 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>IDENTITY GRID</span>
            <span className="text-[#3B82F6]">MARK + SYSTEM</span>
          </div>

          <div className="my-auto flex items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-[#11131A]">
              <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
                <rect x="8" y="8" width="48" height="48" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
                <path d="M20 42 L32 18 L44 42" fill="none" stroke="#FAFAFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="24" y1="35" x2="40" y2="35" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="font-display text-xl font-bold text-white">Geometric Mark</div>
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-sm bg-[#050505] ring-1 ring-white/25" />
                <span className="h-4 w-4 rounded-sm bg-[#FAFAFA]" />
                <span className="h-4 w-4 rounded-sm bg-[#2563EB]" />
                <span className="font-mono text-[10px] text-zinc-400">60 · 30 · 10</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">BRAND KIT</span>
          </div>
        </div>
      )}

      {theme === 'thumbnail-creator' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-6 h-40 w-40 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>16:9 SAFE FRAME</span>
            <span className="text-[#3B82F6]">HIGH CONTRAST</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                BOLD HOOK
              </div>
              <div className="mt-1 inline-block bg-[#2563EB] px-2 py-0.5 font-display text-sm font-bold text-white">
                3-WORD FOCUS
              </div>
            </div>
            <div className="relative flex h-20 w-24 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#121622]">
              <div className="h-10 w-10 rounded-full border-2 border-[#3B82F6]" />
              <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1 py-0.5 font-mono text-[9px] text-white">
                12:40
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">YOUTUBE 16:9</span>
          </div>
        </div>
      )}

      {theme === 'event-poster' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-6 h-40 w-40 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>EDITORIAL POSTER</span>
            <span className="text-[#3B82F6]">MODULAR GRID</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-display text-3xl font-extrabold leading-none tracking-tight text-white">
                CITY
                <br />
                PULSE
              </div>
              <div className="font-mono text-[11px] text-[#60A5FA]">VISUAL NIGHT SERIES</div>
            </div>
            <svg viewBox="0 0 90 90" className="h-20 w-20 shrink-0" aria-hidden="true">
              <circle cx="45" cy="45" r="36" fill="none" stroke="#2563EB" strokeWidth="2" />
              <circle cx="45" cy="45" r="22" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
              <line x1="9" y1="45" x2="81" y2="45" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <line x1="45" y1="9" x2="45" y2="81" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">PRINT · DIGITAL</span>
          </div>
        </div>
      )}

      {theme === 'sports-lineup' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>SQUAD LINEUP</span>
            <span className="text-[#3B82F6]">XI FORMATION</span>
          </div>

          <div className="my-auto flex flex-col items-center gap-2.5 py-2">
            <div className="flex gap-4">
              {[9, 10, 11].map((num) => (
                <div
                  key={num}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#3B82F6]/60 bg-[#2563EB]/15 font-mono text-xs font-medium text-white tabular-nums"
                >
                  {num}
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              {[6, 8, 7].map((num) => (
                <div
                  key={num}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#12151E] font-mono text-xs text-zinc-200 tabular-nums"
                >
                  {num}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {[3, 4, 5, 2].map((num) => (
                <div
                  key={num}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-[#0F1219] font-mono text-xs text-zinc-300 tabular-nums"
                >
                  {num}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">SPORTS SYSTEM</span>
          </div>
        </div>
      )}

      {theme === 'esports-works' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>ESPORTS BROADCAST</span>
            <span className="text-[#3B82F6]">BRACKET · ROSTER</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                ARENA
                <br />
                <span className="text-[#3B82F6]">STAGE</span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">Matchups · Overlays · MVP</p>
            </div>

            <svg viewBox="0 0 110 110" className="h-24 w-24 shrink-0" aria-hidden="true">
              <polygon
                points="55,10 95,30 85,82 55,100 25,82 15,30"
                fill="rgba(37,99,235,0.14)"
                stroke="#2563EB"
                strokeWidth="2"
              />
              <polygon
                points="55,24 80,38 73,74 55,86 37,74 30,38"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.5"
              />
              <circle cx="55" cy="54" r="7" fill="#3B82F6" />
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">ESPORTS WORKS</span>
          </div>
        </div>
      )}

      {theme === 'merch-design' && (
        <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-[#2563EB]/20 blur-3xl"
          />
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400">
            <span>APPAREL MOCKUP</span>
            <span className="text-[#3B82F6]">PRINT SPEC</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                MERCH
                <br />
                <span className="text-[#3B82F6]">DROP</span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">Jersey · Hoodie · Tee Print</p>
            </div>

            <svg viewBox="0 0 110 110" className="h-24 w-24 shrink-0" aria-hidden="true">
              <path
                d="M32 22 L44 18 C47 24 63 24 66 18 L78 22 L94 38 L82 50 L74 44 L74 90 L36 90 L36 44 L28 50 L16 38 Z"
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <rect
                x="44"
                y="42"
                width="22"
                height="26"
                rx="2"
                fill="rgba(37,99,235,0.22)"
                stroke="#3B82F6"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
            <span>CONCEPT PLACEHOLDER</span>
            <span className="font-mono">MERCH DESIGN</span>
          </div>
        </div>
      )}

      {/* Subtle screen-reader & visual label */}
      <span className="sr-only">{title} — Concept demonstration placeholder</span>
    </div>
  );
}

interface ProjectVisualProps {
  project: PortfolioProject;
  className?: string;
  fit?: 'cover' | 'contain' | 'cover-center' | 'natural' | 'contain-bounded';
}

export function ProjectVisual({ project, className = '', fit }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    const effectiveFit = fit ?? project.visualFit ?? 'cover';
    const fitClass =
      effectiveFit === 'natural'
        ? 'block h-auto w-full'
        : effectiveFit === 'contain-bounded'
          ? 'mx-auto block max-h-[380px] sm:max-h-[420px] w-auto max-w-full object-contain'
          : effectiveFit === 'contain'
            ? 'h-full w-full object-contain object-center p-3'
            : effectiveFit === 'cover-center'
              ? 'h-full w-full object-cover object-center'
              : 'h-full w-full object-cover object-top';
    return (
      <img
        src={resolveAssetUrl(project.image)}
        alt={project.imageAlt || project.title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${fitClass} ${className}`}
      />
    );
  }

  return <ConceptArtboard theme={project.artboardTheme} title={project.title} />;
}
