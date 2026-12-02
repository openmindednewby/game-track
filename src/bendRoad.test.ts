import { createBendRoad } from './bendRoad';

describe('createBendRoad', () => {
  it('with a bend, writes it aheadM in front and leaves the written part unchanged', () => {
    const road = createBendRoad({ aheadM: 30, maxSlope: 0.5 });
    road.advance(0, 0);
    const before = road.offsetAt(10);

    road.advance(5, 1);

    expect({ under: road.offsetAt(10), ahead: road.bendAt(34), committed: road.committedM }).toEqual({ under: before, ahead: 1, committed: 35 });
  });

  it('with a full bend, moves the offset by maxSlope per metre', () => {
    const road = createBendRoad({ aheadM: 10, maxSlope: 0.5 });

    road.advance(0, 2);

    expect([road.offsetAt(4), road.offsetAt(4.5), road.offsetAt(50), road.offsetAt(-1)]).toEqual([2, 2.25, 5, 0]);
  });

  it('outside the written road, reports a bend of 0', () => {
    const road = createBendRoad({ aheadM: 2, maxSlope: 1, binM: 2 });

    road.advance(0, -1);

    expect([road.bendAt(1), road.bendAt(9)]).toEqual([-1, 0]);
  });
});
