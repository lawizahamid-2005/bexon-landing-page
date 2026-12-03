import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { HOMEPAGE_DEMOS } from '../data/showcaseData';
import { CorporateHomePage } from './CorporateHomePage';

export function DemoViewerPage() {
  const { demoId } = useParams<{ demoId: string }>();
  const activeDemos = HOMEPAGE_DEMOS.filter((d) => !d.comingSoon);
  const currentDemo =
    activeDemos.find((d) => d.id === demoId) ?? activeDemos[0];

  return (
    <div>
      {/* Compact Demo Switcher Toolbar */}
      <div className="border-b border-[#CBD7D7] bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C1E21] hover:text-[#1E8A8A] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Bexon Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            {activeDemos.map((demo) => {
              const selected = demo.id === currentDemo.id;
              return (
                <Link
                  key={demo.id}
                  to={`/demo/${demo.id}`}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#1E8A8A] text-white'
                      : 'bg-[#ECF0F0] text-[#4A5E61] hover:text-[#0C1E21]'
                  }`}
                >
                  {demo.id === 'rtl' ? 'RTL' : demo.id}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <CorporateHomePage demo={currentDemo} />
    </div>
  );
}
