import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROJECTS } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pageRef = useRef<HTMLDivElement>(null);
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];

  useGsapPageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      <article className="mx-auto max-w-[1240px] px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5E61] transition-colors hover:text-[#0C1E21]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Case Studies</span>
        </Link>

        <header className="mt-8 max-w-4xl">
          <div data-gsap="hero" className="flex flex-wrap items-center gap-2 text-sm text-[#4A5E61]">
            <span className="font-medium text-[#1E8A8A]">{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
          </div>

          <h1
            data-gsap="hero"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#0C1E21]"
          >
            {project.title}
          </h1>

          <p data-gsap="hero" className="mt-5 text-lg leading-relaxed text-[#4A5E61]">
            {project.summary}
          </p>
        </header>

        <div
          data-gsap="hero-media"
          className="mt-10 aspect-[16/8] w-full overflow-hidden rounded-2xl border border-[#CBD7D7] bg-[#0C1E21]"
        >
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.client}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Before / After Metrics Table */}
        <div
          data-gsap="reveal"
          className="mt-12 overflow-hidden rounded-2xl border border-[#CBD7D7] bg-white"
        >
          <div className="border-b border-[#E6EEEE] px-6 py-4">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0C1E21]">
              Audited Performance Delta
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6EEEE] bg-[#F4F7F7] text-xs font-medium text-[#4A5E61]">
                  <th className="px-6 py-3.5">Operational Metric</th>
                  <th className="px-6 py-3.5">Baseline (Pre-Engagement)</th>
                  <th className="px-6 py-3.5">Post-Transformation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEEE]">
                {project.metrics.map((row) => (
                  <tr key={row.label}>
                    <td className="px-6 py-4 font-medium text-[#0C1E21]">{row.label}</td>
                    <td className="px-6 py-4 text-[#4A5E61] tabular-nums">{row.before}</td>
                    <td className="px-6 py-4 font-semibold text-[#1E8A8A] tabular-nums">
                      {row.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Challenge / Solution / Outcomes */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div data-gsap="reveal" className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21]">
                01. The Operational Challenge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5E61]">
                {project.challenge}
              </p>
            </div>
            <div className="border-t border-[#D8E5E5] pt-8">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0C1E21]">
                02. Bexon Execution Approach
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5E61]">
                {project.solution}
              </p>
            </div>
          </div>

          <div
            data-gsap="reveal"
            className="rounded-2xl border border-[#CBD7D7] bg-[#0C1E21] p-7 text-white lg:col-span-5"
          >
            <p className="text-xs font-medium text-[#7CE0D8]">Headline Result</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums">
              {project.headlineMetric}
            </p>
            <p className="mt-1 text-sm text-[#D8E5E5]">{project.metricContext}</p>

            <h3 className="mt-8 border-t border-white/10 pt-6 text-sm font-semibold text-white">
              Verified Outcomes
            </h3>
            <ul className="mt-4 space-y-3">
              {project.impact.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#D8E5E5]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7CE0D8]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#D8E5E5] pt-10 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-medium text-[#4A5E61]">Next Case Study</span>
            <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[#0C1E21]">
              {nextProject.title}
            </p>
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0C1E21] px-5 py-2.5 text-sm font-medium text-[#0C1E21] transition-colors hover:bg-[#0C1E21] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>Read Case Study</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      <ConsultationBanner />
    </div>
  );
}
