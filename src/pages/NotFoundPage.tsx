import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-[#1E8A8A] tabular-nums">404</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0C1E21] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A5E61]">
        The requested advisory page or briefing could not be located. Return to the main
        site to explore our practices and case studies.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E8A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166F6F]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
