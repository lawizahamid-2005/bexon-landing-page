import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { SERVICES } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ConsultationBanner } from '../components/ConsultationBanner';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pageRef = useRef<HTMLDivElement>(null);
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  const [activePhase, setActivePhase] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGsapPageAnimations(pageRef);

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div ref={pageRef}>
      <section className="mx-auto max-w-[1240px] px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5E61] transition-colors hover:text-[#0C1E21]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Advisory Services</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A] tabular-nums">
              Practice {service.index}
            </p>
            <h1
              data-gsap="hero"
              className="mt-2 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#0C1E21]"
            >
              {service.title}
            </h1>
            <p
              data-gsap="hero"
              className="mt-5 text-base leading-relaxed text-[#4A5E61] sm:text-lg"
            >
              {service.fullDesc}
            </p>
          </div>

          <div
            data-gsap="hero-media"
            className="flex flex-col justify-between rounded-2xl border border-[#CBD7D7] bg-[#0C1E21] p-7 text-white lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium text-[#7CE0D8]">Verified Benchmark</p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums">
                {service.outcomeMetric}
              </p>
              <p className="mt-2 text-sm text-[#D8E5E5]">{service.outcomeLabel}</p>
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E8A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166F6F]"
            >
              <span>Request Scope Brief</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Deliverables + Interactive Methodology Tabs */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            data-gsap="reveal"
            className="rounded-2xl border border-[#CBD7D7] bg-white p-7 lg:col-span-5"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
              Core Deliverables
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#0C1E21]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8A8A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-gsap="reveal"
            className="rounded-2xl border border-[#CBD7D7] bg-white p-7 lg:col-span-7"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
              Execution Methodology
            </h2>
            <div
              role="tablist"
              aria-label="Methodology phases"
              className="mt-5 flex flex-wrap gap-1 rounded-lg bg-[#ECF0F0] p-1"
            >
              {service.methodology.map((m, idx) => (
                <button
                  key={m.phase}
                  type="button"
                  role="tab"
                  aria-selected={activePhase === idx}
                  onClick={() => setActivePhase(idx)}
                  className={`min-h-[36px] flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    activePhase === idx
                      ? 'bg-white text-[#0C1E21] shadow-xs'
                      : 'text-[#4A5E61] hover:text-[#0C1E21]'
                  }`}
                >
                  {m.phase}: {m.title}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-[#E6EEEE] pt-6">
              <p className="text-xs font-semibold text-[#1E8A8A]">
                {service.methodology[activePhase]?.phase}
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
                {service.methodology[activePhase]?.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E61]">
                {service.methodology[activePhase]?.description}
              </p>
            </div>
          </div>
        </div>

        {/* Practice FAQs */}
        <div data-gsap="reveal" className="mt-14 max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-[#CBD7D7] rounded-2xl border border-[#CBD7D7] bg-white">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-[#0C1E21] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#4A5E61] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5E61]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Related Services */}
        <div className="mt-16 border-t border-[#D8E5E5] pt-12">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0C1E21]">
            Complementary Practices
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-2xl border border-[#CBD7D7] bg-white p-6 transition-colors hover:border-[#1E8A8A]"
              >
                <span className="text-xs font-bold text-[#1E8A8A] tabular-nums">
                  {rel.index}.
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5E61]">
                  {rel.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
