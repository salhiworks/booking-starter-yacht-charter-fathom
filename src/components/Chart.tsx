import { memo } from 'react';
import { LAND, LEDGE, MOORINGS, SOUNDINGS, TOWN } from '../lib/chart';

const W = 1440;
const H = 900;
const STEP = 30;
const FRAME = 14;

/** The scale along the border: short bars, dark and light in turn. */
const ticks = (length: number, x: boolean, at: number) =>
  Array.from({ length: Math.floor(length / STEP / 2) + 1 }, (_, i) => (x ? `M${i * STEP * 2} ${at}h${STEP}` : `M${at} ${i * STEP * 2}v${STEP}`)).join('');

const GRID = [600, 780, 960, 1140, 1320].map((x) => `M${x} 0V${H}`).join('') + [180, 360, 540, 720].map((y) => `M568 ${y}H${W}`).join('');

const Rose = () => (
  <g className="chart__rose" transform="translate(664 540)">
    <circle r="66" />
    <circle r="52" />
    <path d={Array.from({ length: 72 }, (_, i) => { const a = (i * 5 * Math.PI) / 180; const r = i % 6 === 0 ? 45 : 48.5; return `M${(Math.sin(a) * 52).toFixed(1)} ${(-Math.cos(a) * 52).toFixed(1)}L${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }).join('')} />
    <path d="M0 -40V40M-40 0H40" />
    <path className="chart__north" d="M0 -66L7 -40H-7Z" />
    <text y="-76" textAnchor="middle">N</text>
  </g>
);

/** The parts of the chart that never change. Decoration: the courses are described in words beside it. */
export const Chart = memo(function Chart() {
  const coast = LAND.join('');
  return (
    <g aria-hidden="true">
      <rect className="chart__deep" width={W} height={H} />
      <path className="chart__grid" d={GRID} />
      {/* Water gets paler with depth: the coast drawn again and again, narrower each time. */}
      {[
        [168, 'line'], [165, 'shelf'], [96, 'line'], [93, 'shoal'], [42, 'line'], [39, 'shallow'],
      ].map(([width, tone]) => (
        <path key={width} d={coast} className={`chart__band chart__band--${tone}`} strokeWidth={width} />
      ))}
      {/* The two shores' shallows almost meet here; this closes the gap. */}
      <circle className="chart__gap" cx="1115" cy="299" r="9" />
      <g transform={`translate(${LEDGE[0]} ${LEDGE[1]})`}>
        <ellipse className="chart__ledge chart__ledge--shoal" rx="46" ry="24" transform="rotate(-14)" />
        <ellipse className="chart__ledge" rx="30" ry="14" transform="rotate(-14)" />
        <path className="chart__rocks" d="M-14 0h8m-4 -4v8M2 -5h8m-4 -4v8M8 6h8m-4 -4v8" />
      </g>
      <path d={coast} className="chart__land" />
      <path className="chart__town" d={TOWN.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}Z`).join('')} />
      <path className="chart__wharf" d="M1124 134v26M1140 136v18" />
      {MOORINGS.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} className="chart__moored" cx={x} cy={y} rx="2.4" ry="6" transform={`rotate(40 ${x} ${y})`} />
      ))}
      <g className="chart__light" transform="translate(1071 386)">
        <path d="M0 -11L2.6 -3 11 -3 4.4 2 7 10 0 5 -7 10 -4.4 2 -11 -3 -2.6 -3Z" />
      </g>
      <g className="chart__soundings">
        {SOUNDINGS.map(([x, y, fathoms]) => (
          <text key={`${x}-${y}`} x={x} y={y}>{fathoms}</text>
        ))}
      </g>
      <g className="chart__names">
        <text x="1312" y="258" className="is-land" textAnchor="middle">Mainland</text>
        <text x="909" y="378" className="is-land" textAnchor="middle">Gull</text>
        <text x="909" y="378" dy="1.15em" className="is-land" textAnchor="middle">Island</text>
        <text x="1032" y="484" textAnchor="middle">Lantern Rock</text>
        <text x="862" y="160" className="chart__narrows" textAnchor="middle">The Narrows</text>
        <text x="1090" y="762" textAnchor="middle">Outer Ledge</text>
        <text x="790" y="808" className="is-land">The Point</text>
      </g>
      <Rose />
      <g className="chart__wind" transform="translate(612 212)">
        <path d="M-26 26L24 -24M24 -24V-6M24 -24H6M-26 26l-4 -12M-26 26l12 4M-18 18l-4 -12M-18 18l12 4" />
        <text x="2" y="52" textAnchor="middle">Wind</text>
      </g>
      <rect className="chart__frame" x={FRAME} y={FRAME} width={W - FRAME * 2} height={H - FRAME * 2} />
      <path className="chart__scale" d={ticks(W, true, FRAME / 2) + ticks(W, true, H - FRAME / 2) + ticks(H, false, FRAME / 2) + ticks(H, false, W - FRAME / 2)} />
      <rect className="chart__edge" x="0.75" y="0.75" width={W - 1.5} height={H - 1.5} />
    </g>
  );
});
