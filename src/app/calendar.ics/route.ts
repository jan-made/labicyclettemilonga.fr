import { milongaDates } from '@/app/[lang]/data.ts';
import { defaultLocale } from '@/config/i18n.ts';
import { buildMilongaCalendar } from '@/lib/ical.ts';
import { translator } from '@/lib/i18n-server.ts';

// Built once into out/calendar.ics by the static export.
export const dynamic = 'force-static';

export async function GET() {
  const t = await translator(defaultLocale);

  const calendar = buildMilongaCalendar(
    milongaDates,
    {
      name: t('map.title'),
      summary: t('map.title'),
      description: t('milonga.subtitle'),
      location: [t('venue.address'), t('venue.address2'), t('venue.city')].join(
        ', '
      ),
      url: 'https://labicyclettemilonga.fr/',
    },
    new Date(process.env.BUILD_TIME ?? Date.now())
  );

  return new Response(calendar, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
    },
  });
}
