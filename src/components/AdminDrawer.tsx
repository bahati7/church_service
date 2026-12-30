import React, { useEffect, useState } from 'react';
import {
  CalendarPlus,
  ImagePlus,
  RotateCcw,
  Settings2,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { ChurchEvent, MediaCategory } from '../types';

type AdminTab = 'sermon' | 'event' | 'media' | 'manage';

export const AdminDrawer: React.FC = () => {
  const {
    isAdminOpen,
    openAdmin,
    closeAdmin,
    sermons,
    events,
    media,
    rsvps,
    visits,
    addSermon,
    deleteSermon,
    addEvent,
    deleteEvent,
    addMedia,
    deleteMedia,
    resetDemoData,
  } = useChurch();

  const [tab, setTab] = useState<AdminTab>('sermon');

  // Sermon form
  const [sTitle, setSTitle] = useState('');
  const [sSpeaker, setSSpeaker] = useState('Rev. Samuel Mwangi');
  const [sSeries, setSSeries] = useState('Our Banner');
  const [sTopic, setSTopic] = useState('Faith & Courage');
  const [sScripture, setSScripture] = useState('Psalm 23:1–6');
  const [sUrl, setSUrl] = useState('');
  const [sSummary, setSSummary] = useState('');

  // Event form
  const [eTitle, setETitle] = useState('');
  const [eCat, setECat] = useState<ChurchEvent['category']>('Worship Night');
  const [eDate, setEDate] = useState('2027-01-29');
  const [eTime, setETime] = useState('6:30 PM EAT');
  const [eLoc, setELoc] = useState('Kilimani Main Sanctuary');
  const [eHood, setEHood] = useState('Kilimani');
  const [eDesc, setEDesc] = useState('');

  // Media form
  const [mTitle, setMTitle] = useState('');
  const [mCat, setMCat] = useState<MediaCategory>('Worship');
  const [mImg, setMImg] = useState('/images/jnc-worship-singer.jpg');
  const [mCaption, setMCaption] = useState('');

  useEffect(() => {
    if (!isAdminOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAdmin();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isAdminOpen, closeAdmin]);

  const handleAddSermon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle.trim()) return;
    addSermon({
      title: sTitle,
      speaker: sSpeaker,
      series: sSeries,
      topic: sTopic,
      scripture: sScripture,
      youtubeUrl: sUrl || 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      summary: sSummary,
    });
    setSTitle('');
    setSUrl('');
    setSSummary('');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eTitle.trim()) return;
    addEvent({
      title: eTitle,
      category: eCat,
      date: eDate,
      time: eTime,
      location: eLoc,
      neighborhood: eHood,
      description: eDesc,
    });
    setETitle('');
    setEDesc('');
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mTitle.trim()) return;
    addMedia({
      title: mTitle,
      caption: mCaption,
      category: mCat,
      image: mImg,
    });
    setMTitle('');
    setMCaption('');
  };

  return (
    <>
      {/* Subtle floating trigger button */}
      {!isAdminOpen && (
        <button
          type="button"
          onClick={openAdmin}
          aria-label="Open Demo Church Admin Preview"
          className="fixed bottom-4 right-4 z-[60] inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-400/50 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-elevated transition-all hover:scale-[1.03] hover:bg-amber-600 dark:bg-amber-500 dark:text-[#0F172A] dark:hover:bg-amber-400 sm:bottom-6 sm:right-6"
        >
          <Settings2 className="h-4 w-4" />
          <span>Demo: Admin Preview</span>
        </button>
      )}

      {/* Drawer */}
      {isAdminOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Demo Church Admin Panel"
        >
          <div
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm animate-fade-in"
            onClick={closeAdmin}
          />
          <div className="relative z-10 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-white shadow-2xl dark:bg-[#0F172A]">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-[#0F172A] px-5 py-4 text-white dark:border-slate-800">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  Client Proposal Sandbox
                </span>
                <h2 className="mt-1.5 text-lg font-bold">Church Admin Preview</h2>
                <p className="text-xs text-slate-300">
                  Changes persist instantly in <code className="text-amber-300">localStorage</code>
                </p>
              </div>
              <button
                type="button"
                onClick={closeAdmin}
                aria-label="Close Admin Preview"
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900">
              {[
                { id: 'sermon', label: 'Sermon', icon: Video },
                { id: 'event', label: 'Event', icon: CalendarPlus },
                { id: 'media', label: 'Media', icon: ImagePlus },
                { id: 'manage', label: 'Activity', icon: Settings2 },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id as AdminTab)}
                  className={`flex min-h-[42px] flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors ${
                    tab === id
                      ? 'bg-white text-[#B45309] shadow-sm dark:bg-slate-800 dark:text-amber-400'
                      : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {tab === 'sermon' && (
                <form onSubmit={handleAddSermon} className="space-y-3.5">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Paste any YouTube URL or ID to immediately publish a sermon to the{' '}
                    <strong>Home</strong> highlight strip and <strong>Sermons Hub</strong>.
                  </p>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Sermon Title *
                    </label>
                    <input
                      required
                      type="text"
                      value={sTitle}
                      onChange={(e) => setSTitle(e.target.value)}
                      placeholder="e.g., Courage for the New Season"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      YouTube URL or Video ID
                    </label>
                    <input
                      type="text"
                      value={sUrl}
                      onChange={(e) => setSUrl(e.target.value)}
                      placeholder="https://youtube.com/watch?v=..."
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Speaker
                      </label>
                      <input
                        type="text"
                        value={sSpeaker}
                        onChange={(e) => setSSpeaker(e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Series
                      </label>
                      <input
                        type="text"
                        value={sSeries}
                        onChange={(e) => setSSeries(e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Topic
                      </label>
                      <select
                        value={sTopic}
                        onChange={(e) => setSTopic(e.target.value)}
                        className="input-field"
                      >
                        <option>Faith & Courage</option>
                        <option>Worship & Prayer</option>
                        <option>Purpose & Calling</option>
                        <option>Generosity</option>
                        <option>Youth & Family</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Scripture
                      </label>
                      <input
                        type="text"
                        value={sScripture}
                        onChange={(e) => setSScripture(e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Brief Summary
                    </label>
                    <textarea
                      rows={3}
                      value={sSummary}
                      onChange={(e) => setSSummary(e.target.value)}
                      placeholder="Short takeaway paragraph..."
                      className="input-field min-h-[80px] resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    <Video className="h-4 w-4" />
                    Publish YouTube Sermon
                  </button>
                </form>
              )}

              {tab === 'event' && (
                <form onSubmit={handleAddEvent} className="space-y-3.5">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Create a church event and it immediately appears on the{' '}
                    <strong>Events & Calendar</strong> page with live RSVP tracking.
                  </p>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Event Title *
                    </label>
                    <input
                      required
                      type="text"
                      value={eTitle}
                      onChange={(e) => setETitle(e.target.value)}
                      placeholder="e.g., Midweek Prayer & Worship"
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Category
                      </label>
                      <select
                        value={eCat}
                        onChange={(e) => setECat(e.target.value as ChurchEvent['category'])}
                        className="input-field"
                      >
                        <option>Sunday Service</option>
                        <option>Worship Night</option>
                        <option>Youth Hangout</option>
                        <option>Outreach</option>
                        <option>Conference</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Date
                      </label>
                      <input
                        type="date"
                        value={eDate}
                        onChange={(e) => setEDate(e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Time
                      </label>
                      <input
                        type="text"
                        value={eTime}
                        onChange={(e) => setETime(e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Neighborhood
                      </label>
                      <input
                        type="text"
                        value={eHood}
                        onChange={(e) => setEHood(e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Venue / Location
                    </label>
                    <input
                      type="text"
                      value={eLoc}
                      onChange={(e) => setELoc(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={eDesc}
                      onChange={(e) => setEDesc(e.target.value)}
                      placeholder="What happens at this event?"
                      className="input-field min-h-[80px] resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    <CalendarPlus className="h-4 w-4" />
                    Publish Event
                  </button>
                </form>
              )}

              {tab === 'media' && (
                <form onSubmit={handleAddMedia} className="space-y-3.5">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Add a photo URL and caption to see it live in the <strong>Media Gallery</strong>.
                  </p>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Caption Title *
                    </label>
                    <input
                      required
                      type="text"
                      value={mTitle}
                      onChange={(e) => setMTitle(e.target.value)}
                      placeholder="e.g., Sunday Choir Moment"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Category
                    </label>
                    <select
                      value={mCat}
                      onChange={(e) => setMCat(e.target.value as MediaCategory)}
                      className="input-field"
                    >
                      <option>Worship</option>
                      <option>Community</option>
                      <option>Outreach</option>
                      <option>Youth</option>
                      <option>Recap Reels</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Image Path or URL
                    </label>
                    <input
                      type="text"
                      value={mImg}
                      onChange={(e) => setMImg(e.target.value)}
                      placeholder="/images/jnc-worship-singer.jpg"
                      className="input-field"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[
                        { label: 'Worship', val: '/images/jnc-worship-duet.jpg' },
                        { label: 'Youth', val: '/images/africa-youth-189.jpg' },
                        { label: 'Family', val: '/images/jnc-family-closeup.jpg' },
                        { label: 'Choir', val: '/images/africa-choir-singing-in-worship.jpg' },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setMImg(preset.val)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                            mImg === preset.val
                              ? 'bg-[#D97706] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Caption Description
                    </label>
                    <textarea
                      rows={3}
                      value={mCaption}
                      onChange={(e) => setMCaption(e.target.value)}
                      placeholder="Share the story behind this photo..."
                      className="input-field min-h-[80px] resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    <ImagePlus className="h-4 w-4" />
                    Add to Gallery
                  </button>
                </form>
              )}

              {tab === 'manage' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-[#FAF8F5] p-3 dark:bg-slate-800/70">
                      <p className="text-xl font-bold text-[#0F172A] dark:text-white">{sermons.length}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Sermons</p>
                    </div>
                    <div className="rounded-xl bg-[#FAF8F5] p-3 dark:bg-slate-800/70">
                      <p className="text-xl font-bold text-[#0F172A] dark:text-white">{events.length}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Events</p>
                    </div>
                    <div className="rounded-xl bg-[#FAF8F5] p-3 dark:bg-slate-800/70">
                      <p className="text-xl font-bold text-[#0F172A] dark:text-white">
                        {rsvps.length + visits.length}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Forms</p>
                    </div>
                  </div>

                  {/* User added items */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Added in This Browser
                    </h3>
                    <div className="mt-2.5 space-y-2">
                      {sermons
                        .filter((s) => s.isUserAdded)
                        .map((s) => (
                          <div
                            key={s.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 text-xs dark:border-slate-700"
                          >
                            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                              [Sermon] {s.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => deleteSermon(s.id)}
                              aria-label="Delete sermon"
                              className="text-rose-500 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      {events
                        .filter((ev) => ev.isUserAdded)
                        .map((ev) => (
                          <div
                            key={ev.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 text-xs dark:border-slate-700"
                          >
                            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                              [Event] {ev.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => deleteEvent(ev.id)}
                              aria-label="Delete event"
                              className="text-rose-500 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      {media
                        .filter((m) => m.isUserAdded)
                        .map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 text-xs dark:border-slate-700"
                          >
                            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                              [Media] {m.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => deleteMedia(m.id)}
                              aria-label="Delete media"
                              className="text-rose-500 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      {!sermons.some((s) => s.isUserAdded) &&
                        !events.some((e) => e.isUserAdded) &&
                        !media.some((m) => m.isUserAdded) && (
                          <p className="rounded-xl border border-dashed border-slate-300 p-3 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                            No custom items yet. Use the tabs above to test publishing!
                          </p>
                        )}
                    </div>
                  </div>

                  {/* Recent RSVPs & Visits */}
                  {(rsvps.length > 0 || visits.length > 0) && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Saved RSVPs & Visits
                      </h3>
                      <div className="mt-2.5 space-y-2">
                        {visits.map((v) => (
                          <div
                            key={v.id}
                            className="rounded-xl bg-amber-50/70 p-2.5 text-xs dark:bg-amber-950/25"
                          >
                            <p className="font-semibold text-[#0F172A] dark:text-white">
                              Visit: {v.fullName} ({v.partySize})
                            </p>
                            <p className="text-slate-600 dark:text-slate-300">
                              {v.serviceTime} · {v.visitDate}
                            </p>
                          </div>
                        ))}
                        {rsvps.map((r) => (
                          <div
                            key={r.id}
                            className="rounded-xl bg-slate-100 p-2.5 text-xs dark:bg-slate-800"
                          >
                            <p className="font-semibold text-[#0F172A] dark:text-white">
                              RSVP: {r.fullName} ({r.guests})
                            </p>
                            <p className="text-slate-600 dark:text-slate-300">{r.eventTitle}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="btn-secondary w-full !border-rose-300 !text-rose-600 hover:!bg-rose-50 dark:!border-rose-900 dark:!text-rose-400 dark:hover:!bg-rose-950/40"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset All Demo Data
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
