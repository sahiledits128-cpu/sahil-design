import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              {portfolioConfig.personal.brandName}
            </a>
            <p className="mt-1.5 text-xs text-zinc-400">
              {portfolioConfig.personal.fullName}
              <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                ·
              </span>
              {portfolioConfig.personal.role}
              <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                ·
              </span>
              {portfolioConfig.personal.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            {[...portfolioConfig.navigation, { label: 'Contact', href: '#contact' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${portfolioConfig.personal.email}`}
              aria-label="Email Sahil Design"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C0D12] text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.personal.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sahil Design on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C0D12] text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.personal.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sahil Design on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C0D12] text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {portfolioConfig.personal.brandName} ({portfolioConfig.personal.fullName}). All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-[#0C0D12] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#3B82F6]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
