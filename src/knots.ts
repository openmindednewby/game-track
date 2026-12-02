export type Knot = readonly [number, number];

/** The value of piecewise-linear knots [u, value] at u, held past either end (0 with no knots). */
export function knotAt(knots: readonly Knot[], u: number): number {
  const first = knots[0];
  if (first === undefined) {return 0;}
  if (u <= first[0]) {return first[1];}
  let prev = first;
  for (const next of knots.slice(1)) {
    if (u <= next[0]) {return prev[1] + ((next[1] - prev[1]) * (u - prev[0])) / (next[0] - prev[0]);}
    prev = next;
  }
  return prev[1];
}
