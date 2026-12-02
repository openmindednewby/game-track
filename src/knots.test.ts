import { knotAt } from './knots';

describe('knotAt', () => {
  const knots = [[0, 0], [10, 1], [20, -1]] as const;

  it('with no knots, returns 0', () => {
    expect(knotAt([], 5)).toBe(0);
  });

  it('before the first knot, holds the first value', () => {
    expect(knotAt(knots, -3)).toBe(0);
  });

  it('between two knots, interpolates linearly', () => {
    expect(knotAt(knots, 15)).toBeCloseTo(0);
  });

  it('past the last knot, holds the last value', () => {
    expect(knotAt(knots, 99)).toBe(-1);
  });
});
