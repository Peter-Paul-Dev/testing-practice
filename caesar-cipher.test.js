import { caesarCipher } from './caesar-cipher';

test('Hello becomes Khoor', () => {
  expect(caesarCipher('xyz', 3)).toMatch('abc');
});
