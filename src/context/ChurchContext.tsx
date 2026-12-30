import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ChurchEvent,
  ContactSubmission,
  EventRsvp,
  GivingDemoRecord,
  MediaItem,
  Sermon,
  VisitPlan,
} from '../types';
import { INITIAL_EVENTS, INITIAL_MEDIA, INITIAL_SERMONS } from '../data/mockData';
import { extractYouTubeId, getYouTubeThumbnailUrl } from '../utils/youtube';

const KEYS = {
  sermons: 'jnc_sermons_v4',
  events: 'jnc_events_v4',
  media: 'jnc_media_v4',
  rsvps: 'jnc_rsvps_v4',
  visits: 'jnc_visits_v4',
  contacts: 'jnc_contacts_v4',
  giving: 'jnc_giving_v4',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface NewSermonInput {
  title: string;
  speaker: string;
  series: string;
  topic: string;
  scripture: string;
  youtubeUrl: string;
  summary: string;
  duration?: string;
}

interface NewEventInput {
  title: string;
  category: ChurchEvent['category'];
  date: string;
  time: string;
  location: string;
  neighborhood: string;
  description: string;
  image?: string;
}

interface NewMediaInput {
  title: string;
  caption: string;
  category: MediaItem['category'];
  image: string;
  type?: 'photo' | 'reel';
  youtubeUrl?: string;
}

interface ChurchContextValue {
  sermons: Sermon[];
  events: ChurchEvent[];
  media: MediaItem[];
  rsvps: EventRsvp[];
  visits: VisitPlan[];
  contacts: ContactSubmission[];
  givingRecords: GivingDemoRecord[];

  // Modals & Drawers
  activeSermon: Sermon | null;
  openSermon: (sermon: Sermon) => void;
  closeSermon: () => void;

  activeEvent: ChurchEvent | null;
  openEvent: (event: ChurchEvent) => void;
  closeEvent: () => void;

  isVisitModalOpen: boolean;
  openVisitModal: () => void;
  closeVisitModal: () => void;

  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;

  // Actions
  addSermon: (input: NewSermonInput) => Sermon;
  deleteSermon: (id: string) => void;
  addEvent: (input: NewEventInput) => ChurchEvent;
  deleteEvent: (id: string) => void;
  addMedia: (input: NewMediaInput) => MediaItem;
  deleteMedia: (id: string) => void;
  submitRsvp: (input: Omit<EventRsvp, 'id' | 'createdAt'>) => EventRsvp;
  submitVisit: (input: Omit<VisitPlan, 'id' | 'createdAt'>) => VisitPlan;
  submitContact: (input: Omit<ContactSubmission, 'id' | 'createdAt'>) => ContactSubmission;
  recordDemoGiving: (input: Omit<GivingDemoRecord, 'id' | 'createdAt'>) => GivingDemoRecord;
  resetDemoData: () => void;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
}

const ChurchContext = createContext<ChurchContextValue | null>(null);

export const ChurchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sermons, setSermons] = useState<Sermon[]>(() => loadJson(KEYS.sermons, INITIAL_SERMONS));
  const [events, setEvents] = useState<ChurchEvent[]>(() => loadJson(KEYS.events, INITIAL_EVENTS));
  const [media, setMedia] = useState<MediaItem[]>(() => loadJson(KEYS.media, INITIAL_MEDIA));
  const [rsvps, setRsvps] = useState<EventRsvp[]>(() => loadJson(KEYS.rsvps, []));
  const [visits, setVisits] = useState<VisitPlan[]>(() => loadJson(KEYS.visits, []));
  const [contacts, setContacts] = useState<ContactSubmission[]>(() => loadJson(KEYS.contacts, []));
  const [givingRecords, setGivingRecords] = useState<GivingDemoRecord[]>(() =>
    loadJson(KEYS.giving, [])
  );

  const [activeSermon, setActiveSermon] = useState<Sermon | null>(null);
  const [activeEvent, setActiveEvent] = useState<ChurchEvent | null>(null);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => saveJson(KEYS.sermons, sermons), [sermons]);
  useEffect(() => saveJson(KEYS.events, events), [events]);
  useEffect(() => saveJson(KEYS.media, media), [media]);
  useEffect(() => saveJson(KEYS.rsvps, rsvps), [rsvps]);
  useEffect(() => saveJson(KEYS.visits, visits), [visits]);
  useEffect(() => saveJson(KEYS.contacts, contacts), [contacts]);
  useEffect(() => saveJson(KEYS.giving, givingRecords), [givingRecords]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const addSermon = useCallback(
    (input: NewSermonInput): Sermon => {
      const youtubeId = extractYouTubeId(input.youtubeUrl);
      const today = new Date().toISOString().slice(0, 10);
      const newSermon: Sermon = {
        id: `sermon-user-${Date.now()}`,
        title: input.title.trim(),
        speaker: input.speaker.trim() || 'Rev. Samuel Mukubi',
        speakerRole: 'Guest / Church Leader',
        series: input.series.trim() || 'Standalone Message',
        topic: input.topic.trim() || 'Faith & Courage',
        date: today,
        duration: input.duration?.trim() || '42 min',
        scripture: input.scripture.trim() || 'Exodus 17:15',
        youtubeUrl: input.youtubeUrl.trim() || `https://www.youtube.com/watch?v=${youtubeId}`,
        youtubeId,
        thumbnail: getYouTubeThumbnailUrl(youtubeId),
        summary:
          input.summary.trim() ||
          'Fresh teaching added via the Demo Admin Preview panel. Watch the embedded message and download the study outline.',
        keyTakeaways: [
          'Walk boldly in faith knowing the Lord is your Banner.',
          'Practice intentional prayer and community throughout the week.',
        ],
        studyNotes: [
          `Read ${input.scripture.trim() || 'Exodus 17:15'} and note a key promise.`,
          'Share one takeaway with your Life Group this week.',
        ],
        reflectionQuestions: [
          'How does this message speak into your current season in Nairobi?',
          'What practical step can you take before next Sunday?',
        ],
        isFeatured: true,
        isUserAdded: true,
      };
      setSermons((prev) => [newSermon, ...prev]);
      pushToast('Sermon Published (Demo)', `"${newSermon.title}" is now live on Home & Sermons.`);
      return newSermon;
    },
    [pushToast]
  );

  const deleteSermon = useCallback(
    (id: string) => {
      setSermons((prev) => prev.filter((s) => s.id !== id));
      pushToast('Sermon Removed', 'Updated your local demo library.');
    },
    [pushToast]
  );

  const addEvent = useCallback(
    (input: NewEventInput): ChurchEvent => {
      const newEvent: ChurchEvent = {
        id: `event-user-${Date.now()}`,
        title: input.title.trim(),
        category: input.category,
        date: input.date || new Date().toISOString().slice(0, 10),
        time: input.time.trim() || '6:00 PM EAT',
        location: input.location.trim() || 'Kilimani Main Sanctuary',
        address: `${input.location.trim() || 'Kindaruma Road'}, ${input.neighborhood.trim() || 'Nairobi'}`,
        neighborhood: input.neighborhood.trim() || 'Kilimani',
        image:
          input.image?.trim() ||
          '/images/africa-youth-189.jpg',
        description:
          input.description.trim() ||
          'A special gathering added through the Demo Admin Preview panel. RSVP today to reserve your spot.',
        highlights: [
          'Open to church family and first-time guests',
          'Warm Nairobi hospitality & community connection',
        ],
        spotsTotal: 200,
        spotsTaken: 1,
        isFree: true,
        isFeatured: true,
        isUserAdded: true,
      };
      setEvents((prev) => [newEvent, ...prev]);
      pushToast('Event Created (Demo)', `"${newEvent.title}" is now live on Events.`);
      return newEvent;
    },
    [pushToast]
  );

  const deleteEvent = useCallback(
    (id: string) => {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      pushToast('Event Removed', 'Updated your local demo calendar.');
    },
    [pushToast]
  );

  const addMedia = useCallback(
    (input: NewMediaInput): MediaItem => {
      const item: MediaItem = {
        id: `media-user-${Date.now()}`,
        title: input.title.trim(),
        caption: input.caption.trim() || 'Added via Demo Admin Preview.',
        category: input.category,
        date: new Date().toISOString().slice(0, 10),
        photographer: 'JNC Demo Admin',
        image:
          input.image.trim() ||
          '/images/jnc-couple-worship-wide.jpg',
        type: input.type || 'photo',
        youtubeId: input.youtubeUrl ? extractYouTubeId(input.youtubeUrl) : undefined,
        aspect: 'landscape',
        isUserAdded: true,
      };
      setMedia((prev) => [item, ...prev]);
      pushToast('Media Added (Demo)', `"${item.title}" now appears in the Gallery.`);
      return item;
    },
    [pushToast]
  );

  const deleteMedia = useCallback(
    (id: string) => {
      setMedia((prev) => prev.filter((m) => m.id !== id));
      pushToast('Gallery Item Removed', 'Updated your local demo gallery.');
    },
    [pushToast]
  );

  const submitRsvp = useCallback(
    (input: Omit<EventRsvp, 'id' | 'createdAt'>): EventRsvp => {
      const rsvp: EventRsvp = {
        ...input,
        id: `rsvp-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setRsvps((prev) => [rsvp, ...prev]);
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === input.eventId
            ? { ...ev, spotsTaken: Math.min(ev.spotsTotal, ev.spotsTaken + input.guests) }
            : ev
        )
      );
      pushToast('RSVP Confirmed!', `We've saved ${input.guests} spot(s) for ${input.eventTitle}.`);
      return rsvp;
    },
    [pushToast]
  );

  const submitVisit = useCallback(
    (input: Omit<VisitPlan, 'id' | 'createdAt'>): VisitPlan => {
      const visit: VisitPlan = {
        ...input,
        id: `visit-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setVisits((prev) => [visit, ...prev]);
      pushToast('See You Sunday!', `Welcome team alerted for ${input.serviceTime}.`);
      return visit;
    },
    [pushToast]
  );

  const submitContact = useCallback(
    (input: Omit<ContactSubmission, 'id' | 'createdAt'>): ContactSubmission => {
      const entry: ContactSubmission = {
        ...input,
        id: `contact-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setContacts((prev) => [entry, ...prev]);
      pushToast('Message Received', 'Saved locally for this demo preview.');
      return entry;
    },
    [pushToast]
  );

  const recordDemoGiving = useCallback(
    (input: Omit<GivingDemoRecord, 'id' | 'createdAt'>): GivingDemoRecord => {
      const entry: GivingDemoRecord = {
        ...input,
        id: `gift-demo-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setGivingRecords((prev) => [entry, ...prev]);
      pushToast('Demo Pledge Recorded', 'No real payment was charged.');
      return entry;
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    setSermons(INITIAL_SERMONS);
    setEvents(INITIAL_EVENTS);
    setMedia(INITIAL_MEDIA);
    setRsvps([]);
    setVisits([]);
    setContacts([]);
    setGivingRecords([]);
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    pushToast('Demo Data Reset', 'Restored original sermons, events, and gallery items.');
  }, [pushToast]);

  return (
    <ChurchContext.Provider
      value={{
        sermons,
        events,
        media,
        rsvps,
        visits,
        contacts,
        givingRecords,
        activeSermon,
        openSermon: setActiveSermon,
        closeSermon: () => setActiveSermon(null),
        activeEvent,
        openEvent: setActiveEvent,
        closeEvent: () => setActiveEvent(null),
        isVisitModalOpen,
        openVisitModal: () => setIsVisitModalOpen(true),
        closeVisitModal: () => setIsVisitModalOpen(false),
        isAdminOpen,
        openAdmin: () => setIsAdminOpen(true),
        closeAdmin: () => setIsAdminOpen(false),
        addSermon,
        deleteSermon,
        addEvent,
        deleteEvent,
        addMedia,
        deleteMedia,
        submitRsvp,
        submitVisit,
        submitContact,
        recordDemoGiving,
        resetDemoData,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </ChurchContext.Provider>
  );
};

export function useChurch(): ChurchContextValue {
  const ctx = useContext(ChurchContext);
  if (!ctx) throw new Error('useChurch must be used within ChurchProvider');
  return ctx;
}
