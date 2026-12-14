export function analyzeArray(arr) {
  const sortedNumbers = arr.sort((a, b) => a - b);

  return {
    average:
      sortedNumbers.reduce((acc, curr) => acc + curr, 0) / sortedNumbers.length,
    min: sortedNumbers[0],
    max: sortedNumbers.at(-1),
    length: sortedNumbers.length,
  };
}
