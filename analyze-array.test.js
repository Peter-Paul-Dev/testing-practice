import { analyzeArray } from './analyze-array';

test('average is 3', () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).average).toBe(3);
});
