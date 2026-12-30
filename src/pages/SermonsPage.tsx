import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Download,
  Filter,
  Play,
  Search,
  X,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { downloadMockSermonOutline, formatChurchDate } from '../utils/youtube';
import { SmartImage } from '../components/SmartImage';

export const SermonsPage: React.FC = () => {
  const { sermons, openSermon, pushToast } = useChurch();
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState('All');
  const [speaker, setSpeaker] = useState('All');
  const [topic, setTopic] = useState('All');
  const [dateSort, setDateSort] = useState<'newest' | 'oldest'>('newest');

  const seriesOptions = useMemo(
    () => ['All', ...Array.from(new Set(sermons.map((s) => s.series)))],
    [sermons]
  );
  const speakerOptions = useMemo(
    () => ['All', ...Array.from(new Set(sermons.map((s) => s.speaker)))],
    [sermons]
  );
  const topicOptions = useMemo(
    () => ['All', ...Array.from(new Set(sermons.map((s) => s.topic)))],
    [sermons]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = sermons.filter((s) => {
      if (series !== 'All' && s.series !== series) return false;
      if (speaker !== 'All' && s.speaker !== speaker) return false;
      if (topic !== 'All' && s.topic !== topic) return false;
      if (q) {
        return (
          s.title.toLowerCase().includes(q) ||
          s.speaker.toLowerCase().includes(q) ||
          s.series.toLowerCase().includes(q) ||
          s.scripture.toLowerCase().includes(q) ||
          s.topic.toLowerCase().includes(q)
        );
      }
      return true;
    });
    return [...list].sort((a, b) =>
      dateSort === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }, [sermons, query, series, speaker, topic, dateSort]);

  const hasFilters = series !== 'All' || speaker !== 'All' || topic !== 'All' || query.trim() !== '';
  const clearFilters = () => {
    setQuery('');
    setSeries('All');
    setSpeaker('All');
    setTopic('All');
    setDateSort('newest');
  };

  return (
    <div className="pt-20">
      {/* Header Banner */}
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow !text-amber-400">YouTube Channel Hub</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Sermons & Teaching Library
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Watch past Sunday messages directly via YouTube, listen to audio previews, and download
            study guides for your week in Nairobi.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, speaker, or scripture..."
                className="input-field !pl-10"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={series}
                onChange={(e) => setSeries(e.target.value)}
                aria-label="Filter by series"
                className="input-field"
              >
                {seriesOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Series' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
                aria-label="Filter by speaker"
                className="input-field"
              >
                {speakerOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Speakers' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                aria-label="Filter by topic"
                className="input-field"
              >
                {topicOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Topics' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={dateSort}
                onChange={(e) => setDateSort(e.target.value as 'newest' | 'oldest')}
                aria-label="Sort by date"
                className="input-field"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5" />
              Showing <strong className="text-[#0F172A] dark:text-white">{filtered.length}</strong>{' '}
              message{filtered.length === 1 ? '' : 's'}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#B45309] hover:underline dark:text-amber-400"
              >
                <X className="h-3.5 w-3.5" />
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sermon Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-lg font-bold text-[#0F172A] dark:text-white">
              No sermons match those filters
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try clearing your search or choosing another series.
            </p>
            <button type="button" onClick={clearFilters} className="btn-primary mt-5">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((sermon) => (
              <article
                key={sermon.id}
                className="surface-card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-elevated"
              >
                <button
                  type="button"
                  onClick={() => openSermon(sermon)}
                  className="relative aspect-video w-full overflow-hidden bg-slate-950 text-left"
                >
                  <SmartImage
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/30 transition-colors group-hover:bg-slate-950/15" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                    {sermon.series}
                  </span>
                  {sermon.isUserAdded && (
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      New
                    </span>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-medium text-white">
                    <Clock className="h-3 w-3" />
                    {sermon.duration}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C28840] dark:text-amber-400">
                    <span>{sermon.topic}</span>
                    <span className="text-slate-400">{sermon.scripture}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-[#0F172A] dark:text-white">
                    {sermon.title}
                  </h2>
                  <p className="mt-1.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {sermon.speaker}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatChurchDate(sermon.date)}
                    </span>
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {sermon.summary}
                  </p>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => openSermon(sermon)}
                      className="btn-primary flex-1 !py-2.5 !text-xs"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Watch & Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        downloadMockSermonOutline(sermon);
                        pushToast('Study Outline Downloaded', `${sermon.title}`);
                      }}
                      title="Download mock outline"
                      aria-label={`Download study notes for ${sermon.title}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-[#D97706] hover:text-[#B45309] dark:border-slate-700 dark:text-slate-300 dark:hover:border-amber-500 dark:hover:text-amber-400"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
