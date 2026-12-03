import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Headphones,
  Lightbulb,
} from 'lucide-react';
import {
  CLIENT_PARTNERS,
  HERO_COUNTERS,
  HOME_FAQS,
  IMAGES,
  INSIGHTS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_FEATURES,
} from '../data/bexonData';
import { DemoCardItem } from '../data/showcaseData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

const INDUSTRIES = [
  'All',
  'Financial Services',
  'Sustainability',
  'Enterprise Tech',
  'Supply Chain',
] as const;

const FEATURE_ICONS = [Lightbulb, Award, Headphones];

export function CorporateHomePage({ demo }: { demo: DemoCardItem }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedIndustry, setSelectedIndustry] =
    useState<(typeof INDUSTRIES)[number]>('All');
  const [missionTab, setMissionTab] = useState<'mission' | 'vision'>('mission');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGsapPageAnimations(pageRef);

  const filteredProjects =
    selectedIndustry === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.industry === selectedIndustry);

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  return (
    <div
      ref={pageRef}
      dir={demo.isRtl ? 'rtl' : 'ltr'}
      className="bg-[#ECF0F0]"
    >
      {/* Hero Section */}
      <section className="mx-auto max-w-[1340px] px-3 pt-6 pb-10 sm:px-6 lg:px-8">
        <div
          className={`overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 ${
            demo.darkHero
              ? 'bg-[#0C1E21] text-white'
              : 'border border-[#CBD7D7] bg-white text-[#0C1E21]'
          }`}
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p
                data-gsap="hero"
                className={`text-sm font-medium ${
                  demo.darkHero ? 'text-[#7CE0D8]' : 'text-[#1E8A8A]'
                }`}
              >
                {demo.title}
              </p>
              <h1
                data-gsap="hero"
                className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.2vw,3.85rem)] font-bold leading-[1.08] tracking-tight"
              >
                {demo.headline}
              </h1>
              <p
                data-gsap="hero"
                className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${
                  demo.darkHero ? 'text-[#D8E5E5]' : 'text-[#4A5E61]'
                }`}
              >
                We partner with corporate leaders to transform operations, accelerate
                sustainable growth, and build lasting competitive advantage across global
                markets.
              </p>

              <div data-gsap="hero" className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#1E8A8A] py-1.5 pr-1.5 pl-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0C1E21] whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0C1E21] text-white transition-transform duration-200 group-hover:rotate-45 group-hover:bg-[#1E8A8A]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  to="/services"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                    demo.darkHero
                      ? 'text-white decoration-white/30 hover:text-[#7CE0D8]'
                      : 'text-[#0C1E21] decoration-[#CBD7D7] hover:text-[#1E8A8A]'
                  }`}
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div data-gsap="hero-media" className="lg:col-span-6">
              <div className="relative h-full min-h-[290px] overflow-hidden rounded-2xl border border-white/10 bg-[#12292D] sm:min-h-[380px]">
                <ResilientImage
                  src={demo.image}
                  alt={demo.title}
                  fallbackTitle={demo.label}
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1E21]/75 via-[#0C1E21]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white/95">
                  <span>London · New York · Singapore</span>
                  <span className="tabular-nums">{demo.label}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-2 divide-y rounded-2xl border sm:grid-cols-4 sm:divide-x sm:divide-y-0 ${
              demo.darkHero
                ? 'divide-white/10 border-white/10 bg-[#12292D]'
                : 'divide-[#D8E5E5] border-[#D8E5E5] bg-[#F4F7F7]'
            }`}
          >
            {HERO_COUNTERS.map((counter) => (
              <div key={counter.label} className="px-5 py-6 sm:px-7">
                <p
                  data-gsap-count={counter.count}
                  data-gsap-suffix={counter.suffix}
                  className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight tabular-nums sm:text-3xl"
                >
                  {counter.count}
                  {counter.suffix}
                </p>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    demo.darkHero ? 'text-[#B7CACA]' : 'text-[#4A5E61]'
                  }`}
                >
                  {counter.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose the Best */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div
          data-gsap="reveal"
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E8A8A]">Choose the Best</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21] sm:text-4xl">
              Empowering Business with Expertise.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5E61]">
            We combine sector depth, disciplined execution, and senior accountability to
            turn strategic priorities into audited balance-sheet outcomes.
          </p>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {WHY_CHOOSE_FEATURES.map((feature, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <div
                key={feature.index}
                data-gsap="stagger-item"
                className="group flex flex-col justify-between rounded-2xl border border-[#CBD7D7] bg-white p-7 transition-colors duration-150 hover:border-[#1E8A8A]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8E5E5]/70 text-[#1E8A8A] transition-colors group-hover:bg-[#1E8A8A] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#4A5E61] tabular-nums">
                      {feature.index}.
                    </span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E61]">
                    {feature.description}
                  </p>
                </div>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1E21] hover:text-[#1E8A8A]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partner Logo Marquee */}
      <section className="overflow-hidden border-y border-[#D8E5E5] bg-white py-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium text-[#4A5E61]">
            Join Over 100+ Companies Trusted by Bexon
          </p>
        </div>
        <div className="mt-5 overflow-hidden">
          <div data-gsap="marquee-track" className="flex w-max items-center gap-14 px-7">
            {[...CLIENT_PARTNERS, ...CLIENT_PARTNERS].map((partner, idx) => (
              <span
                key={`${partner}-${idx}`}
                className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#0C1E21]/70 whitespace-nowrap"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Company */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-gsap="reveal" className="relative lg:col-span-6">
            <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-[#CBD7D7] bg-[#0C1E21]">
              <ResilientImage
                src={IMAGES.about}
                alt="Bexon senior strategists reviewing operational blueprints"
                fallbackTitle="About Bexon"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div data-gsap="reveal" className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1E8A8A]">About Our Company</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21] sm:text-4xl">
              Driving Innovation To Transform Your Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5E61]">
              Committed to delivering tailored solutions that empower organizations to
              adapt, streamline cost structures, and lead in dynamic markets.
            </p>

            <div
              role="tablist"
              aria-label="Company mission and vision"
              className="mt-6 inline-flex w-fit rounded-lg bg-[#D8E5E5]/70 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={missionTab === 'mission'}
                onClick={() => setMissionTab('mission')}
                className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  missionTab === 'mission'
                    ? 'bg-white text-[#0C1E21] shadow-xs'
                    : 'text-[#4A5E61] hover:text-[#0C1E21]'
                }`}
              >
                Our Mission
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={missionTab === 'vision'}
                onClick={() => setMissionTab('vision')}
                className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  missionTab === 'vision'
                    ? 'bg-white text-[#0C1E21] shadow-xs'
                    : 'text-[#4A5E61] hover:text-[#0C1E21]'
                }`}
              >
                Our Vision
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-[#CBD7D7] bg-white p-6">
              {missionTab === 'mission' ? (
                <p className="text-sm leading-relaxed text-[#0C1E21]">
                  Our mission is to bridge boardroom ambition with day-to-day operational
                  precision—equipping leaders with clear financial models, resilient
                  technology, and trained teams that sustain margin growth.
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-[#0C1E21]">
                  Our vision is to set the benchmark for accountable corporate advisory
                  where every transformation delivers measurable EBITDA improvement and
                  verifiable environmental sustainability.
                </p>
              )}
              <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#E6EEEE] pt-4 sm:grid-cols-2">
                {[
                  'Transaction-level margin diagnostics',
                  'Embedded senior partner execution',
                  'Zero-downtime systems modernization',
                  'Audit-ready ESG & CSRD reporting',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-medium text-[#0C1E21]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#1E8A8A]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="mx-auto max-w-[1340px] px-3 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0C1E21] px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-20">
          <div
            data-gsap="reveal"
            className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7CE0D8]">Our Services</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Solutions That Drive Sustainable Business Growth
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/20 py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-colors hover:border-[#1E8A8A] hover:bg-[#1E8A8A] whitespace-nowrap shrink-0"
            >
              <span>More Services</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div
            data-gsap="stagger-group"
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {SERVICES.map((service, idx) => {
              const isMarquee = idx === 0 || idx === 5;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  data-gsap="stagger-item"
                  className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12292D] p-7 transition-colors duration-150 hover:border-[#1E8A8A] hover:bg-[#163237] ${
                    isMarquee ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#7CE0D8] tabular-nums">
                        {service.index}.
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors group-hover:border-[#1E8A8A] group-hover:bg-[#1E8A8A]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#D8E5E5]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7 flex items-baseline justify-between gap-3 border-t border-white/10 pt-5">
                    <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-white tabular-nums">
                      {service.outcomeMetric}
                    </span>
                    <span className="text-xs text-[#B7CACA] text-right">
                      {service.outcomeLabel}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div
          data-gsap="reveal"
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1E8A8A]">Our Portfolio</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21] sm:text-4xl">
              Breaking Boundaries, Building Dreams.
            </h2>
          </div>
          <div
            role="tablist"
            aria-label="Filter portfolio projects"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#D8E5E5]/70 p-1"
          >
            {INDUSTRIES.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0C1E21] shadow-xs'
                      : 'text-[#4A5E61] hover:text-[#0C1E21]'
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBD7D7] bg-white transition-colors duration-150 hover:border-[#1E8A8A]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C1E21]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.client}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4A5E61]">
                    <span className="font-medium text-[#1E8A8A]">{project.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5E61]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#E6EEEE] pt-4">
                  <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0C1E21] tabular-nums">
                    {project.headlineMetric}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#4A5E61]" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials + FAQ */}
      <section className="border-y border-[#D8E5E5] bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div data-gsap="reveal" className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1E8A8A]">Client Feedback</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21]">
                Trusted Partner Across Global Industries
              </h2>
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD7D7] text-[#0C1E21] hover:border-[#1E8A8A] hover:bg-[#1E8A8A] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD7D7] text-[#0C1E21] hover:border-[#1E8A8A] hover:bg-[#1E8A8A] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div data-gsap="reveal" className="lg:col-span-7">
              <blockquote className="rounded-3xl border border-[#CBD7D7] bg-[#F4F7F7] p-8">
                <p className="text-sm font-semibold text-[#1E8A8A]">
                  {currentTestimonial.outcome}
                </p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-medium text-[#0C1E21]">
                  “{currentTestimonial.quote}”
                </p>
                <footer className="mt-6 border-t border-[#D8E5E5] pt-4 text-sm font-semibold text-[#0C1E21]">
                  {currentTestimonial.author} ·{' '}
                  <span className="font-normal text-[#4A5E61]">
                    {currentTestimonial.role}, {currentTestimonial.company}
                  </span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Insights */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1E8A8A]">Common Questions</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0C1E21]">
              Need Help? Start Here.
            </h2>
          </div>
          <div className="divide-y divide-[#CBD7D7] rounded-2xl border border-[#CBD7D7] bg-white lg:col-span-7">
            {HOME_FAQS.map((faq, idx) => {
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
                      className={`h-4 w-4 shrink-0 text-[#1E8A8A] transition-transform ${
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

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/insights/${post.slug}`}
              className="group rounded-2xl border border-[#CBD7D7] bg-white p-6 transition-colors hover:border-[#1E8A8A]"
            >
              <div className="flex items-center gap-2 text-xs text-[#4A5E61]">
                <span className="font-medium text-[#1E8A8A]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-[#4A5E61]">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
