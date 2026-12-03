import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../data/bexonData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#040F11] text-white">
      {/* Subtle vertical architectural columns matching Bexon showcase footer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(30,138,138,0.16) 0px, rgba(30,138,138,0.16) 1px, transparent 1px, transparent 64px)',
        }}
        aria-hidden="true"
      />

      {/* Flanked Left & Right Angled Showcase Previews (Desktop) */}
      <div
        className="pointer-events-none absolute top-8 -left-16 hidden h-64 w-80 -rotate-6 overflow-hidden rounded-2xl border border-white/10 opacity-30 lg:block"
        aria-hidden="true"
      >
        <ResilientImage
          src={IMAGES.about}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute top-8 -right-16 hidden h-64 w-80 rotate-6 overflow-hidden rounded-2xl border border-white/10 opacity-30 lg:block"
        aria-hidden="true"
      >
        <ResilientImage
          src={IMAGES.hero}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Main Lifetime License Showcase Band */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">
        <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#D8E5E5] uppercase">
          <span>Your Next Corporate Business Theme</span>
        </div>

        <h2 className="mx-auto mt-5 max-w-2xl font-[family-name:var(--font-display)] text-2xl font-bold leading-snug tracking-tight text-white sm:text-4xl">
          Life-time license, free updates and{' '}
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1E8A8A] text-[#7CE0D8] tabular-nums">
            6
          </span>{' '}
          months of free support.
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-[#9BB2B5]">
          <Link to="/demo/01" className="hover:text-white transition-colors">
            Homepage 01
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/about" className="hover:text-white transition-colors">
            About Us
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/services" className="hover:text-white transition-colors">
            Services
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/projects" className="hover:text-white transition-colors">
            Portfolio
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-[1280px] items-center justify-center px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-[#B7CACA]">
            © All rights reserved by{' '}
            <span className="font-semibold text-white">Theme Junction</span>
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD7D7] bg-white text-[#0C1E21] shadow-md transition-colors hover:bg-[#1E8A8A] hover:text-white hover:border-[#1E8A8A] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
