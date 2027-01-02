import Currency from '../3-currency';

describe('currency', () => {
  it('stores the code and name', () => {
    expect.assertions(2);
    const dollar = new Currency('$', 'Dollars');
    expect(dollar._code).toBe('$');
    expect(dollar._name).toBe('Dollars');
  });

  it('displays the name followed by the code', () => {
    expect.assertions(1);
    const dollar = new Currency('$', 'Dollars');
    expect(dollar.displayFullCurrency()).toBe('Dollars ($)');
  });

  it('uses the updated code and name', () => {
    expect.assertions(3);
    const currency = new Currency('$', 'Dollars');
    currency.code = 'SAR';
    currency.name = 'Saudi Riyal';
    expect(currency.code).toBe('SAR');
    expect(currency.name).toBe('Saudi Riyal');
    expect(currency.displayFullCurrency()).toBe('Saudi Riyal (SAR)');
  });
});
