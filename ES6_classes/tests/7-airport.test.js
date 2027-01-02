import Airport from '../7-airport';

describe('airport', () => {
  it('stores the name and code', () => {
    expect.assertions(2);
    const airport = new Airport('San Francisco Airport', 'SFO');
    expect(airport._name).toBe('San Francisco Airport');
    expect(airport._code).toBe('SFO');
  });

  it('uses the airport code in toString', () => {
    expect.assertions(1);
    const airport = new Airport('San Francisco Airport', 'SFO');
    expect(airport.toString()).toBe('[object SFO]');
  });

  it('uses the code of each airport', () => {
    expect.assertions(1);
    const airport = new Airport('King Khalid International Airport', 'RUH');
    expect(Object.prototype.toString.call(airport)).toBe('[object RUH]');
  });
});
