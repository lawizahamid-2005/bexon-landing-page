import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

const FILTERS = [
  'All',
  'Financial Services',
  'Sustainability',
  'Enterprise Tech',
  'Supply Chain',
] as const;

export function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  useGsapPageAnimations(pageRef);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.industry === activeFilter);

  return (
    <div ref={pageRef}>
      <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A]">
              Case Studies
            </p>
            <h1
              data-gsap="hero"
              className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C1E21]"
            >
              Documented transformations with audited results
            </h1>
          </div>

          <div
            data-gsap="hero"
            role="tablist"
            aria-label="Filter case studies by sector"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E6EEEE] p-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0C1E21] shadow-xs'
                      : 'text-[#4A5E61] hover:text-[#0C1E21]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5E61]">
                    <span className="font-medium text-[#1E8A8A]">
                      {project.industry}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.duration}</span>
                  </div>

                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E61]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-[#E6EEEE] pt-5">
                  <div>
                    <span className="block font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21] tabular-nums">
                      {project.headlineMetric}
                    </span>
                    <span className="block text-xs text-[#4A5E61]">
                      {project.metricContext}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#4A5E61] transition-colors group-hover:text-[#1E8A8A]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ConsultationBanner />
    </div>
  );
}
