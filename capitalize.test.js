import { capitalize } from './capitalize';

test('hello becomes Hello', () => {
  expect(capitalize('hello')).toMatch('Hello');
});

test('hello world becomes Hello World', () => {
  expect(capitalize('hello world')).toMatch('Hello world');
});
