import ClassRoom from '../0-classroom';
import initializeRooms from '../1-make_classrooms';

describe('initializeRooms', () => {
  it('creates three classrooms in order', () => {
    expect.assertions(2);
    const rooms = initializeRooms();
    expect(rooms.every((room) => room instanceof ClassRoom)).toBe(true);
    expect(rooms.map((room) => room._maxStudentsSize)).toStrictEqual([19, 20, 34]);
  });
});
