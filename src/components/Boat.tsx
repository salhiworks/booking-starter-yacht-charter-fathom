import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** Our own picture's measurements, in % of its width and height, so each note's line ends on the right part of her. */
const OWN_PICTURE = '/photos/sloop-1400.webp';
const PARTS = [
  { at: [66.5, 69.2], from: [79, 44], side: 'right' },
  { at: [45.9, 41.3], from: [32, 41.3], side: 'left' },
  { at: [43.2, 74.6], from: [32, 60], side: 'left' },
  { at: [61.4, 75.6], from: [79, 30], side: 'right' },
  { at: [68.3, 76.4], from: [79, 56.5], side: 'right' },
  { at: [72.4, 74.4], from: [79, 68], side: 'right' },
] as const;

/**
 * The boat from the side, as wide as the screen, with six notes on thin lines (computers) or numbered under the
 * picture (phones). With an owner's own picture the lines would point at nothing, so the notes become a plain list.
 */
export function Boat({ values }: { values: SiteValues }) {
  const photo = values['boat.photo'];
  const own = photo?.src === OWN_PICTURE;
  const notes = values['boat.notes'];
  return (
    <section id="boat" className={`boat${own ? ' boat--drawn' : ''}`} aria-labelledby="boat-title">
      <div className="boat__stage">
        <div className="boat__picture">
          {photo && <Photo image={photo} className="boat__photo" sizes="(max-width: 767px) 230vw, 100vw" />}
          {own && (
            <svg className="boat__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {PARTS.slice(0, notes.length).map(({ at, from }) => (
                <path key={`${at[0]}`} d={`M${from[0]} ${from[1]}H${at[0]}V${at[1]}`} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
          )}
          {own &&
            PARTS.slice(0, notes.length).map(({ at }, i) => (
              <span key={at[0]} className="boat__dot" style={{ left: `${at[0]}%`, top: `${at[1]}%` }} aria-hidden="true">
                {i + 1}
              </span>
            ))}
        </div>
        <div className="boat__words">
          <h2 id="boat-title" className="display boat__title">{values['boat.title']}</h2>
          {values['boat.intro'] && <p className="boat__intro">{values['boat.intro']}</p>}
        </div>
        <ol className="boat__notes" role="list">
          {notes.map((note, i) => {
            const part = own ? PARTS[i] : undefined;
            return (
              <li key={note.name} className={part ? `boat__note boat__note--${part.side}` : 'boat__note'} style={part ? { '--x': `${part.from[0]}%`, '--y': `${part.from[1]}%` } as CSSProperties : undefined}>
                <strong>{note.name}</strong>
                {note.text && <span>{note.text}</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
