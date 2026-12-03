import { DemoCardItem, InnerPagePreviewItem } from '../data/showcaseData';
import { ResilientImage } from './ResilientImage';

export function DemoThumbnail({ demo }: { demo: DemoCardItem }) {
  if (demo.comingSoon) {
    return (
      <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#061A1D] via-[#0B2D32] to-[#0E3F44]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 32px)',
          }}
        />
        <div className="relative z-10 text-center">
          <div className="inline-block -rotate-3 rounded bg-[#1E8A8A] px-3 py-1 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight text-white shadow-sm">
            COMING
          </div>
          <div className="mt-1 inline-block rotate-2 rounded bg-white px-3 py-1 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight text-[#0C1E21] shadow-sm">
            SOON
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={demo.isRtl ? 'rtl' : 'ltr'}
      className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border border-[#D8E5E5] bg-[#ECF0F0] p-2 text-left"
    >
      {demo.isNew && (
        <span className="absolute top-2 left-2 z-20 rounded-[3px] bg-[#E11D48] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white">
          NEW
        </span>
      )}

      {/* Miniature Bexon Page Frame */}
      <div className="grid h-full w-full grid-cols-12 gap-1.5">
        {/* Left Main Page Preview */}
        <div className="col-span-8 flex flex-col overflow-hidden rounded bg-white shadow-xs">
          {/* Mini Header */}
          <div
            className={`flex h-4 items-center justify-between px-2 ${
              demo.darkHero ? 'bg-[#0C1E21] text-white' : 'bg-white text-[#0C1E21] border-b border-[#E6EEEE]'
            }`}
          >
            <span className="text-[6px] font-bold">Bexon</span>
            <div className="flex gap-1">
              <span className="h-1 w-2.5 rounded-xs bg-current opacity-40" />
              <span className="h-1 w-2.5 rounded-xs bg-current opacity-40" />
              <span className="h-1 w-2.5 rounded-xs bg-current opacity-40" />
            </div>
          </div>

          {/* Mini Hero */}
          <div
            className={`relative grid flex-1 grid-cols-12 items-center gap-1 p-2 ${
              demo.darkHero ? 'bg-[#0C1E21] text-white' : 'bg-[#F4F7F7] text-[#0C1E21]'
            }`}
          >
            <div className="col-span-7 space-y-1">
              <div className="h-1 w-8 rounded-xs bg-[#1E8A8A]" />
              <p className="font-[family-name:var(--font-display)] text-[8px] leading-[1.15] font-bold line-clamp-2">
                {demo.headline}
              </p>
              <div className="inline-block rounded-full bg-[#1E8A8A] px-2 py-0.5 text-[5px] font-semibold text-white">
                Get Started
              </div>
            </div>
            <div className="col-span-5 h-full overflow-hidden rounded">
              <ResilientImage
                src={demo.image}
                alt={demo.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Mini Bottom Feature Strip */}
          <div className="grid grid-cols-3 gap-1 bg-white p-1.5">
            <div className="rounded bg-[#ECF0F0] p-1">
              <div className="h-1 w-4 rounded-xs bg-[#1E8A8A]" />
              <div className="mt-1 h-1 w-full rounded-xs bg-[#0C1E21]/20" />
            </div>
            <div className="rounded bg-[#0C1E21] p-1">
              <div className="h-1 w-4 rounded-xs bg-[#7CE0D8]" />
              <div className="mt-1 h-1 w-full rounded-xs bg-white/30" />
            </div>
            <div className="rounded bg-[#ECF0F0] p-1">
              <div className="h-1 w-4 rounded-xs bg-[#1E8A8A]" />
              <div className="mt-1 h-1 w-full rounded-xs bg-[#0C1E21]/20" />
            </div>
          </div>
        </div>

        {/* Right Secondary Section Strip (matching Bexon collage thumbnails) */}
        <div className="col-span-4 flex flex-col gap-1.5">
          <div className="flex-1 overflow-hidden rounded bg-[#0C1E21] p-1.5 text-white">
            <div className="h-1 w-5 rounded-xs bg-[#7CE0D8]" />
            <div className="mt-1 h-1.5 w-full rounded-xs bg-white/25" />
            <div className="mt-2 grid grid-cols-2 gap-1">
              <div className="h-5 rounded bg-[#12292D]" />
              <div className="h-5 rounded bg-[#1E8A8A]/40" />
            </div>
          </div>
          <div className="flex-1 overflow-hidden rounded bg-white p-1.5 shadow-xs">
            <div className="h-full w-full overflow-hidden rounded">
              <ResilientImage
                src={demo.image}
                alt={demo.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InnerPageThumbnail({ item }: { item: InnerPagePreviewItem }) {
  return (
    <div className="aspect-[16/11] w-full overflow-hidden rounded-lg border border-[#D8E5E5] bg-white p-2.5 text-left">
      <div className="flex h-full flex-col overflow-hidden rounded border border-[#E6EEEE] bg-[#F4F7F7]">
        {/* Mini Page Top */}
        <div
          className={`flex items-center justify-between px-2.5 py-2 ${
            item.darkHeader ? 'bg-[#0C1E21] text-white' : 'bg-white text-[#0C1E21]'
          }`}
        >
          <div>
            <span className="block text-[6px] font-semibold text-[#1E8A8A]">
              {item.category}
            </span>
            <span className="block font-[family-name:var(--font-display)] text-[8px] font-bold leading-tight">
              {item.label}
            </span>
          </div>
          <span className="rounded-full bg-[#1E8A8A] px-1.5 py-0.5 text-[5px] font-semibold text-white">
            View
          </span>
        </div>

        {/* Mini Page Body */}
        <div className="grid flex-1 grid-cols-12 gap-2 p-2">
          <div className="col-span-6 overflow-hidden rounded">
            <ResilientImage
              src={item.image}
              alt={item.label}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="col-span-6 flex flex-col justify-between rounded bg-white p-2">
            <div className="space-y-1">
              <p className="font-[family-name:var(--font-display)] text-[7px] font-semibold text-[#0C1E21] line-clamp-2">
                {item.headline}
              </p>
              <div className="h-1 w-full rounded-xs bg-[#D8E5E5]" />
              <div className="h-1 w-4/5 rounded-xs bg-[#D8E5E5]" />
            </div>
            <div className="grid grid-cols-2 gap-1 pt-1">
              <div className="h-3 rounded-xs bg-[#ECF0F0]" />
              <div className="h-3 rounded-xs bg-[#0C1E21]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
