/**
 * The chart's geometry: an invented harbor, one island, a few rocks and three courses, in the drawing's own units
 * (1440 × 900; the map proper is the right-hand square, so phones can show that part alone). Up is north.
 *
 * The courses are drawn the way a sloop has to sail them in a southwest wind: straight upwind is impossible, so
 * the way out is a staircase of tacks, and the way home is reached with the wind on the side or behind.
 */
export type Point = readonly [number, number];

export const WIND_FROM = 225; // degrees: southwest

/** A small repeatable random number, so the coast is the same on every visit. */
function dice(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647 - 0.5;
  };
}

/** A coast: each stretch is broken again and again, a little to one side, the way rock is. */
function rough(points: readonly Point[], seed: number, closed: boolean, depth = 3, amount = 0.2): string {
  const next = dice(seed);
  let line: Point[] = closed ? [...points, points[0]] : [...points];
  for (let i = 0; i < depth; i++) {
    line = line.flatMap(([x, y], n): Point[] => {
      const to = line[n + 1];
      if (!to) return [[x, y]];
      const off = next() * amount;
      return [[x, y], [(x + to[0]) / 2 + (to[1] - y) * off, (y + to[1]) / 2 - (to[0] - x) * off]];
    });
  }
  return `M${line.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${closed ? 'Z' : ''}`;
}

/** A smooth line through points (for courses that curve). */
function smooth(points: readonly Point[]): string {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`;
  }
  return d;
}

/** Straight legs with small rounded turns (for tacks). */
function legs(points: readonly Point[], radius = 16): string {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [p, q, r] = [points[i - 1], points[i], points[i + 1]];
    const toward = ([x, y]: Point): Point => {
      const length = Math.hypot(x - q[0], y - q[1]);
      const k = Math.min(radius, length / 2) / length;
      return [q[0] + (x - q[0]) * k, q[1] + (y - q[1]) * k];
    };
    const [a, b] = [toward(p), toward(r)];
    d += `L${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${q[0]} ${q[1]} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  const end = points[points.length - 1];
  return `${d}L${end[0]} ${end[1]}`;
}

export const LAND: readonly string[] = [
  // The mainland, with the harbor cut into it
  rough([[646, -40], [664, 34], [722, 88], [798, 104], [862, 96], [918, 128], [952, 168], [1004, 196], [1030, 246], [1056, 238], [1062, 196], [1082, 158], [1124, 138], [1176, 146], [1212, 190], [1222, 246], [1200, 296], [1214, 346], [1262, 384], [1306, 446], [1334, 528], [1328, 604], [1362, 684], [1402, 742], [1500, 790], [1500, -40]], 77, true),
  // Gull Island
  rough([[906, 262], [952, 278], [986, 322], [990, 372], [964, 420], [972, 468], [936, 510], [884, 514], [848, 474], [852, 424], [824, 378], [832, 318], [866, 278]], 1234, true),
  // The Point
  rough([[718, 778], [748, 792], [752, 834], [722, 872], [676, 866], [656, 828], [676, 792]], 905, true),
  // Lantern Rock
  rough([[1064, 378], [1078, 374], [1086, 386], [1078, 398], [1062, 396], [1056, 387]], 42, true, 2),
];

/** A shoal with rocks that show at low water. */
export const LEDGE: Point = [1090, 712];

export const TOWN: readonly (readonly [number, number, number, number])[] = [
  [1094, 118, 12, 9], [1112, 108, 9, 12], [1130, 112, 14, 9], [1152, 116, 10, 10], [1100, 98, 10, 8], [1122, 90, 12, 8], [1144, 94, 9, 11], [1164, 100, 13, 8], [1182, 118, 9, 12], [1196, 134, 12, 9], [1178, 88, 10, 9], [1206, 112, 9, 9], [1220, 150, 9, 11], [1232, 132, 11, 8], [1138, 74, 11, 9], [1160, 78, 8, 8], [1236, 176, 10, 9],
];

/** Moored boats inside the harbor. */
export const MOORINGS: readonly Point[] = [[1096, 196], [1110, 214], [1090, 226], [1166, 192], [1182, 212], [1168, 232], [1190, 238], [1180, 262]];

/** Depths in fathoms, set where the water is open. */
export const SOUNDINGS: readonly (readonly [number, number, number])[] = [
  [620, 120, 5], [700, 190, 6], [772, 198, 5], [866, 190, 3], [640, 390, 11], [744, 250, 9], [744, 366, 7], [738, 484, 9], [600, 690, 15], [716, 700, 7], [800, 640, 11], [850, 580, 7], [900, 690, 13], [1000, 316, 4], [1190, 424, 5], [1210, 470, 6], [1250, 560, 7], [1060, 656, 9], [1190, 660, 9], [1070, 826, 15], [910, 826, 16], [1306, 792, 9], [1300, 730, 6], [990, 812, 13], [620, 850, 5],
];

export interface Course {
  d: string;
  /** Where along the course (0–1) each of its three sights comes up. */
  sights: readonly [number, number, number];
  /** Where she waits after sailing it for you: clear of the numbers. */
  rest: number;
}

/**
 * In the order of the owner's list: around the harbor, around the island, out to open water. With the wind in the
 * southwest she can point no higher than south on one tack and west on the other, so each corner between those two is
 * a tack; the ways home are reaches and runs.
 */
export const COURSES: readonly Course[] = [
  {
    // South on one tack, west under Lantern Rock on the other, then home with the wind behind her.
    d: legs([[1132, 158], [1138, 290], [1132, 444], [1034, 436], [1026, 372], [1062, 322], [1116, 266], [1124, 158]], 24),
    sights: [0.13, 0.4, 0.71],
    rest: 0.5,
  },
  {
    // South to the mouth, west through the Narrows, tack, and all the way around the island.
    d: `${legs([[1132, 158], [1126, 292], [1048, 284], [1000, 246], [936, 222], [794, 216], [790, 330], [790, 420]], 22)}${smooth([[790, 420], [808, 494], [846, 548], [912, 568], [996, 556], [1078, 512], [1134, 438], [1148, 344], [1142, 250], [1134, 158]]).replace(/^M[\d.]+ [\d.]+/, '')}`,
    sights: [0.26, 0.5, 0.8],
    rest: 0.6,
  },
  {
    // Out in tacks: south and west in turn. Lunch under the Point. East with the wind behind the shoulder, then home.
    d: legs([[1132, 158], [1128, 300], [1152, 606], [950, 588], [964, 752], [790, 737], [1292, 834], [1152, 330], [1134, 158]], 20),
    sights: [0.34, 0.452, 0.82],
    rest: 0.6,
  },
];

/** Degrees the boom is let out, from the angle between the boat's head and the wind. Never closer than 6. */
export const boom = (angle: number) => Math.min(78, Math.max(6, (Math.abs(angle) - 35) * 0.55 + 8));

/** The wind's angle on the bow, −180…180: positive when it comes over the right-hand side. */
export const windAngle = (heading: number) => ((WIND_FROM - heading + 540) % 360) - 180;
