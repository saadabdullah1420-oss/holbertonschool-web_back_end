import students, { HolbertonClass, StudentHolberton } from '../9-hoisting';

describe('hoisting', () => {
  it('lists the five students in order', () => {
    expect.assertions(1);
    expect(students.map((student) => student.fullStudentDescription)).toStrictEqual([
      'Guillaume Salva - 2020 - San Francisco',
      'John Doe - 2020 - San Francisco',
      'Albert Clinton - 2019 - San Francisco',
      'Donald Bush - 2019 - San Francisco',
      'Jason Sandler - 2019 - San Francisco',
    ]);
  });

  it('links a new student to the correct class', () => {
    expect.assertions(3);
    const group = new HolbertonClass(2027, 'Riyadh');
    const student = new StudentHolberton('Ali', 'Ahmed', group);
    expect(student.fullName).toBe('Ali Ahmed');
    expect(student.holbertonClass).toBe(group);
    expect(student.fullStudentDescription).toBe('Ali Ahmed - 2027 - Riyadh');
  });
});
