import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface ConsultationBannerProps {
  heading?: string;
  description?: string;
  ctaLabel?: string;
}

export function ConsultationBanner({
  heading = "Let's Build Future Together.",
  description = 'Speak directly with a Bexon senior partner to scope your diagnostic sprint, operational targets, and transformation timeline.',
  ctaLabel = 'Get Started Now',
}: ConsultationBannerProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
      <div
        data-gsap="reveal"
        className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#1E8A8A] px-6 py-12 text-white sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-16"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0C1E21]">
            Ready to Transform
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/90">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          <Link
            to="/contact"
            className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#0C1E21] py-2 pr-2 pl-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-[#0C1E21] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{ctaLabel}</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1E8A8A] text-white transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
