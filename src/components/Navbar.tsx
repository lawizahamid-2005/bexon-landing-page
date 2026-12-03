import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { id: 'demos', label: 'Demos', to: '/#demos' },
  { id: 'inner-pages', label: 'Inner Pages', to: '/#inner-pages' },
  { id: 'features', label: 'Features', to: '/#features' },
  { id: 'testimonials', label: 'Testimonials', to: '/#testimonials' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040F11]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Bexon Isometric Emblem + Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E8A8A]"
        >
          <svg
            className="h-6 w-6 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M12 2L20.5 6.8V17.2L12 22L3.5 17.2V6.8L12 2Z" fill="#1E8A8A" />
            <path d="M12 2L20.5 6.8L12 11.6L3.5 6.8L12 2Z" fill="#52C4BE" />
            <path d="M12 11.6L20.5 6.8V17.2L12 22V11.6Z" fill="#136A6A" />
          </svg>
          <span>Bexon</span>
        </Link>

        {/* Zone 2: Centered 4 clean navigation links matching Bexon reference */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-xs font-medium text-[#D8E5E5]"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionLink(item.id)}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E8A8A]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/demo/01"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1E8A8A] px-4 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#166F6F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E8A8A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#040F11] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionLink(item.id)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#D8E5E5] transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/demo/01"
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1E8A8A] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
