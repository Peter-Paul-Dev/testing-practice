import { reverseString } from './reverse-string';

test('hello becomes olleh', () => {
  expect(reverseString('hello')).toMatch('olleh');
});
