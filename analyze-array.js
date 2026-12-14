export function analyzeArray(arr) {
  const sortedNumbers = arr.sort((a, b) => a - b);

  return {
    average:
      sortedNumbers.reduce((acc, curr) => acc + curr, 0) / sortedNumbers.length,
  };
}
