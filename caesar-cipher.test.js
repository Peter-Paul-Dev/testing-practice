import { caesarCipher } from './caesar-cipher.js';

test('xyz becomes abc', () => {
  expect(caesarCipher('xyz', 3)).toMatch('abc');
});

test('Hello becomes Khoor', () => {
  expect(caesarCipher('Hello', 3)).toMatch('Khoor');
});

test('Hello! becomes Khoor!', () => {
  expect(caesarCipher('Hello!', 3)).toMatch('Khoor!');
});

test('Hello, World! becomes Khoor, Zruog!', () => {
  expect(caesarCipher('Hello, World!', 3)).toMatch('Khoor, Zruog!');
});
