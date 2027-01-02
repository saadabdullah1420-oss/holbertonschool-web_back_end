import Car from '../10-car';

class TestCar extends Car {}

describe('car', () => {
  const original = new TestCar('Nissan', 'Turbo', 'Pink');
  const clone = original.cloneCar();

  it('keeps the original attributes', () => {
    expect.assertions(3);
    expect(original._brand).toBe('Nissan');
    expect(original._motor).toBe('Turbo');
    expect(original._color).toBe('Pink');
  });

  it('creates a new instance of the same subclass', () => {
    expect.assertions(2);
    expect(clone).toBeInstanceOf(TestCar);
    expect(clone).not.toBe(original);
  });

  it('leaves the cloned attributes undefined', () => {
    expect.assertions(3);
    expect(clone._brand).toBeUndefined();
    expect(clone._motor).toBeUndefined();
    expect(clone._color).toBeUndefined();
  });
});
