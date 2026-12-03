import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_PLANS, PROCESS_STEPS, SERVICES } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ConsultationBanner } from '../components/ConsultationBanner';

export function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  useGsapPageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      <section className="mx-auto max-w-[1280px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-3xl">
          <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A]">
            Our Services
          </p>
          <h1
            data-gsap="hero"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C1E21]"
          >
            Solutions That Drive Sustainable Business Growth
          </h1>
          <p
            data-gsap="hero"
            className="mt-4 text-base leading-relaxed text-[#4A5E61] sm:text-lg"
          >
            Explore Bexon&apos;s six core corporate advisory practices, phased execution
            methodology, and flexible retainer options.
          </p>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              data-gsap="stagger-item"
              className="group flex flex-col justify-between rounded-2xl border border-[#CBD7D7] bg-white p-7 transition-colors duration-150 hover:border-[#1E8A8A]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1E8A8A] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD7D7] text-[#0C1E21] transition-colors group-hover:border-[#1E8A8A] group-hover:bg-[#1E8A8A] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5E61]">
                  {service.fullDesc}
                </p>

                <ul className="mt-6 space-y-2 border-t border-[#E6EEEE] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0C1E21]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8A8A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-baseline justify-between border-t border-[#E6EEEE] pt-5">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21] tabular-nums">
                  {service.outcomeMetric}
                </span>
                <span className="text-xs text-[#4A5E61]">{service.outcomeLabel}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Advisory Pricing Plans */}
      <section className="border-y border-[#D8E5E5] bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div
            data-gsap="reveal"
            className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-sm font-medium text-[#1E8A8A]">Pricing Plans</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21]">
                Flexible Advisory Retainers
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Retainer billing cadence"
              className="inline-flex rounded-lg bg-[#ECF0F0] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={billing === 'monthly'}
                onClick={() => setBilling('monthly')}
                className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-white text-[#0C1E21] shadow-xs'
                    : 'text-[#4A5E61] hover:text-[#0C1E21]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={billing === 'annual'}
                onClick={() => setBilling('annual')}
                className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  billing === 'annual'
                    ? 'bg-white text-[#0C1E21] shadow-xs'
                    : 'text-[#4A5E61] hover:text-[#0C1E21]'
                }`}
              >
                Annual (Save 15%)
              </button>
            </div>
          </div>

          <div
            data-gsap="stagger-group"
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                data-gsap="stagger-item"
                className={`flex flex-col justify-between rounded-2xl border p-8 ${
                  plan.recommended
                    ? 'border-[#0C1E21] bg-[#0C1E21] text-white'
                    : 'border-[#CBD7D7] bg-[#F4F7F7] text-[#0C1E21]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="text-xs font-semibold text-[#7CE0D8]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      plan.recommended ? 'text-[#D8E5E5]' : 'text-[#4A5E61]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y py-5 border-current/10">
                    <span className="font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums">
                      {billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.recommended ? 'text-[#B7CACA]' : 'text-[#4A5E61]'
                      }`}
                    >
                      / month
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.recommended ? 'text-[#7CE0D8]' : 'text-[#1E8A8A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className={`mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    plan.recommended
                      ? 'bg-[#1E8A8A] text-white hover:bg-white hover:text-[#0C1E21]'
                      : 'bg-[#0C1E21] text-white hover:bg-[#1E8A8A]'
                  }`}
                >
                  <span>Choose {plan.name}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Model */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div data-gsap="reveal" className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E8A8A]">Our Process</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21]">
            How engagements progress from audit to scale
          </h2>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              data-gsap="stagger-item"
              className="rounded-2xl border border-[#CBD7D7] bg-white p-7"
            >
              <div className="flex items-center justify-between text-xs text-[#4A5E61]">
                <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#1E8A8A] tabular-nums">
                  {step.number}.
                </span>
                <span className="tabular-nums">{step.duration}</span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5E61]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
