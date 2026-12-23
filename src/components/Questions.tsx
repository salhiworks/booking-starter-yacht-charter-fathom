import type { SiteValues } from '../lib/content';

/** Every answer in the open: they are short, and nobody has to press anything to read them. */
export function Questions({ values }: { values: SiteValues }) {
  const list = values['questions.list'];
  if (list.length === 0) return null;
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="display questions__title">{values['questions.title']}</h2>
      <dl className="questions__list">
        {list.map((item) => (
          <div key={item.q}>
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
