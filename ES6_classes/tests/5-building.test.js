import Building from '../5-building';

describe('building', () => {
  it('stores and returns the area', () => {
    expect.assertions(2);
    const b = new Building(100);
    expect(b._sqft).toBe(100);
    expect(b.sqft).toBe(100);
  });

  it('rejects a subclass without the warning method', () => {
    expect.assertions(1);
    class TestBuilding extends Building {}
    expect(() => new TestBuilding(200)).toThrow(
      'Class extending Building must override evacuationWarningMessage',
    );
  });

  it('accepts a subclass with the warning method', () => {
    expect.assertions(1);
    class Office extends Building {
      evacuationWarningMessage() {
        return `Evacuate the ${this.sqft} sq ft office`;
      }
    }

    const office = new Office(300);
    expect(office.evacuationWarningMessage()).toBe('Evacuate the 300 sq ft office');
  });
});
