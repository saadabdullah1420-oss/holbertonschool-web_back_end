import HolbertonClass from '../8-hbtn_class';

describe('holberton class', () => {
  it.each([
    [12, 'Mezzanine'],
    [0, 'Riyadh'],
    [25, ''],
  ])('stores and converts size %i and location %s', (size, location) => {
    expect.assertions(4);
    const hc = new HolbertonClass(size, location);
    expect(hc._size).toBe(size);
    expect(hc._location).toBe(location);
    expect(Number(hc)).toBe(size);
    expect(String(hc)).toBe(location);
  });
});
