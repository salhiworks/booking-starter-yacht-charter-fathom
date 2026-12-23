import { addDays, formatClockTime, todayInTimeZone, weekdayOf } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { asClock, castOffFor, parsePosition, sunsetMinutes } from '../lib/sun';
import { SITE } from '../site.config';
import { Photo } from './Photo';

interface SunsetProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The next Saturdays, a week or more apart, as far ahead as the calendar is open. */
function days(today: string, ahead: number): string[] {
  const toSaturday = (6 - (weekdayOf(today) % 7) + 7) % 7;
  const first = toSaturday < 2 ? toSaturday + 7 : toSaturday;
  const step = Math.max(7, Math.floor((ahead - first) / 4 / 7) * 7);
  return Array.from({ length: 5 }, (_, i) => first + i * step).filter((n) => n <= ahead).map((n) => addDays(today, n));
}

/**
 * Today's sunset in the heading, and a small timetable: for the coming weeks, when the sun sets and when to cast
 * off so that it does so half an hour before the sail ends. Worked out from the dock's position and the engine's
 * own length for the sail; without a position or the service, the parts that can't be true are left out.
 */
export function Sunset({ values, services, business, onBook }: SunsetProps) {
  const photo = values['sunset.photo'];
  const position = parsePosition(values['boat.position']);
  const timeZone = business?.timezone ?? SITE.timezone;
  const locale = business?.locale ?? 'en-US';
  const service = services.status === 'ready' ? serviceFor(services.data, values['sunset.service']) : null;
  const today = todayInTimeZone(timeZone);
  const clock = (minutes: number) => formatClockTime(asClock(minutes), locale);
  const now = position ? sunsetMinutes(today, position, timeZone) : null;
  if (!position || now === null) return null;

  const title = values['sunset.title'].includes('{time}') ? values['sunset.title'].replace('{time}', clock(now).replace(' ', '\u00a0')) : values['sunset.title'];
  const rows = service
    ? days(today, business?.policies.maxAdvanceDays ?? 60).flatMap((date) => {
        const sun = sunsetMinutes(date, position, timeZone);
        return sun === null ? [] : [{ date, sun, off: castOffFor(sun, service.durationMinutes) }];
      })
    : [];
  const label = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

  return (
    <section id="sunset" className="sunset" aria-labelledby="sunset-title">
      {photo && <Photo image={photo} className="sunset__photo" sizes="(max-width: 767px) 260vw, max(100vw, 1500px)" />}
      <h2 id="sunset-title" className="display sunset__title">{title}</h2>
      {service && rows.length > 0 && (
        <div className="sunset__plan">
          <div className="sunset__say">
            {values['sunset.text'] && <p>{values['sunset.text']}</p>}
            <a className="btn" href="#book" onClick={bookLink(onBook, service.id)}>
              Book {service.name}
            </a>
          </div>
          <table className="sunset__table">
            <caption className="sr-only">When to cast off for a {service.name} in the coming weeks</caption>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Cast off</th>
                <th scope="col">Sun sets</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.date}>
                  <th scope="row">{label.format(new Date(`${r.date}T12:00:00Z`))}</th>
                  <td>{clock(r.off)}</td>
                  <td>{clock(r.sun)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
