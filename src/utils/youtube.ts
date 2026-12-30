export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return 'ysz5S6PUM-U';

  // Already a bare 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').slice(0, 11);
      if (id.length === 11) return id;
    }
    const vParam = url.searchParams.get('v');
    if (vParam && vParam.length >= 11) return vParam.slice(0, 11);

    const segments = url.pathname.split('/').filter(Boolean);
    const embedIdx = segments.findIndex((s) => s === 'embed' || s === 'shorts' || s === 'live');
    if (embedIdx !== -1 && segments[embedIdx + 1]) {
      return segments[embedIdx + 1].slice(0, 11);
    }
  } catch {
    // Fallback regex
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (match?.[1]) return match[1];
  }

  return 'ysz5S6PUM-U';
}

export function getYouTubeEmbedUrl(videoId: string): string {
  const safeId = extractYouTubeId(videoId);
  return `https://www.youtube-nocookie.com/embed/${safeId}?rel=0&modestbranding=1&autoplay=1`;
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  const safeId = extractYouTubeId(videoId);
  return `https://img.youtube.com/vi/${safeId}/hqdefault.jpg`;
}

export function formatChurchDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-KE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatShortDate(isoDate: string): { month: string; day: string; weekday: string } {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { month: 'TBA', day: '--', weekday: '' };
  }
  return {
    month: parsed.toLocaleDateString('en-KE', { month: 'short' }).toUpperCase(),
    day: String(parsed.getDate()).padStart(2, '0'),
    weekday: parsed.toLocaleDateString('en-KE', { weekday: 'short' }),
  };
}

export function downloadMockSermonOutline(sermon: {
  title: string;
  speaker: string;
  series: string;
  scripture: string;
  date: string;
  summary: string;
  keyTakeaways: string[];
  studyNotes: string[];
  reflectionQuestions: string[];
}): void {
  const lines = [
    '====================================================',
    'JEHOVAH NISSI CHURCH — NAIROBI, KENYA',
    'SERMON STUDY GUIDE & OUTLINE (DEMO PREVIEW)',
    '====================================================',
    '',
    `Title:     ${sermon.title}`,
    `Series:    ${sermon.series}`,
    `Speaker:   ${sermon.speaker}`,
    `Scripture: ${sermon.scripture}`,
    `Date:      ${formatChurchDate(sermon.date)}`,
    '',
    'SUMMARY',
    '----------------------------------------------------',
    sermon.summary,
    '',
    'KEY TAKEAWAYS',
    '----------------------------------------------------',
    ...sermon.keyTakeaways.map((item, idx) => `${idx + 1}. ${item}`),
    '',
    'STUDY NOTES',
    '----------------------------------------------------',
    ...sermon.studyNotes.map((note) => `- ${note}`),
    '',
    'SMALL GROUP REFLECTION QUESTIONS',
    '----------------------------------------------------',
    ...sermon.reflectionQuestions.map((q, idx) => `${idx + 1}. ${q}`),
    '',
    '----------------------------------------------------',
    'Note: Demo proposal download generated locally.',
    'On the production site, this button serves the PDF.',
    'www.jehovahnissinairobi.org (placeholder)',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = sermon.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  a.href = url;
  a.download = `JNC-Sermon-Notes-${slug}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
