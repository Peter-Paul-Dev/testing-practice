import { caesarCipher } from './caesar-cipher.js';

test('xyz becomes abc', () => {
  expect(caesarCipher('xyz', 3)).toMatch('abc');
});
