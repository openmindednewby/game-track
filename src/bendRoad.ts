export interface BendRoadOptions {
  readonly aheadM: number;
  readonly maxSlope: number;
  readonly binM?: number;
}

export interface BendRoad {
  readonly committedM: number;
  advance(distanceM: number, bend: number): void;
  offsetAt(s: number): number;
  bendAt(s: number): number;
}

const clampUnit = (value: number): number => Math.max(-1, Math.min(1, value));

/** A road whose lateral offset is written aheadM in front of the runner and never changes once written. */
export function createBendRoad({ aheadM, maxSlope, binM = 1 }: BendRoadOptions): BendRoad {
  const offsets: number[] = [0];
  const bends: number[] = [];
  let lastOffset = 0;
  return {
    get committedM(): number {
      return bends.length * binM;
    },
    advance(distanceM: number, bend: number): void {
      const share = clampUnit(bend);
      while (bends.length * binM < distanceM + aheadM) {
        lastOffset += share * maxSlope * binM;
        bends.push(share);
        offsets.push(lastOffset);
      }
    },
    offsetAt(s: number): number {
      const bin = Math.max(0, s / binM);
      const i = Math.floor(bin);
      if (i >= bends.length) {return lastOffset;}
      const from = offsets[i] ?? lastOffset;
      const to = offsets[i + 1] ?? lastOffset;
      return from + (to - from) * (bin - i);
    },
    bendAt(s: number): number {
      return bends[Math.floor(s / binM)] ?? 0;
    },
  };
}
