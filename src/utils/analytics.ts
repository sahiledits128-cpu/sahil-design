import { portfolioConfig } from '../config/portfolioConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;

export function getGaMeasurementId(): string {
  const fromConfig = portfolioConfig.analytics.googleAnalyticsId.trim();
  const fromEnv = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';
  return fromConfig || fromEnv;
}

export function initAnalytics(): void {
  if (analyticsInitialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const measurementId = getGaMeasurementId();
  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return;
  }

  analyticsInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_title: document.title,
    page_path: window.location.pathname,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackEvent(eventName: string, params?: Record<string, string>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}
