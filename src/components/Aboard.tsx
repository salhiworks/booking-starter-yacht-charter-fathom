import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

const TEAK = { src: '/photos/teak-1500.webp', alt: '', width: 1800, height: 877 };
const COIL = { src: '/photos/coil-800.webp', alt: '', width: 1000, height: 1000 };

/**
 * What to bring and what to leave, written on the deck itself: every line sits on its own plank. The picture is
 * exactly ten planks high, so the row height (--plank in site.css) and the seams always agree.
 */
export function Aboard({ values }: { values: SiteValues }) {
  const lists = [
    { title: values['aboard.bring.title'], items: values['aboard.bring'] },
    { title: values['aboard.leave.title'], items: values['aboard.leave'] },
  ].filter((l) => l.items.length > 0);
  return (
    <section id="aboard" className="aboard" aria-labelledby="aboard-title">
      <div className="aboard__deck">
        {[0, 1, 2].map((i) => (
          <Photo key={i} image={TEAK} sizes="(max-width: 899px) 1150px, 104vw" />
        ))}
      </div>
      <h2 id="aboard-title" className="display aboard__title">{values['aboard.title']}</h2>
      {lists.map((l) => (
        <div key={l.title} className="aboard__list">
          <h3>{l.title}</h3>
          <ul role="list">
            {l.items.map((item) => (
              <li key={item.text}>{item.text}</li>
            ))}
          </ul>
        </div>
      ))}
      <Photo image={COIL} className="aboard__coil" sizes="(max-width: 899px) 330px, 36vw" />
    </section>
  );
}
