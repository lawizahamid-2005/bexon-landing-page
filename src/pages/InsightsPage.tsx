import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { INSIGHTS } from '../data/bexonData';
import { useGsapPageAnimations } from '../hooks/useGsapReveal';
import { ResilientImage } from '../components/ResilientImage';
import { ConsultationBanner } from '../components/ConsultationBanner';

const CATEGORIES = [
  'All',
  'Strategy',
  'Operations',
  'Sustainability',
  'Leadership',
] as const;

export function InsightsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  useGsapPageAnimations(pageRef);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = INSIGHTS.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div ref={pageRef}>
      <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-3xl">
          <p data-gsap="hero" className="text-sm font-medium text-[#1E8A8A]">
            Bexon Journal
          </p>
          <h1
            data-gsap="hero"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C1E21]"
          >
            Executive briefings on strategy, margin, and execution
          </h1>
        </div>

        {/* Filter & Search Toolbar */}
        <div
          data-gsap="hero"
          className="mt-10 flex flex-col items-stretch justify-between gap-4 border-b border-[#D8E5E5] pb-6 md:flex-row md:items-center"
        >
          <div
            role="tablist"
            aria-label="Filter insights by topic"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E6EEEE] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0C1E21] shadow-xs'
                      : 'text-[#4A5E61] hover:text-[#0C1E21]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A5E61]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search briefings..."
              aria-label="Search briefings"
              className="min-h-[42px] w-full rounded-lg border border-[#CBD7D7] bg-white pr-3.5 pl-10 text-sm text-[#0C1E21] placeholder:text-[#4A5E61] focus:border-[#1E8A8A] focus:outline-none"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#CBD7D7] bg-white p-10 text-center">
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0C1E21]">
              No matching executive briefings found
            </p>
            <p className="mt-2 text-sm text-[#4A5E61]">
              Clear your search filter or switch back to all topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#1E8A8A] px-4 py-2 text-xs font-medium text-white hover:bg-[#166F6F] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/insights/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBD7D7] bg-white transition-colors duration-150 hover:border-[#1E8A8A]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0C1E21]">
                  <ResilientImage
                    src={post.image}
                    alt={post.imageAlt}
                    fallbackTitle={post.category}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5E61]">
                      <span className="font-medium text-[#1E8A8A]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug text-[#0C1E21] group-hover:text-[#1E8A8A]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E61]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6EEEE] pt-4 text-xs text-[#4A5E61]">
                    <span>
                      {post.author} · {post.authorRole}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#0C1E21] transition-colors group-hover:text-[#1E8A8A]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <ConsultationBanner />
    </div>
  );
}
