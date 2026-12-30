import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Grid2x2,
  List,
  MapPin,
  Users,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { EventCategory } from '../types';
import { formatChurchDate, formatShortDate } from '../utils/youtube';
import { SmartImage } from '../components/SmartImage';

const CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Sunday Service',
  'Worship Night',
  'Youth Hangout',
  'Outreach',
  'Conference',
];

export const EventsPage: React.FC = () => {
  const { events, rsvps, openEvent } = useChurch();
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    const list =
      selectedCategory === 'All'
        ? events
        : events.filter((e) => e.category === selectedCategory);
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [events, selectedCategory]);

  const isRegistered = (eventId: string) => rsvps.some((r) => r.eventId === eventId);

  return (
    <div className="pt-20">
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow !text-amber-400">Events & Calendar</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Life Together Across Nairobi
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            From Sunday worship experiences to acoustic nights, Kawangware outreach, and youth
            hangouts—click any gathering to view details and RSVP instantly.
          </p>
        </div>
      </section>

      {/* Filter & View Bar */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCategory === cat
                    ? 'bg-[#D97706] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {filtered.length} event{filtered.length === 1 ? '' : 's'}
            </span>
            <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0F172A] shadow-sm dark:bg-slate-900 dark:text-amber-400'
                    : 'text-slate-500'
                }`}
              >
                <Grid2x2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-[#0F172A] shadow-sm dark:bg-slate-900 dark:text-amber-400'
                    : 'text-slate-500'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {viewMode === 'grid' ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ev) => {
              const badge = formatShortDate(ev.date);
              const saved = isRegistered(ev.id);
              return (
                <article
                  key={ev.id}
                  className="surface-card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="relative h-52 overflow-hidden">
                    <SmartImage
                      src={ev.image}
                      alt={ev.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 rounded-2xl bg-white/95 px-3 py-2 text-center shadow-md dark:bg-slate-900/95">
                      <span className="block text-[10px] font-bold tracking-widest text-[#D97706]">
                        {badge.month}
                      </span>
                      <span className="block text-xl font-extrabold leading-none text-[#0F172A] dark:text-white">
                        {badge.day}
                      </span>
                    </div>
                    <span className="absolute right-4 top-4 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-white">
                      {ev.category}
                    </span>
                    {saved && (
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white shadow">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        RSVP Saved
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
                        {ev.title}
                      </h2>
                    </div>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                        {formatChurchDate(ev.date)} · {ev.time}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                        {ev.location} ({ev.neighborhood})
                      </p>
                      <p className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-[#D97706]" />
                        {ev.spotsTaken} attending · {Math.max(0, ev.spotsTotal - ev.spotsTaken)} spots left
                      </p>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                      {ev.description}
                    </p>
                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => openEvent(ev)}
                        className={saved ? 'btn-secondary w-full' : 'btn-primary w-full'}
                      >
                        {saved ? 'View RSVP Details' : 'RSVP Now'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((ev) => {
              const badge = formatShortDate(ev.date);
              const saved = isRegistered(ev.id);
              return (
                <article
                  key={ev.id}
                  className="surface-card flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:p-5 hover:shadow-elevated"
                >
                  <div className="flex items-center gap-4 sm:w-44 sm:shrink-0">
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#FAF8F5] text-center ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                      <span className="text-[10px] font-bold tracking-widest text-[#D97706]">
                        {badge.month}
                      </span>
                      <span className="text-xl font-extrabold leading-none text-[#0F172A] dark:text-white">
                        {badge.day}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C28840] dark:text-amber-400">
                        {ev.category}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{ev.time}</p>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
                        {ev.title}
                      </h2>
                      {saved && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Registered
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                      {ev.location} · {ev.neighborhood}, Nairobi
                    </p>
                    <p className="mt-2 line-clamp-1 text-sm text-slate-600 dark:text-slate-300">
                      {ev.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEvent(ev)}
                    className={saved ? 'btn-secondary shrink-0' : 'btn-primary shrink-0'}
                  >
                    {saved ? 'View Details' : 'Instant RSVP'}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
