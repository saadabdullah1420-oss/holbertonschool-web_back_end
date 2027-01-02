import ClassRoom from '../0-classroom';

describe('classroom capacity', () => {
  it.each([10, 0, 25])('stores a capacity of %i', (size) => {
    expect.assertions(1);
    const room = new ClassRoom(size);
    expect(room._maxStudentsSize).toBe(size);
  });
});
