/**
 * When the sun goes down, worked out here from the date and the dock's position (the NOAA equations, good to about
 * a minute). Nothing is fetched. Times are for a clear, level sea horizon.
 */
export interface Position {
  lat: number;
  lon: number;
}

/** "41.4871, -71.3180" (as copied from a map) → numbers, or null when it can't be read. */
export function parsePosition(text: string): Position | null {
  const m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*[,; ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(text);
  if (!m) return null;
  const [lat, lon] = [Number(m[1]), Number(m[2])];
  return Math.abs(lat) <= 66 && Math.abs(lon) <= 180 ? { lat, lon } : null;
}

/** 41.4871 → "41°29′ N": degrees and whole minutes, as on a chart. */
export function chartDegrees(value: number, axis: 'lat' | 'lon'): string {
  const total = Math.round(Math.abs(value) * 60);
  const side = axis === 'lat' ? (value < 0 ? 'S' : 'N') : value < 0 ? 'W' : 'E';
  return `${Math.floor(total / 60)}°${String(total % 60).padStart(2, '0')}′ ${side}`;
}

const rad = Math.PI / 180;

/** The moment of sunset on a calendar day (YYYY-MM-DD) at a position, or null where the sun does not set. */
export function sunset(date: string, { lat, lon }: Position): Date | null {
  const midnight = Date.parse(`${date}T00:00:00Z`);
  let minutes = 1080 - 4 * lon; // a first guess: six in the evening by the sun
  for (let i = 0; i < 3; i++) {
    const t = ((midnight + minutes * 60000) / 86400000 + 2440587.5 - 2451545) / 36525;
    const l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
    const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
    const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
    const c = Math.sin(m * rad) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(2 * m * rad) * (0.019993 - 0.000101 * t) + Math.sin(3 * m * rad) * 0.000289;
    const omega = (125.04 - 1934.136 * t) * rad;
    const lambda = (l0 + c - 0.00569 - 0.00478 * Math.sin(omega)) * rad;
    const eps = (23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(omega)) * rad;
    const decl = Math.asin(Math.sin(eps) * Math.sin(lambda));
    const y = Math.tan(eps / 2) ** 2;
    const eqTime = (4 / rad) * (y * Math.sin(2 * l0 * rad) - 2 * e * Math.sin(m * rad) + 4 * e * y * Math.sin(m * rad) * Math.cos(2 * l0 * rad) - 0.5 * y * y * Math.sin(4 * l0 * rad) - 1.25 * e * e * Math.sin(2 * m * rad));
    const cosH = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl);
    if (cosH < -1 || cosH > 1) return null;
    minutes = 720 - 4 * lon - eqTime + (4 * Math.acos(cosH)) / rad;
  }
  return new Date(midnight + Math.round(minutes) * 60000);
}

/** Minutes after midnight on the business's own clock. */
export function clockMinutes(moment: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(moment);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get('hour') * 60 + get('minute');
}

/** 979 → "16:19", the shape the engine's clock formatter takes. */
export const asClock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** The half hour to cast off so that the sun goes down about half an hour (15 to 45 minutes) before the sail ends. */
export const castOffFor = (sunsetMinutes: number, lengthMinutes: number) => Math.round((sunsetMinutes + 30 - lengthMinutes) / 30) * 30;

/** Sunset on a day at a position, as minutes after midnight on the business's own clock; null where the sun does not set. */
export function sunsetMinutes(date: string, position: Position, timeZone: string): number | null {
  const moment = sunset(date, position);
  return moment ? clockMinutes(moment, timeZone) : null;
}
