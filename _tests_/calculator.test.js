const { divide } = require('../src/calculator');

describe('divide function', () => {
  test('divides two numbers correctly', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('throws error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
  });

  test('throws error for invalid inputs', () => {
    expect(() => divide(10, 'a')).toThrow('Inputs must be numbers');
  });
});
