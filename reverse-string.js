export function reverseString(str) {
  const splitString = str.split('');
  const reversedString = splitString.toReversed();
  return reversedString.join('');
}
