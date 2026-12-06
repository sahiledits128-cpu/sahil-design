import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Quote,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  portfolioConfig,
  type CreatorReview,
  type PortfolioCategory,
} from '../config/portfolioConfig';
import { trackEvent } from '../utils/analytics';

const STORAGE_KEY = 'sahil-design-submitted-reviews-v1';

type ReviewCategory = Exclude<PortfolioCategory, 'All'>;

interface SubmittedReview extends CreatorReview {
  isUserSubmitted?: boolean;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [userReviews, setUserReviews] = useState<SubmittedReview[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [cardsPerView, setCardsPerView] = useState<number>(3);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Review writing form state
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [creatorRole, setCreatorRole] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [category, setCategory] = useState<ReviewCategory>('Thumbnails');
  const [rating, setRating] = useState<number>(5);
  const [quote, setQuote] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedNotice, setSubmittedNotice] = useState<boolean>(false);

  const allReviews: SubmittedReview[] = useMemo(
    () => [...userReviews, ...portfolioConfig.testimonials],
    [userReviews]
  );

  // Responsive slides per view (1 on mobile, 2 on tablet, 3 on desktop)
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, allReviews.length - cardsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const stepSlide = useCallback(
    (delta: number) => {
      if (maxIndex === 0) return;
      setSlideDirection(delta >= 0 ? 1 : -1);
      setCurrentIndex((prev) => {
        const next = prev + delta;
        if (next > maxIndex) return 0;
        if (next < 0) return maxIndex;
        return next;
      });
    },
    [maxIndex]
  );

  useEffect(() => {
    if (shouldReduceMotion || isPaused || formOpen || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      stepSlide(1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [formOpen, isPaused, maxIndex, shouldReduceMotion, stepSlide]);

  const persistUserReviews = (next: SubmittedReview[]) => {
    setUserReviews(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleSubmitReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    const cleanName = name.trim();
    const cleanRole = creatorRole.trim();
    const cleanQuote = quote.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (cleanRole.length < 2) {
      setFormError('Please enter your channel, team, or role.');
      return;
    }
    if (cleanQuote.length < 12) {
      setFormError('Please write a short review (at least 12 characters).');
      return;
    }

    const newReview: SubmittedReview = {
      id: `user-review-${Date.now()}`,
      name: cleanName,
      initials: getInitials(cleanName),
      creatorRole: cleanRole,
      location: location.trim() || 'Nepal',
      category,
      rating,
      quote: cleanQuote,
      isUserSubmitted: true,
    };

    persistUserReviews([newReview, ...userReviews]);
    trackEvent('submit_creator_review', {
      category,
      rating: String(rating),
    });

    setName('');
    setCreatorRole('');
    setLocation('');
    setRating(5);
    setQuote('');
    setFormOpen(false);
    setSubmittedNotice(true);
    setSlideDirection(-1);
    setCurrentIndex(0);
  };

  const handleDeleteUserReview = (id: string) => {
    persistUserReviews(userReviews.filter((r) => r.id !== id));
  };

  const visibleReviews = allReviews.slice(currentIndex, currentIndex + cardsPerView);

  return (
    <section id="reviews" className="border-b border-white/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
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

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-300 tabular-nums sm:text-sm">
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

            <button
              type="button"
              onClick={() => {
                setFormOpen((prev) => !prev);
                setSubmittedNotice(false);
                setFormError('');
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {formOpen ? (
                <>
                  <X className="h-4 w-4" />
                  <span>Close Review Form</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>Write a Review</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Review Writing System Panel */}
        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmitReview}
                noValidate
                className="mt-8 rounded-2xl border border-[#3B82F6]/40 bg-[#0C0D12] p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Share Your Experience with Sahil Design
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Your review appears immediately in the slider below (saved locally in this browser).
                    </p>
                  </div>

                  {/* Interactive 1-5 Star Selector */}
                  <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Select rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= rating;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                          aria-checked={rating === value}
                          role="radio"
                          className="rounded-md p-1.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                        >
                          <Star
                            className={`h-5 w-5 transition-colors ${
                              active ? 'fill-[#3B82F6] text-[#3B82F6]' : 'text-zinc-600'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label htmlFor="review-name" className="block text-xs font-medium text-zinc-300">
                      Your Name
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohan Sharma"
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-role" className="block text-xs font-medium text-zinc-300">
                      Channel / Brand / Role
                    </label>
                    <input
                      id="review-role"
                      type="text"
                      value={creatorRole}
                      onChange={(e) => setCreatorRole(e.target.value)}
                      placeholder="e.g. YouTube Creator"
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-category" className="block text-xs font-medium text-zinc-300">
                      Project Category
                    </label>
                    <select
                      id="review-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ReviewCategory)}
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus-visible:ring-[#3B82F6]"
                    >
                      {portfolioConfig.categories
                        .filter((cat): cat is ReviewCategory => cat !== 'All')
                        .map((cat) => (
                          <option key={cat} value={cat} className="bg-[#0C0D12] text-white">
                            {cat}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="review-location" className="block text-xs font-medium text-zinc-300">
                      City / Location (Optional)
                    </label>
                    <input
                      id="review-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Bharatpur, Nepal"
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="review-quote" className="block text-xs font-medium text-zinc-300">
                    Your Review
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share how Sahil's designs helped your channel, tournament, or brand..."
                    className="mt-1.5 block w-full resize-y rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                  />
                </div>

                {formError && (
                  <p className="mt-3 text-xs text-red-400" role="alert">
                    {formError}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white sm:text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {submittedNotice && (
          <div
            role="status"
            className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <p>Thank you! Your review has been published to the sliding carousel below.</p>
          </div>
        )}

        {/* Sliding Carousel of Reviews */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-10"
        >
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
              <motion.div
                key={`${currentIndex}-${cardsPerView}-${allReviews.length}`}
                custom={slideDirection}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: slideDirection * 48 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDirection * -48 }
                }
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
              >
                {visibleReviews.map((review) => (
                  <article
                    key={review.id}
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
                        <div className="flex items-center gap-2">
                          {review.isUserSubmitted && (
                            <button
                              type="button"
                              onClick={() => handleDeleteUserReview(review.id)}
                              aria-label={`Remove your submitted review by ${review.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <Quote className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                        </div>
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
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Navigation & Indicator Dots */}
          {maxIndex > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Review slider pages">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to review slide ${idx + 1}`}
                      onClick={() => {
                        setSlideDirection(idx >= currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                        isActive ? 'w-7 bg-[#2563EB]' : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C0D12] text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0C0D12] text-zinc-300 transition-colors hover:border-[#3B82F6]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 text-xs text-zinc-500">
          {portfolioConfig.testimonialsNote} Reviews submitted on this device are stored in your browser&apos;s local storage.
        </p>
      </div>
    </section>
  );
}
