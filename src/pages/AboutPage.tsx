import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS, IMAGES, LEADERSHIP, OFFICES } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

const OPERATING_VALUES = [
  {
    number: '01',
    title: 'Precision Over Volume',
    description:
      'We take on a focused slate of transformations each quarter so every client receives senior partner attention from kickoff to audit.',
  },
  {
    number: '02',
    title: 'Financial Accountability',
    description:
      'Recommendations are always tied to balance-sheet outcomes—working capital, operating margin, and verified cost-to-serve.',
  },
  {
    number: '03',
    title: 'Durable Knowledge Transfer',
    description:
      'Success means your internal teams outgrow us. We document playbooks, train managers, and hand over clean operational telemetry.',
  },
];

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      {/* Header */}
      <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A]">
              About Bexon
            </p>
            <h1
              data-gsap="hero"
              className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C1E21]"
            >
              An advisory firm built for operators, not slide decks
            </h1>
            <p
              data-gsap="hero"
              className="mt-5 text-base leading-relaxed text-[#4A5E61] sm:text-lg"
            >
              Founded in London in 2012, Bexon has grown to 14 offices worldwide by uniting
              board-level strategic rigor with hands-on systems and operations execution.
            </p>
            <div data-gsap="hero" className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E8A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166F6F]"
              >
                <span>Explore Practices</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#0C1E21] px-5 py-2.5 text-sm font-medium text-[#0C1E21] transition-colors hover:bg-[#0C1E21] hover:text-white"
              >
                <span>Meet Our Partners</span>
              </Link>
            </div>
          </div>

          <div data-gsap="hero-media" className="lg:col-span-6">
            <div className="h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#CBD7D7] bg-[#0C1E21]">
              <ResilientImage
                src={IMAGES.about}
                alt="Bexon leadership consulting team in discussion"
                fallbackTitle="Bexon Partners"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Metrics Band */}
        <div
          data-gsap="stagger-group"
          className="mt-12 grid grid-cols-2 divide-y divide-[#CBD7D7] rounded-2xl border border-[#CBD7D7] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {HERO_METRICS.map((item) => (
            <div key={item.label} data-gsap="stagger-item" className="px-6 py-6">
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21] tabular-nums sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[#4A5E61] sm:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-y border-[#D8E5E5] bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E8A8A]">Our Standard</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21]">
              Three principles that govern every client mandate
            </h2>
          </div>

          <div
            data-gsap="stagger-group"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {OPERATING_VALUES.map((val) => (
              <div
                key={val.number}
                data-gsap="stagger-item"
                className="rounded-2xl border border-[#CBD7D7] bg-[#F4F7F7] p-7"
              >
                <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#1E8A8A] tabular-nums">
                  {val.number}.
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E61]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Partners */}
      <section className="mx-auto max-w-[1240px] px-4 py-20 sm:px-6 lg:px-8">
        <div data-gsap="reveal" className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E8A8A]">Leadership</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21]">
            Senior partners leading client transformations
          </h2>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {LEADERSHIP.map((leader) => (
            <div
              key={leader.name}
              data-gsap="stagger-item"
              className="flex flex-col justify-between rounded-2xl border border-[#CBD7D7] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#4A5E61]">
                  <span>{leader.office}</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21]">
                  {leader.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#1E8A8A]">
                  {leader.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5E61]">
                  {leader.focus}
                </p>
              </div>
              <p className="mt-5 border-t border-[#E6EEEE] pt-4 text-xs text-[#4A5E61]">
                {leader.experience}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Presence */}
      <section className="border-t border-[#D8E5E5] bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-[#CBD7D7] bg-[#F4F7F7] p-6"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21]">
                  {office.city}
                </h3>
                <p className="mt-2 text-sm text-[#4A5E61]">{office.address}</p>
                <div className="mt-4 space-y-1 text-xs text-[#0C1E21] tabular-nums">
                  <p>{office.phone}</p>
                  <p className="text-[#1E8A8A]">{office.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
