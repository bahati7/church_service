import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Users,
  X,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { formatChurchDate } from '../utils/youtube';
import { SmartImage } from './SmartImage';

export const EventModal: React.FC = () => {
  const { activeEvent, closeEvent, submitRsvp, rsvps } = useChurch();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setConfirmed(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setGuests(1);
    setNote('');
  }, [activeEvent?.id]);

  useEffect(() => {
    if (!activeEvent) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEvent();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeEvent, closeEvent]);

  if (!activeEvent) return null;

  const existingRsvp = rsvps.find((r) => r.eventId === activeEvent.id);
  const pct = Math.min(100, Math.round((activeEvent.spotsTaken / activeEvent.spotsTotal) * 100));
  const remaining = Math.max(0, activeEvent.spotsTotal - activeEvent.spotsTaken);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    submitRsvp({
      eventId: activeEvent.id,
      eventTitle: activeEvent.title,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      guests,
      note: note.trim(),
    });
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
        onClick={closeEvent}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl animate-slide-up flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
        {/* Hero Banner */}
        <div className="relative h-48 shrink-0 sm:h-56">
          <SmartImage
            src={activeEvent.image}
            alt={activeEvent.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
          <button
            type="button"
            onClick={closeEvent}
            aria-label="Close event details"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-md transition-colors hover:bg-slate-950"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 sm:left-6 sm:right-6">
            <span className="inline-block rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {activeEvent.category}
            </span>
            <h2
              id="event-modal-title"
              className="mt-2 text-xl font-bold text-white sm:text-2xl"
            >
              {activeEvent.title}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Details column */}
            <div className="space-y-5 lg:col-span-7">
              <div className="grid gap-3 rounded-2xl bg-[#FAF8F5] p-4 sm:grid-cols-2 dark:bg-slate-800/60">
                <div className="flex items-start gap-2.5 text-sm">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="font-semibold text-[#0F172A] dark:text-white">
                      {formatChurchDate(activeEvent.date)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {activeEvent.time}
                      {activeEvent.endTime ? ` – ${activeEvent.endTime}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="font-semibold text-[#0F172A] dark:text-white">
                      {activeEvent.location}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {activeEvent.neighborhood}, Nairobi
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeEvent.description}
              </p>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C28840] dark:text-amber-400">
                  What To Expect
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {activeEvent.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stylized Nairobi Map Placeholder */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D97706] text-white shadow">
                      <Navigation className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Nairobi Map Preview (Placeholder)
                      </p>
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                        {activeEvent.address}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    EAT (UTC+3)
                  </span>
                </div>
              </div>
            </div>

            {/* RSVP Form column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F5] p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-amber-500" />
                    {activeEvent.spotsTaken} / {activeEvent.spotsTotal} registered
                  </span>
                  <span className="font-semibold text-[#B45309] dark:text-amber-400">
                    {remaining} left
                  </span>
                </div>
                <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-[#D97706] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {confirmed || existingRsvp ? (
                  <div className="space-y-4 py-3 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                        You're Registered!
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        We saved your RSVP locally in this browser for{' '}
                        <strong>{activeEvent.title}</strong>.
                      </p>
                      {existingRsvp && (
                        <p className="mt-2 rounded-xl bg-white px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {existingRsvp.fullName} · {existingRsvp.guests} guest(s) ·{' '}
                          {existingRsvp.email}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setConfirmed(false)}
                      className="btn-secondary w-full !text-xs"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                      Reserve Your Spot {activeEvent.isFree ? '(Free)' : ''}
                    </h3>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Wanjiku Kamau"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="input-field"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Phone (Optional)
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="07XX XXX XXX"
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Guests
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="input-field"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'person' : 'people'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Accessibility needs, kids check-in, etc."
                        className="input-field min-h-[70px] resize-none"
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full">
                      Confirm RSVP
                    </button>
                    <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                      Demo mode — registration is saved in your browser's localStorage.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
