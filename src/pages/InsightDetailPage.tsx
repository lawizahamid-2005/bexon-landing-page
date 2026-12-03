import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { INSIGHTS } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pageRef = useRef<HTMLDivElement>(null);
  const article = INSIGHTS.find((i) => i.slug === slug) ?? INSIGHTS[0];
  const related = INSIGHTS.filter((i) => i.slug !== article.slug).slice(0, 2);

  useGsapPageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      <article className="mx-auto max-w-[900px] px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5E61] transition-colors hover:text-[#0C1E21]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Executive Insights</span>
        </Link>

        <header className="mt-8">
          <div data-gsap="hero" className="flex flex-wrap items-center gap-2 text-sm text-[#4A5E61]">
            <span className="font-medium text-[#1E8A8A]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1
            data-gsap="hero"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-tight text-[#0C1E21]"
          >
            {article.title}
          </h1>
          <p data-gsap="hero" className="mt-4 text-sm text-[#4A5E61]">
            By <span className="font-semibold text-[#0C1E21]">{article.author}</span> ·{' '}
            {article.authorRole}
          </p>
        </header>

        <div
          data-gsap="hero-media"
          className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#CBD7D7] bg-[#0C1E21]"
        >
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            fallbackTitle={article.category}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-[1.75] text-[#0C1E21] sm:text-[17px]">
          <p className="font-medium text-[#4A5E61]">{article.excerpt}</p>
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 border-t border-[#D8E5E5] pt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0C1E21]">
            Further Reading
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((post) => (
              <Link
                key={post.slug}
                to={`/insights/${post.slug}`}
                className="group rounded-2xl border border-[#CBD7D7] bg-white p-6 transition-colors hover:border-[#1E8A8A]"
              >
                <div className="flex items-center gap-2 text-xs text-[#4A5E61]">
                  <span className="font-medium text-[#1E8A8A]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#0C1E21] group-hover:text-[#1E8A8A]">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <ConsultationBanner />
    </div>
  );
}
