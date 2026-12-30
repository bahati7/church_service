import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  X,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { MediaCategory } from '../types';
import { formatChurchDate, getYouTubeEmbedUrl } from '../utils/youtube';
import { SmartImage } from '../components/SmartImage';

const MEDIA_CATS: Array<'All' | MediaCategory> = [
  'All',
  'Worship',
  'Community',
  'Outreach',
  'Youth',
  'Recap Reels',
];

export const MediaPage: React.FC = () => {
  const { media } = useChurch();
  const [category, setCategory] = useState<'All' | MediaCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? media : media.filter((m) => m.category === category)),
    [media, category]
  );

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, filtered.length]);

  return (
    <div className="pt-20">
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow !text-amber-400">Media & Gallery</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Moments of Worship & Community
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Browse Sunday highlights, Nairobi outreach stories, and short worship recap reels. Tap
            any frame to open the full lightbox viewer.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-4 sm:px-6 lg:px-8">
          {MEDIA_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                category === cat
                  ? 'bg-[#D97706] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Responsive masonry-style columns */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-slate-900 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <SmartImage
                src={item.image}
                alt={item.title}
                className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${
                  item.aspect === 'portrait'
                    ? 'aspect-[4/5]'
                    : item.aspect === 'square'
                      ? 'aspect-square'
                      : 'aspect-[4/3]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

              <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                {item.type === 'reel' ? (
                  <>
                    <Film className="h-3.5 w-3.5 text-amber-400" />
                    Recap Reel
                  </>
                ) : (
                  <>
                    <Camera className="h-3.5 w-3.5 text-amber-400" />
                    {item.category}
                  </>
                )}
              </div>

              {item.type === 'reel' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/95 text-white shadow-xl transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h2 className="text-base font-bold text-white">{item.title}</h2>
                <p className="mt-1 line-clamp-2 text-xs text-slate-200">{item.caption}</p>
                <p className="mt-2 text-[11px] text-amber-300/90">
                  {formatChurchDate(item.date)} · {item.photographer}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Viewer */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous item"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                aria-label="Next item"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            {activeItem.type === 'reel' && activeItem.youtubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl">
                <iframe
                  src={getYouTubeEmbedUrl(activeItem.youtubeId)}
                  title={activeItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <SmartImage
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
            )}

            <div className="mt-4 max-w-2xl text-center text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                {activeItem.category} · {lightboxIdx + 1} / {filtered.length}
              </p>
              <h3 className="mt-1 text-lg font-bold">{activeItem.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
