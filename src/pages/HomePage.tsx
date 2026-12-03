import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Globe,
  Headphones,
  Layout,
  LifeBuoy,
  Monitor,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  Sliders,
  Star,
  Type,
  Zap,
} from 'lucide-react';
import {
  HERO_FEATURE_HIGHLIGHTS,
  HOMEPAGE_DEMOS,
  INNER_PAGE_PREVIEWS,
  KEY_FEATURES,
  MARQUEE_PHRASES,
  SHOWCASE_TESTIMONIALS,
} from '../data/showcaseData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { DemoThumbnail, InnerPageThumbnail } from '../components/DemoThumbnail';

const HERO_ICONS = {
  fast: Monitor,
  clean: PenTool,
  support: Headphones,
  rtl: Layout,
};

const KEY_FEATURE_ICONS = {
  support: LifeBuoy,
  updates: RefreshCw,
  colors: Palette,
  customize: Sliders,
  seo: Search,
  fonts: Type,
  browsers: Globe,
  performance: Zap,
};

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useGsapPageAnimations(pageRef);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <div ref={pageRef} className="bg-[#ECF0F0]">
      {/* 1. Dark Hero Banner */}
      <section className="relative overflow-hidden bg-[#040F11] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 35%, rgba(30, 138, 138, 0.2) 0%, rgba(4, 15, 17, 0) 75%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24 sm:pb-16 lg:px-8">
          <div
            data-gsap="hero"
            className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#D8E5E5] uppercase"
          >
            <span>Recognized for Excellence</span>
          </div>

          <h1
            data-gsap="hero"
            className="mx-auto mt-6 max-w-3xl font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-white"
          >
            Prestige Corporate
            <br />
            Business
            <br />
            HTML Template
          </h1>

          <div data-gsap="hero" className="mt-8 flex justify-center">
            <a
              href="#demos"
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#1E8A8A] py-2 pr-3 pl-6 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#166F6F] whitespace-nowrap"
            >
              <span>Explore Demos</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0C1E21] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>

          {/* 4-Column Feature Row inside Hero */}
          <div
            data-gsap="stagger-group"
            className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4 sm:divide-x sm:divide-white/10"
          >
            {HERO_FEATURE_HIGHLIGHTS.map((item) => {
              const Icon = HERO_ICONS[item.id as keyof typeof HERO_ICONS] ?? Code2;
              return (
                <div
                  key={item.id}
                  data-gsap="stagger-item"
                  className="flex items-center justify-center gap-3 px-3 text-left"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#7CE0D8]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{item.title}</p>
                    <p className="text-[11px] text-[#9BB2B5]">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full-Width Teal Marquee Ticker */}
        <div className="relative z-10 overflow-hidden bg-[#1E8A8A] py-3.5 text-white">
          <div
            data-gsap="marquee-track"
            className="flex w-max items-center gap-10 px-5"
          >
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
              (phrase, idx) => (
                <div
                  key={`${phrase}-${idx}`}
                  className="flex items-center gap-10 whitespace-nowrap"
                >
                  <span className="font-[family-name:var(--font-display)] text-[11px] font-bold tracking-wider uppercase">
                    {phrase}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-white/80"
                    aria-hidden="true"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 2. Explore 11+ Ready-to-Use Websites Grid */}
      <section
        id="demos"
        className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div data-gsap="reveal" className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD7D7] bg-white px-3 py-1 text-[10px] font-semibold tracking-wider text-[#0C1E21] uppercase">
            <Award className="h-3 w-3 text-[#1E8A8A]" aria-hidden="true" />
            <span>Pre-Built Homepages</span>
          </div>

          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#0C1E21] sm:text-[2.65rem]">
            Explore{' '}
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1E8A8A] text-2xl font-bold text-[#0C1E21] tabular-nums">
              11+
            </span>{' '}
            ready-to-use websites for Corporate Business
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#4A5E61]">
            Experience a clean, modern design built for business success. Intuitive
            navigation ensures every decision is effortless.
          </p>
        </div>

        {/* 3x5 Homepage Showcase Grid */}
        <div
          data-gsap="stagger-group"
          className="mx-auto mt-12 grid max-w-[1080px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {HOMEPAGE_DEMOS.map((demo) => {
            if (demo.comingSoon) {
              return (
                <div
                  key={demo.id}
                  data-gsap="stagger-item"
                  className="flex flex-col rounded-2xl border border-[#DCE5E5] bg-white p-3.5"
                >
                  <DemoThumbnail demo={demo} />
                  <p className="pt-3.5 pb-1 text-center text-xs font-semibold text-[#4A5E61]">
                    {demo.label}
                  </p>
                </div>
              );
            }

            return (
              <Link
                key={demo.id}
                to={`/demo/${demo.id}`}
                data-gsap="stagger-item"
                className="group flex flex-col rounded-2xl border border-[#DCE5E5] bg-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#1E8A8A] hover:shadow-md"
              >
                <DemoThumbnail demo={demo} />
                <p className="pt-3.5 pb-1 text-center text-xs font-semibold text-[#0C1E21] transition-colors group-hover:text-[#1E8A8A]">
                  {demo.label}
                </p>
              </Link>
            );
          })}
        </div>

        <div data-gsap="reveal" className="mt-12 flex justify-center">
          <Link
            to="/demo/01"
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#1E8A8A] py-2 pr-3 pl-6 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0C1E21] whitespace-nowrap"
          >
            <span>Get Bexon Now</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0C1E21] text-white transition-transform duration-200 group-hover:rotate-12 group-hover:bg-[#1E8A8A]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* 3. Build Faster With 27+ Pre-Made Inner Page Layouts */}
      <section
        id="inner-pages"
        className="overflow-hidden border-t border-[#D8E5E5] bg-[#ECF0F0] py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD7D7] bg-white px-3 py-1 text-[10px] font-semibold tracking-wider text-[#0C1E21] uppercase">
              <span>Pre-Built Inner Pages</span>
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#0C1E21] sm:text-[2.65rem]">
              Build faster with{' '}
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1E8A8A] text-2xl font-bold text-[#0C1E21] tabular-nums">
                27+
              </span>{' '}
              Pre-Made inner page layouts
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#4A5E61]">
              Build faster using 25+ pre-made inner page layouts, saving time and effort
              while ensuring a consistent, professional website design.
            </p>
          </div>
        </div>

        {/* Horizontal GSAP Inner Pages Strip */}
        <div className="mt-12 overflow-hidden">
          <div
            data-gsap="marquee-track"
            className="flex w-max items-stretch gap-5 px-4"
          >
            {[...INNER_PAGE_PREVIEWS, ...INNER_PAGE_PREVIEWS].map((item, idx) => (
              <Link
                key={`${item.label}-${idx}`}
                to={item.to}
                className="group w-[260px] shrink-0 rounded-2xl border border-[#DCE5E5] bg-white p-3 transition-colors duration-150 hover:border-[#1E8A8A] sm:w-[290px]"
              >
                <InnerPageThumbnail item={item} />
                <p className="pt-3 pb-1 text-center text-xs font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                  {item.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Key Features Section ("Packed with powerful features...") */}
      <section id="features" className="bg-[#040F11] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div
          data-gsap="reveal"
          className="mx-auto max-w-[1060px] rounded-2xl border border-white/10 bg-[#071518] p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#D8E5E5] uppercase">
                <span>Key Features</span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                Packed with powerful features for seamless website building
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#9BB2B5] lg:col-span-5">
              Build stunning, responsive websites effortlessly with powerful features
              designed for speed, flexibility, and user experience.
            </p>
          </div>

          <div
            data-gsap="stagger-group"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {KEY_FEATURES.map((feat) => {
              const Icon =
                KEY_FEATURE_ICONS[feat.id as keyof typeof KEY_FEATURE_ICONS] ?? Zap;
              return (
                <div
                  key={feat.id}
                  data-gsap="stagger-item"
                  className="rounded-xl border border-white/10 bg-[#0B1C20] p-6 transition-colors duration-150 hover:border-[#1E8A8A]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#7CE0D8]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9BB2B5]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials Grid (3x2) */}
      <section
        id="testimonials"
        className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div data-gsap="reveal" className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#CBD7D7] bg-white px-3 py-1 text-[10px] font-semibold tracking-wider text-[#0C1E21] uppercase">
            <span>Client Feedback</span>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#0C1E21] sm:text-4xl">
            Client testimonials that speak for themselves
          </h2>
        </div>

        <div
          data-gsap="stagger-group"
          className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SHOWCASE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              data-gsap="stagger-item"
              className="flex flex-col justify-between rounded-2xl border border-[#DCE5E5] bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#1E8A8A]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#4A5E61]">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-6 flex items-center gap-3 pt-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#68B82E] text-[11px] font-bold text-white">
                  {item.initials}
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0C1E21]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#4A5E61]">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
