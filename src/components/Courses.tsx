import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { boom, COURSES, windAngle } from '../lib/chart';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Chart } from './Chart';

interface CoursesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const SAIL_MS = 5200;
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** How far out the boat is, in words: "Just cast off", "1 h 10 min out", "Home again". */
function out(at: number, minutes: number | null): string {
  if (at <= 0.005) return 'On the dock';
  if (at >= 0.995) return 'Home again';
  if (minutes === null) return at < 0.5 ? 'On the way out' : 'On the way home';
  return `${durationLabel(Math.max(5, Math.round((at * minutes) / 5) * 5))} out`;
}

/**
 * The page's signature: a chart (invented, and it says so) with three courses. Choosing one draws it and the boat
 * sails it, her sails set for the wind on every leg. The slider under the chart moves her by hand.
 */
export function Courses({ values, services, business, onBook }: CoursesProps) {
  const list = values['courses.list'].slice(0, COURSES.length);
  const [chosen, setChosen] = useState(0);
  const [at, setAt] = useState(COURSES[0].rest);
  const path = useRef<SVGPathElement>(null);
  const boat = useRef<SVGGElement>(null);
  const main = useRef<SVGPathElement>(null);
  const jib = useRef<SVGPathElement>(null);
  const frame = useRef(0);
  const locale = business?.locale ?? 'en-US';
  const course = COURSES[chosen];
  const item = list[chosen];

  const ready = services.status === 'ready' ? services.data : [];
  const matches = list.map((c) => serviceFor(ready, c.service));
  const service = matches[chosen] ?? null;

  // Put the boat where `at` says, pointing along her course, sails to leeward.
  useEffect(() => {
    const line = path.current;
    if (!line || !boat.current) return;
    const length = line.getTotalLength();
    const s = at * length;
    const p = line.getPointAtLength(s);
    const [a, b] = [line.getPointAtLength(Math.max(0, s - 7)), line.getPointAtLength(Math.min(length, s + 7))];
    const heading = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI;
    const wind = windAngle(heading);
    const side = wind >= 0 ? 1 : -1; // the boom swings to the left when the wind comes from the right
    boat.current.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${heading.toFixed(1)})`);
    main.current?.setAttribute('transform', `translate(0 -4) rotate(${(side * boom(wind)).toFixed(1)}) scale(${-side} 1)`);
    jib.current?.setAttribute('transform', `translate(0 -16) rotate(${(side * (boom(wind) * 0.8 + 8)).toFixed(1)}) scale(${-side} 1)`);
  }, [at, chosen]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const sail = useCallback((index: number) => {
    cancelAnimationFrame(frame.current);
    setChosen(index);
    const { rest } = COURSES[index];
    if (still()) {
      setAt(rest);
      return;
    }
    const from = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - from) / (SAIL_MS * (0.7 + index * 0.25)));
      setAt(ease(t) * rest);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  const move = (value: number) => {
    cancelAnimationFrame(frame.current);
    setAt(value / 1000);
  };

  if (!item) return null;
  const sights = [item.one, item.two, item.three];
  const minutes = service?.durationMinutes ?? null;
  const words = out(at, minutes);

  return (
    <section id="courses" className="courses" aria-labelledby="courses-title">
      <div className="courses__sheet">
        <div className="courses__head">
          <h2 id="courses-title" className="display courses__title">{values['courses.title']}</h2>
          {values['courses.intro'] && <p className="courses__intro">{values['courses.intro']}</p>}
          <fieldset className="courses__pick">
            <legend className="sr-only">Choose a course</legend>
            {list.map((c, i) => (
              <label key={c.service} className="courses__option">
                <input type="radio" name="course" checked={i === chosen} onChange={() => sail(i)} onClick={() => i === chosen && sail(i)} />
                <span className="courses__name">
                  <span>{matches[i]?.name ?? c.service}</span>
                </span>
                {matches[i] && (
                  <span className="courses__length">
                    <span aria-hidden="true">{durationLabel(matches[i].durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(matches[i].durationMinutes)}</span>
                  </span>
                )}
              </label>
            ))}
          </fieldset>
        </div>

        <div className="courses__map">
          <svg className="chart" viewBox="0 0 1440 900" role="img" aria-label="An invented chart of a harbor, an island and open water, with the chosen course drawn on it. Not for navigation.">
            <Chart />
            {COURSES.slice(0, list.length).map(
              (c, i) =>
                i !== chosen && (
                  <g key={c.d} className="chart__other" onClick={() => sail(i)}>
                    <path className="chart__hit" d={c.d} />
                    <path className="chart__faint" d={c.d} />
                  </g>
                ),
            )}
            <path className="chart__sailed" d={course.d} pathLength={1} style={{ strokeDasharray: `${at} 1.1` }} />
            <path key={chosen} className="chart__course" d={course.d} pathLength={1} ref={path} />
            {course.sights.map((t, i) => sights[i] && <Mark key={`${chosen}-${t}`} d={course.d} at={t} label={i + 1} passed={at >= t - 0.004} />)}
            <g ref={boat} className="chart__boat">
              <g className="chart__boat-size">
                <path className="chart__hull" d="M0 -18C4.6 -10 6.2 0 4.4 15.5H-4.4C-6.2 0 -4.6 -10 0 -18Z" />
                <path className="chart__sail" ref={jib} d="M0 0Q6 8 0 14Z" />
                <path className="chart__sail" ref={main} d="M0 0Q7 8 0 20Z" />
              </g>
            </g>
          </svg>
          <p className="courses__caution">Drawn for this page, places invented. Depths in fathoms. Not for navigation.</p>
        </div>

        <div className="courses__helm">
          <span aria-hidden="true">Cast off</span>
          <input type="range" min={0} max={1000} step={5} value={Math.round(at * 1000)} onChange={(e) => move(Number(e.target.value))} aria-label="Move the boat along her course" aria-valuetext={words} style={{ '--at': at } as CSSProperties} />
          <span aria-hidden="true">Home</span>
          <output className="courses__clock" aria-hidden="true">{words}</output>
        </div>

        <div className="courses__tell">
          <div className="courses__told" aria-live="polite">
            {item.text && <p>{item.text}</p>}
          </div>
          <ol className="courses__sights" role="list">
            {sights.map(
              (text, i) =>
                text && (
                  <li key={text} className={at >= course.sights[i] - 0.004 ? 'is-passed' : undefined}>
                    <span aria-hidden="true">{i + 1}</span>
                    {text}
                  </li>
                ),
            )}
          </ol>
          {service && (
            <p className="courses__book">
              <a className="btn btn--deep" href="#book" onClick={bookLink(onBook, service.id)}>
                Book {service.name}
              </a>
              <span>{priceLabel(service, locale)} for the boat</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** A numbered ring on the course, where that sight comes up. */
function Mark({ d, at, label, passed }: { d: string; at: number; label: number; passed: boolean }) {
  const [p, setP] = useState<{ x: number; y: number } | null>(null);
  const measure = useCallback(
    (el: SVGPathElement | null) => {
      if (!el) return;
      const { x, y } = el.getPointAtLength(at * el.getTotalLength());
      setP((was) => (was && was.x === x && was.y === y ? was : { x, y }));
    },
    [at],
  );
  return (
    <g className={`chart__mark${passed ? ' is-passed' : ''}`} aria-hidden="true">
      <path ref={measure} d={d} fill="none" />
      {p && (
        <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
          <g className="chart__mark-size">
            <circle r="10" />
            <text textAnchor="middle" dy="0.35em">{label}</text>
          </g>
        </g>
      )}
    </g>
  );
}
