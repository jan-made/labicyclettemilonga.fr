import type { MilongaDate } from '@/app/[lang]/data.ts';

// How many past milongas the feed keeps before the upcoming ones.
const pastMilongaCount = 4;

const timeZone = 'Europe/Paris';

const vTimeZone = [
  'BEGIN:VTIMEZONE',
  `TZID:${timeZone}`,
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:+0100',
  'TZOFFSETTO:+0200',
  'TZNAME:CEST',
  'DTSTART:19700329T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0200',
  'TZOFFSETTO:+0100',
  'TZNAME:CET',
  'DTSTART:19701025T030000',
  'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
];

export interface MilongaCalendarTexts {
  name: string;
  summary: string;
  description: string;
  location: string;
  url: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

// data.ts holds Toulouse wall-clock times built with `new Date(y, m, d, h, mi)`.
// The local getters return those numbers in any build time zone, so the feed
// writes them with TZID=Europe/Paris instead of converting them to UTC.
const wallClock = (date: Date) =>
  `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
  `T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;

const utc = (date: Date) =>
  date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

const escapeText = (value: string) =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');

const encoder = new TextEncoder();

// RFC 5545 limits content lines to 75 octets; longer lines continue on the
// next line after a single space.
function foldLine(line: string): string {
  const parts: string[] = [];
  let current = '';
  let currentOctets = 0;

  for (const char of line) {
    const octets = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (currentOctets + octets > limit) {
      parts.push(current);
      current = '';
      currentOctets = 0;
    }
    current += char;
    currentOctets += octets;
  }
  parts.push(current);

  return parts.join('\r\n ');
}

/**
 * Selects the last past milongas and every upcoming one. `dates` must be in
 * chronological order, as in data.ts.
 */
function selectFeedMilongas(dates: MilongaDate[], now: Date): MilongaDate[] {
  const past = dates.filter((x) => x.ends <= now);
  const upcoming = dates.filter((x) => x.ends > now);

  return [...past.slice(-pastMilongaCount), ...upcoming];
}

export function buildMilongaCalendar(
  dates: MilongaDate[],
  texts: MilongaCalendarTexts,
  now: Date
): string {
  const host = new URL(texts.url).host;

  const events = selectFeedMilongas(dates, now).flatMap((milonga) => [
    'BEGIN:VEVENT',
    // One milonga per day: the UID stays the same when its hours change.
    `UID:milonga-${wallClock(milonga.starts).slice(0, 8)}@${host}`,
    `DTSTAMP:${utc(now)}`,
    `DTSTART;TZID=${timeZone}:${wallClock(milonga.starts)}`,
    `DTEND;TZID=${timeZone}:${wallClock(milonga.ends)}`,
    `SUMMARY:${escapeText(texts.summary)}`,
    `DESCRIPTION:${escapeText(texts.description)}`,
    `LOCATION:${escapeText(texts.location)}`,
    `URL:${texts.url}`,
    'END:VEVENT',
  ]);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${host}//Milonga calendar//FR`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(texts.name)}`,
    `X-WR-TIMEZONE:${timeZone}`,
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...vTimeZone,
    ...events,
    'END:VCALENDAR',
  ];

  return lines.map(foldLine).join('\r\n') + '\r\n';
}
