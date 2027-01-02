import Pricing from '../4-pricing';
import Currency from '../3-currency';

describe('pricing', () => {
  const euro = new Currency('EUR', 'Euro');

  it('stores and displays the price', () => {
    expect.assertions(3);
    const p = new Pricing(100, euro);
    expect(p._amount).toBe(100);
    expect(p._currency).toBe(euro);
    expect(p.displayFullPrice()).toBe('100 Euro (EUR)');
  });

  it('updates the amount and currency', () => {
    expect.assertions(1);
    const p = new Pricing(100, euro);
    p.amount = 50;
    p.currency = new Currency('SAR', 'Saudi Riyal');
    expect(p.displayFullPrice()).toBe('50 Saudi Riyal (SAR)');
  });

  it('converts a price without creating an instance', () => {
    expect.assertions(2);
    expect(Pricing.convertPrice(100, 1.25)).toBe(125);
    expect(Pricing.convertPrice(0, 1.25)).toBe(0);
  });

  it('rejects invalid types', () => {
    expect.assertions(2);
    expect(() => new Pricing('100', euro)).toThrow(TypeError);
    expect(() => new Pricing(100, 'EUR')).toThrow(TypeError);
  });
});
