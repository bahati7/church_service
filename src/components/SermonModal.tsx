import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  Video,
  X,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import {
  downloadMockSermonOutline,
  formatChurchDate,
  getYouTubeEmbedUrl,
} from '../utils/youtube';

export const SermonModal: React.FC = () => {
  const { activeSermon, closeSermon, pushToast } = useChurch();
  const [tab, setTab] = useState<'video' | 'audio' | 'notes'>('video');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(24);

  useEffect(() => {
    setTab('video');
    setIsPlayingAudio(false);
    setAudioProgress(24);
  }, [activeSermon?.id]);

  useEffect(() => {
    if (!activeSermon) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSermon();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeSermon, closeSermon]);

  useEffect(() => {
    if (!isPlayingAudio) return;
    const timer = window.setInterval(() => {
      setAudioProgress((prev) => (prev >= 100 ? 0 : prev + 0.6));
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlayingAudio]);

  if (!activeSermon) return null;

  const handleDownload = () => {
    downloadMockSermonOutline(activeSermon);
    pushToast('Study Outline Downloaded', 'Demo text outline saved locally (PDF in production).');
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sermon-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
        onClick={closeSermon}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl animate-slide-up flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C28840] dark:text-amber-400">
              <span>{activeSermon.series}</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span>{activeSermon.scripture}</span>
            </div>
            <h2
              id="sermon-modal-title"
              className="mt-1 text-lg font-bold text-[#0F172A] sm:text-xl dark:text-white"
            >
              {activeSermon.title}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {activeSermon.speaker}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatChurchDate(activeSermon.date)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {activeSermon.duration}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSermon}
            aria-label="Close sermon player"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4 py-2 sm:px-6 dark:border-slate-800 dark:bg-slate-900/60">
          {[
            { id: 'video', label: 'Watch Video', icon: Video },
            { id: 'audio', label: 'Audio Podcast', icon: Headphones },
            { id: 'notes', label: 'Study Notes', icon: BookOpen },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id as 'video' | 'audio' | 'notes')}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                tab === id
                  ? 'bg-[#0F172A] text-white dark:bg-amber-500 dark:text-[#0F172A]'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === 'video' && (
            <div className="space-y-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-950 shadow-lg">
                <iframe
                  src={getYouTubeEmbedUrl(activeSermon.youtubeId)}
                  title={activeSermon.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#FAF8F5] p-4 sm:flex-row sm:items-center dark:bg-slate-800/60">
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeSermon.summary}
                </p>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="btn-secondary !px-4 !py-2 !text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Outline
                  </button>
                  <a
                    href={activeSermon.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary !px-4 !py-2 !text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          )}

          {tab === 'audio' && (
            <div className="space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-slate-900 to-amber-950 p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => setIsPlayingAudio((p) => !p)}
                    aria-label={isPlayingAudio ? 'Pause audio preview' : 'Play audio preview'}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-amber-500 text-[#0F172A] shadow-lg transition-transform hover:scale-105 hover:bg-amber-400"
                  >
                    {isPlayingAudio ? (
                      <Pause className="h-7 w-7 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-7 w-7 fill-current" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      Audio Preview (Simulated Player)
                    </span>
                    <h3 className="mt-2 text-lg font-bold">{activeSermon.title}</h3>
                    <p className="text-sm text-slate-300">
                      {activeSermon.speaker} · {activeSermon.duration}
                    </p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-6">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={audioProgress}
                    onChange={(e) => setAudioProgress(Number(e.target.value))}
                    aria-label="Audio playback progress"
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-amber-500"
                  />
                  <div className="mt-2 flex justify-between text-xs text-slate-300">
                    <span>
                      {String(Math.floor((audioProgress / 100) * 42)).padStart(2, '0')}:
                      {String(Math.floor(((audioProgress / 100) * 42 * 60) % 60)).padStart(2, '0')}
                    </span>
                    <span>{activeSermon.duration}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                  Key Takeaways While You Listen
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {activeSermon.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-[#B45309] dark:text-amber-400">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-6">
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-500/30 bg-amber-50/70 p-5 sm:flex-row sm:items-center dark:bg-amber-950/20">
                <div>
                  <h3 className="font-bold text-[#0F172A] dark:text-white">
                    Printable Sermon Outline & Study Guide
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Perfect for personal devotion or midweek Nairobi Life Groups. (Demo download)
                  </p>
                </div>
                <button type="button" onClick={handleDownload} className="btn-primary shrink-0">
                  <Download className="h-4 w-4" />
                  Download Study Guide
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#C28840] dark:text-amber-400">
                    Study Notes
                  </h4>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeSermon.studyNotes.map((note, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#C28840] dark:text-amber-400">
                    Reflection Questions
                  </h4>
                  <ol className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeSermon.reflectionQuestions.map((q, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="font-bold text-[#D97706]">{idx + 1}.</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
