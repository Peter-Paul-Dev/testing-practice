import { analyzeArray } from './analyze-array';

test('average is 3', () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).average).toBe(3);
});

test('lowest value is 1', () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).min).toBe(1);
});

test('highest value is 5', () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).max).toBe(5);
});

test('number of values is 5', () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).length).toBe(5);
});
