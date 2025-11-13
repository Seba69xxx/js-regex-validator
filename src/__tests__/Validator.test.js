import Validator from '../Validator';

describe('Validator', () => {
  test('should validate a correct username', () => {
    expect(Validator.validateUsername('Seba-69_xxx')).toBe(true);
  });

  test.each([
    ['Seba@xxx'],
    ['Себа'],
    ['-Seba'],
    ['_Seba'],
    ['1Seba'],
    ['Seba-'],
    ['Seba_'],
    ['Seba1'],
    ['Seba1234xxx'],
  ])('should not validate username %s', (username) => {
    expect(Validator.validateUsername(username)).toBe(false);
  });
});
