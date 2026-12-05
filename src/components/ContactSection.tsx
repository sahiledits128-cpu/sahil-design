import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  preselectedProjectType?: string;
}

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ preselectedProjectType }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    projectType: preselectedProjectType || portfolioConfig.contact.projectTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] = useState<
    'idle' | 'submitting' | 'demo-ready' | 'submitted' | 'error'
  >('idle');
  const [errorBanner, setErrorBanner] = useState('');

  useEffect(() => {
    if (preselectedProjectType) {
      setValues((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief project description (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Sahil Design Inquiry] ${values.projectType} — from ${values.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nProject Type: ${values.projectType}\n\nMessage:\n${values.message.trim()}`
    );
    return `mailto:${portfolioConfig.personal.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hi Sahil, I'm ${values.name.trim()} (${values.email.trim()}). I'd like to discuss a ${values.projectType} project:\n\n${values.message.trim()}`
    );
    return `${portfolioConfig.personal.whatsappUrl}?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorBanner('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = portfolioConfig.contact.contactFormEndpoint.trim();
    if (!endpoint) {
      // Honest front-end demo state: never fake a backend submission confirmation
      setSubmissionState('demo-ready');
      return;
    }

    try {
      setSubmissionState('submitting');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmissionState('submitted');
      setValues({
        name: '',
        email: '',
        projectType: portfolioConfig.contact.projectTypes[0],
        message: '',
      });
    } catch {
      setSubmissionState('error');
      setErrorBanner(
        'Could not deliver the form via the configured endpoint. Please use Email or WhatsApp below.'
      );
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Direct Contact Pathways */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#3B82F6]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {portfolioConfig.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {portfolioConfig.contact.subheading}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${portfolioConfig.personal.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0C0D12] p-4 transition-colors hover:border-[#3B82F6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#3B82F6]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Email</p>
                    <p className="truncate text-sm font-medium text-white">
                      {portfolioConfig.personal.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-[#3B82F6]" />
              </a>

              <a
                href={portfolioConfig.personal.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0C0D12] p-4 transition-colors hover:border-[#3B82F6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#3B82F6]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Instagram</p>
                    <p className="truncate text-sm font-medium text-white">
                      {portfolioConfig.personal.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-[#3B82F6]" />
              </a>

              <a
                href={portfolioConfig.personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0C0D12] p-4 transition-colors hover:border-[#3B82F6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#3B82F6]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">WhatsApp (Nepal)</p>
                    <p className="truncate font-mono text-sm font-medium text-white tabular-nums">
                      {portfolioConfig.personal.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-[#3B82F6]" />
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="rounded-2xl border border-white/10 bg-[#0C0D12] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="mt-2 block w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-project-type"
                  className="block text-sm font-medium text-zinc-200"
                >
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={values.projectType}
                  onChange={(e) => setValues((prev) => ({ ...prev, projectType: e.target.value }))}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                >
                  {portfolioConfig.contact.projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#0C0D12] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your design goals, platform format, or timeline..."
                  className="mt-2 block w-full resize-y rounded-lg border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {!portfolioConfig.contact.contactFormEndpoint && submissionState === 'idle' && (
                <p className="text-xs leading-relaxed text-zinc-400">
                  Front-end demo form: validating here prepares a pre-filled Email or WhatsApp message unless a backend form endpoint is configured in{' '}
                  <code className="font-mono text-zinc-300">portfolioConfig.ts</code>.
                </p>
              )}

              {/* Honest Front-end Demo State with Real Working Handoff Buttons */}
              {submissionState === 'demo-ready' && (
                <div
                  role="status"
                  className="rounded-xl border border-[#3B82F6]/40 bg-[#2563EB]/10 p-4 text-sm text-zinc-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                    <div>
                      <p className="font-medium text-white">
                        Front-end demo mode — no backend endpoint configured yet.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                        Your message passed validation. Send it directly to Sahil using one of the pre-filled options below:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email</span>
                        </a>
                        <a
                          href={buildWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-[#050505] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#3B82F6]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#3B82F6]" />
                          <span>Send via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Verified Backend Submission Success (only shown when real endpoint confirms 2xx) */}
              {submissionState === 'submitted' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p>
                    Thank you! Your inquiry has been delivered. Sahil will follow up via email.
                  </p>
                </div>
              )}

              {submissionState === 'error' && errorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p>{errorBanner}</p>
                </div>
              )}

              <div className="pt-1">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={submissionState === 'submitting'}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D12]"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submissionState === 'submitting'
                        ? 'Sending...'
                        : portfolioConfig.contact.contactFormEndpoint
                          ? 'Send Message'
                          : 'Prepare Message'}
                    </span>
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
