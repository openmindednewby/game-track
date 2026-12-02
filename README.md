# @dloizides/game-track

Pure track math for runner games.

- `knotAt(knots, u)`: piecewise-linear knots, held past either end.
- `createBendRoad({ aheadM, maxSlope, binM })`: a road whose lateral offset is written `aheadM` ahead of the runner from a bend in -1..1; written road never changes.
