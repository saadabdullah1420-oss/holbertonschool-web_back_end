import HolbertonCourse from '../2-hbtn_course';

describe('course properties', () => {
  it('reads and updates all three properties', () => {
    expect.assertions(3);
    const course = new HolbertonCourse('ES6', 1, ['Bob']);
    course.name = 'Python 101';
    course.length = 2;
    course.students = ['Jane'];
    expect(course.name).toBe('Python 101');
    expect(course).toHaveLength(2);
    expect(course.students).toStrictEqual(['Jane']);
  });

  it.each([
    ['name', 12],
    ['length', '1'],
    ['students', 'Bob'],
    ['students', ['Bob', 12]],
  ])('rejects invalid %s value %j', (key, value) => {
    expect.assertions(3);
    const course = new HolbertonCourse('ES6', 1, ['Bob']);
    const before = course[key];
    const data = { name: 'ES6', length: 1, students: [] };
    data[key] = value;
    expect(() => new HolbertonCourse(data.name, data.length, data.students)).toThrow(TypeError);
    expect(() => { course[key] = value; }).toThrow(TypeError);
    expect(course[key]).toBe(before);
  });
});
