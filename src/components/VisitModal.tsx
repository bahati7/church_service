import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Coffee, ShieldCheck, X } from 'lucide-react';
import { useChurch } from '../context/ChurchContext';

export const VisitModal: React.FC = () => {
  const { isVisitModalOpen, closeVisitModal, submitVisit } = useChurch();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceTime, setServiceTime] = useState<'9:00 AM EAT' | '11:30 AM EAT'>('9:00 AM EAT');
  const [partySize, setPartySize] = useState(1);
  const [kidsCheckIn, setKidsCheckIn] = useState(false);
  const [visitDate, setVisitDate] = useState('2027-01-03');
  const [questions, setQuestions] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isVisitModalOpen) return;
    setSubmitted(false);
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVisitModal();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isVisitModalOpen, closeVisitModal]);

  if (!isVisitModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    submitVisit({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      serviceTime,
      partySize,
      kidsCheckIn,
      visitDate,
      questions: questions.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
        onClick={closeVisitModal}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl animate-slide-up flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]">
        <div className="flex items-start justify-between gap-4 bg-[#0F172A] px-6 py-5 text-white">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              <CalendarCheck className="h-3.5 w-3.5" />
              We Can't Wait To Meet You
            </span>
            <h2 id="visit-modal-title" className="mt-1 text-xl font-bold sm:text-2xl">
              Plan Your First Sunday
            </h2>
          </div>
          <button
            type="button"
            onClick={closeVisitModal}
            aria-label="Close Plan Your Visit dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submitted ? (
            <div className="space-y-5 py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                  Karibu Nyumbani, {fullName.split(' ')[0]}!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Our Welcome Team has saved your visit for <strong>{serviceTime}</strong> at
                  Kilimani Main Sanctuary. Head straight to the <strong>New Here?</strong> tent for
                  reserved seating and fresh Kenyan chai.
                </p>
              </div>
              <div className="mx-auto flex max-w-sm items-center justify-center gap-6 rounded-2xl bg-[#FAF8F5] p-4 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Coffee className="h-4 w-4 text-amber-500" />
                  Complimentary Chai
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-500" />
                  Safe Kids Check-In
                </span>
              </div>
              <button type="button" onClick={closeVisitModal} className="btn-primary">
                Back to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Let us know you're coming and we'll save parking info, pre-register kids if needed,
                and have a friendly host ready to welcome you.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., David Otieno"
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
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Phone / WhatsApp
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
                    Sunday Date
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Adults & Kids
                  </label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="input-field"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'person' : 'people'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Preferred Service Time
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['9:00 AM EAT', '11:30 AM EAT'] as const).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setServiceTime(slot)}
                      className={`min-h-[48px] rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                        serviceTime === slot
                          ? 'border-[#D97706] bg-amber-500/15 text-[#B45309] dark:text-amber-300'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#FAF8F5] p-3.5 text-sm dark:border-slate-700 dark:bg-slate-800/60">
                <input
                  type="checkbox"
                  checked={kidsCheckIn}
                  onChange={(e) => setKidsCheckIn(e.target.checked)}
                  className="h-5 w-5 rounded border-slate-300 accent-[#D97706]"
                />
                <span className="text-slate-700 dark:text-slate-200">
                  I'm bringing kids (ages 2–12) and want express JNC Kids check-in info
                </span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Questions or Prayer Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  value={questions}
                  onChange={(e) => setQuestions(e.target.value)}
                  placeholder="Parking questions, accessibility, or anything we can pray for..."
                  className="input-field min-h-[72px] resize-none"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeVisitModal} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save My Visit Plan
                </button>
              </div>
              <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                Demo proposal — submissions are stored locally in your browser.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
