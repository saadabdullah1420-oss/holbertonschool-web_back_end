import Building from '../5-building';
import SkyHighBuilding from '../6-sky_high';

describe('sky high building', () => {
  it('inherits the area from Building', () => {
    expect.assertions(3);
    const building = new SkyHighBuilding(140, 60);
    expect(building).toBeInstanceOf(Building);
    expect(building._sqft).toBe(140);
    expect(building.sqft).toBe(140);
  });

  it('stores and returns the floor count', () => {
    expect.assertions(2);
    const building = new SkyHighBuilding(140, 60);
    expect(building._floors).toBe(60);
    expect(building.floors).toBe(60);
  });

  it.each([60, 12])('uses %i floors in the warning', (floors) => {
    expect.assertions(1);
    const building = new SkyHighBuilding(140, floors);
    expect(building.evacuationWarningMessage()).toBe(`Evacuate slowly the ${floors} floors`);
  });
});
