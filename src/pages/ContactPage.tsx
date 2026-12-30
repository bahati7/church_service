import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  Car,
  Bus,
} from 'lucide-react';
import { CHURCH_INFO } from '../data/mockData';
import { useChurch } from '../context/ChurchContext';
import { ContactSubmission } from '../types';

export const ContactPage: React.FC = () => {
  const { submitContact } = useChurch();
  const [type, setType] = useState<ContactSubmission['type']>('Prayer Request');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [confidential, setConfidential] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    submitContact({
      type,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      confidential: type === 'Prayer Request' ? confidential : false,
    });
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="pt-20">
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow !text-amber-400">Contact & Prayer</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            We Would Love to Hear From You
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Have a question about Sunday services, want to serve on a team, or need someone to stand
            with you in prayer? Send us a note below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Locations & Info */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="section-eyebrow">Nairobi Locations</span>
              <h2 className="mt-1.5 text-2xl font-bold text-[#0F172A] dark:text-white">
                Service Times & Campuses
              </h2>
            </div>

            {CHURCH_INFO.campuses.map((campus) => (
              <div key={campus.name} className="surface-card p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#D97706]">
                      {campus.neighborhood}
                    </span>
                    <h3 className="mt-0.5 text-lg font-bold text-[#0F172A] dark:text-white">
                      {campus.name}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-[#D97706]">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <p className="flex items-start gap-2.5">
                    <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <span>{campus.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <span>
                      <strong>{campus.services}</strong>
                      <br />
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {campus.midweek}
                      </span>
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5 text-xs">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{campus.parking}</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-xs">
                    <Bus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{campus.transit}</span>
                  </p>
                </div>
              </div>
            ))}

            {/* Quick contact bar */}
            <div className="rounded-2xl bg-[#0F172A] p-6 text-sm text-slate-200">
              <div className="space-y-3">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{CHURCH_INFO.phone} (Placeholder)</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>{CHURCH_INFO.email}</span>
                </p>
              </div>
            </div>

            {/* Interactive-style map placeholder */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 p-6 dark:border-slate-800 dark:bg-slate-800/70">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                }}
              />
              <div className="relative flex flex-col items-start gap-2">
                <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  Google Maps Embed Ready
                </span>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                  Kilimani · Nairobi, Kenya
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Live interactive pin drop & Uber/Bolt directions will be embedded upon final
                  venue confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Prayer Request Form */}
          <div className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-5 py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                    Thank You for Reaching Out
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Your <strong>{type}</strong> has been saved in this demo preview. On the live
                    site, it routes directly to our pastoral care inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                      Send a Message or Prayer Request
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      Every prayer request is held in care and confidence by our pastoral team.
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      How can we help?
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {(
                        [
                          'Prayer Request',
                          'General Inquiry',
                          'Pastoral Care',
                          'Join a Ministry',
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setType(opt)}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                            type === opt
                              ? 'border-[#D97706] bg-amber-500/15 text-[#B45309] dark:text-amber-300'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Esther Wambui"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {type === 'Prayer Request' ? 'How can we pray for you? *' : 'Your Message *'}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message or prayer need here..."
                      className="input-field min-h-[130px] resize-y"
                    />
                  </div>

                  {type === 'Prayer Request' && (
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#FAF8F5] p-3.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={confidential}
                        onChange={(e) => setConfidential(e.target.checked)}
                        className="h-4 w-4 accent-[#D97706]"
                      />
                      <span>Keep this prayer request confidential (pastors & prayer leaders only)</span>
                    </label>
                  )}

                  <button type="submit" className="btn-primary w-full sm:w-auto !px-8">
                    <Send className="h-4 w-4" />
                    Submit {type}
                  </button>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Demo proposal — form submissions persist locally in your browser.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
