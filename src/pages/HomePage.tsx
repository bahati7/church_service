import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Clock,
  Coffee,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { CHURCH_INFO, HERO_IMAGES, MINISTRIES } from '../data/mockData';
import { formatChurchDate, formatShortDate } from '../utils/youtube';
import { SmartImage } from '../components/SmartImage';

export const HomePage: React.FC = () => {
  const { sermons, events, openSermon, openEvent, openVisitModal } = useChurch();
  const latestSermon = sermons[0];
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-[#0B1120] pt-20">
        <SmartImage
          src={HERO_IMAGES.main}
          alt="Jehovah Nissi Church community gathering in Nairobi"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/55 to-[#0B1120]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/75 via-transparent to-[#0B1120]/45" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{CHURCH_INFO.tagline} · {CHURCH_INFO.scripture}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
              Welcome Home to <span className="text-amber-400">Jehovah Nissi</span> — Nairobi
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              A contemporary, faith-filled church family in the heart of Kenya's capital. Experience
              vibrant worship, practical biblical teaching, and authentic community for every
              generation.
            </p>

            {/* Service times strip inside hero */}
            <div className="mt-7 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur-md">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Clock className="h-4 w-4 text-amber-400" />
                {CHURCH_INFO.serviceTimes}
              </span>
              <span className="hidden text-white/30 sm:inline">|</span>
              <span className="inline-flex items-center gap-2 text-slate-200">
                <MapPin className="h-4 w-4 text-amber-400" />
                Kilimani & Westlands, Nairobi
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button type="button" onClick={openVisitModal} className="btn-primary !px-8 !py-3.5 !text-base">
                <CalendarCheck className="h-5 w-5" />
                Plan Your Visit
              </button>
              {latestSermon && (
                <button
                  type="button"
                  onClick={() => openSermon(latestSermon)}
                  className="btn-glass !px-8 !py-3.5 !text-base"
                >
                  <Play className="h-5 w-5 fill-current text-amber-400" />
                  Watch Latest Sermon
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Scroll hint line */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60 sm:flex">
          <span>Scroll to explore</span>
          <div className="h-8 w-px bg-gradient-to-b from-amber-400 to-transparent" />
        </div>
      </section>

      {/* LATEST YOUTUBE SERMON HIGHLIGHT STRIP */}
      {latestSermon && (
        <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-elevated dark:border-slate-800 dark:bg-slate-900">
            <div className="grid items-stretch lg:grid-cols-12">
              <button
                type="button"
                onClick={() => openSermon(latestSermon)}
                className="group relative min-h-[240px] overflow-hidden bg-slate-950 text-left lg:col-span-5"
              >
                <SmartImage
                  src={latestSermon.thumbnail}
                  alt={latestSermon.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/35 transition-colors group-hover:bg-slate-950/20" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  Latest on YouTube
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </div>
              </button>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C28840] dark:text-amber-400">
                  <span>{latestSermon.series} Series</span>
                  <span className="text-slate-300 dark:text-slate-600">•</span>
                  <span>{latestSermon.scripture}</span>
                  {latestSermon.isUserAdded && (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      Just Published
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#0F172A] sm:text-3xl dark:text-white">
                  {latestSermon.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {latestSermon.speaker} · {formatChurchDate(latestSermon.date)} ·{' '}
                  {latestSermon.duration}
                </p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {latestSermon.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openSermon(latestSermon)}
                    className="btn-primary"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Watch & Notes
                  </button>
                  <Link to="/sermons" className="btn-secondary">
                    Browse All Sermons
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* UPCOMING EVENTS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">What's Happening</span>
            <h2 className="section-title mt-2">Upcoming Gatherings in Nairobi</h2>
          </div>
          <Link
            to="/events"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#B45309] transition-colors hover:text-[#D97706] dark:text-amber-400"
          >
            View Full Calendar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((ev) => {
            const dateBadge = formatShortDate(ev.date);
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
                  <div className="absolute left-4 top-4 rounded-2xl bg-white/95 px-3 py-2 text-center shadow-md backdrop-blur-sm dark:bg-slate-900/95">
                    <span className="block text-[10px] font-bold tracking-widest text-[#D97706]">
                      {dateBadge.month}
                    </span>
                    <span className="block text-xl font-extrabold leading-none text-[#0F172A] dark:text-white">
                      {dateBadge.day}
                    </span>
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {ev.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">{ev.title}</h3>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                      {formatChurchDate(ev.date)} · {ev.time}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                      {ev.location}
                    </p>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {ev.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => openEvent(ev)}
                      className="btn-secondary w-full group-hover:border-[#D97706] group-hover:text-[#B45309] dark:group-hover:text-amber-400"
                    >
                      Details & Instant RSVP
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* MINISTRIES OVERVIEW */}
      <section className="bg-[#F2EDE4]/80 py-20 dark:bg-slate-900/50 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Find Your Community</span>
            <h2 className="section-title mt-2">Ministries for Every Season of Life</h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              We believe life-change happens best in circles, not just rows. Step into a team or
              ministry across Nairobi.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES.map((m) => (
              <Link
                key={m.slug}
                to="/about#ministries"
                className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl bg-[#0F172A] p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
              >
                <SmartImage
                  src={m.image}
                  alt={m.name}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent" />
                <div className="relative z-10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-400">
                    {m.schedule}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">{m.name}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-slate-200">{m.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW HERE? WELCOME SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] bg-[#0F172A] text-white shadow-elevated">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-14">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
                New Here? Karibu!
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Stepping into a new church shouldn't feel intimidating.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Come as you are—smart casual, traditional, or straight from a morning jog. We'll
                handle parking directions, kids check-in, and save you a cup of fresh Kenyan chai.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Coffee, title: 'Warm Welcome', text: 'Chai & mandazi after every service' },
                  { icon: ShieldCheck, title: 'Safe JNC Kids', text: 'Verified check-in for ages 2–12' },
                  { icon: Users, title: 'Real Community', text: 'Life Groups across Nairobi estates' },
                ].map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <Icon className="h-5 w-5 text-amber-400" />
                    <h3 className="mt-2.5 text-sm font-bold text-white">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={openVisitModal} className="btn-primary !px-8">
                  <CalendarCheck className="h-4 w-4" />
                  Plan Your Visit
                </button>
                <Link to="/contact" className="btn-glass !px-8">
                  Send a Prayer Request
                </Link>
              </div>
            </div>

            <div className="relative h-72 lg:col-span-5 lg:h-full lg:min-h-[460px]">
              <SmartImage
                src={HERO_IMAGES.nairobi}
                alt="Nairobi skyline in warm sunlight"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0F172A] lg:via-[#0F172A]/20 lg:to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* GENEROSITY / GIVING CALLOUT */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
          <div className="max-w-xl">
            <span className="section-eyebrow">Partner With Us</span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl dark:text-white">
              Building Hope Across Nairobi & Kenya
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Preview M-Pesa Paybill/Till, bank transfer, and international card giving options.
            </p>
          </div>
          <Link to="/give" className="btn-primary shrink-0 !px-8">
            Preview Online Giving
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
