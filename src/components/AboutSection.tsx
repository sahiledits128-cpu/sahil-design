import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioConfig, resolveAssetUrl } from '../config/portfolioConfig';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Creative Portrait Poster & Confirmed Profile Facts */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#3B82F6]">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {portfolioConfig.personal.bioHeading}
            </h2>

            {/* Full Uncropped Creative Portrait Frame */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0C0D12]">
              {portfolioConfig.personal.profileImage && !imgFailed ? (
                <img
                  src={resolveAssetUrl(portfolioConfig.personal.profileImage)}
                  alt={portfolioConfig.personal.profileImageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="block h-auto w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-[#0C0D12] p-6 text-center">
                  <span className="font-display text-3xl font-bold text-white">
                    {portfolioConfig.personal.monogram}
                  </span>
                  <span className="mt-2 text-xs text-zinc-400">
                    {portfolioConfig.personal.fullName}
                  </span>
                </div>
              )}
            </div>

            <dl className="mt-6 space-y-3.5 border-t border-white/[0.08] pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Professional Name</dt>
                <dd className="font-medium text-white text-right">
                  {portfolioConfig.personal.brandName}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Profession</dt>
                <dd className="font-medium text-white text-right">
                  {portfolioConfig.personal.role}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Location</dt>
                <dd className="font-medium text-white text-right">
                  {portfolioConfig.personal.location}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Education</dt>
                <dd className="font-medium text-white text-right">
                  {portfolioConfig.education[0].degree} · {portfolioConfig.education[0].institution}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Experience</dt>
                <dd className="font-mono font-medium text-white tabular-nums text-right">
                  {portfolioConfig.personal.experienceLabel}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Clients Served</dt>
                <dd className="font-mono font-medium text-white tabular-nums text-right">
                  {portfolioConfig.personal.clientsLabel}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Primary Tools</dt>
                <dd className="font-medium text-white text-right">
                  {portfolioConfig.personal.primaryTools}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-zinc-400">Digital Reach</dt>
                <dd className="font-mono font-medium text-[#60A5FA] tabular-nums text-right">
                  {portfolioConfig.personal.digitalReach}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Biography Narrative & Skill Groups */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5">
              <p className="text-lg leading-relaxed text-zinc-100 sm:text-xl">
                {portfolioConfig.personal.bioParagraphs[0]}
              </p>
              {portfolioConfig.personal.bioParagraphs.slice(1).map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-zinc-300">
                  {paragraph}
                </p>
              ))}

              <p className="border-t border-white/[0.08] pt-5 font-display text-lg font-semibold tracking-tight text-[#3B82F6] sm:text-xl">
                {portfolioConfig.personal.tagline}
              </p>
            </div>

            <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#0C0D12] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-white">
                  Design Focus &amp; Core Software
                </h3>
                <span className="text-xs text-zinc-400">
                  {portfolioConfig.personal.primaryTools}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {portfolioConfig.skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-lg border border-white/[0.06] bg-[#08090D] p-4"
                  >
                    <h4 className="font-display text-sm font-semibold text-white">
                      {group.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {group.description}
                    </p>
                    <p className="mt-3 text-xs text-[#60A5FA]">
                      {group.confirmedFocus.join(' · ')}
                    </p>
                    <p className="mt-2 border-t border-white/[0.06] pt-2 text-[11px] text-zinc-500">
                      {group.toolsNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
