const alphabet = [];

function isUpperCase(char) {
  if (char == char.toUpperCase() && char !== char.toLowerCase()) {
    return true;
  } else {
    return false;
  }
}

function isLetter(char) {
  return typeof char === 'string' && /^[a-z]$/i.test(char);
}

for (let i = 97; i <= 122; i++) {
  const element = {
    letter: String.fromCharCode(i),
    numericPosition: i - 97,
  };

  alphabet.push(element);
}

function caesarCipher(str, key) {
  const transcriptedMessage = [];
  const splitMessage = str.split(' ');

  //for each character, search through alphabet to find object with a matching letter
  splitMessage.forEach((word) => {
    const transcriptedWord = [];
    const splitWords = word.split('');
    splitWords.forEach((char) => {
      if (isLetter(char) === true) {
        const matchedObject = alphabet.find(
          (obj) => obj.letter == char.toLowerCase(),
        );

        //after finding the match, add its numericPosition value to the key parameter
        let transcriptedNumericPosition = matchedObject.numericPosition + key;

        //if numericPostion is > 25, subtract 26 from the sum
        if (transcriptedNumericPosition > 25) {
          transcriptedNumericPosition -= 26;
        }

        //use the sum to search for the object whose numericPosition is equal to the sum and return its letter value
        const transcriptedLetter = alphabet.find(
          (obj) => obj.numericPosition == transcriptedNumericPosition,
        ).letter;

        //check if the char is in uppercase. If true, use .toUpperCase() on it
        if (isUpperCase(char) === true) {
          const upperCasedLetter = transcriptedLetter.toUpperCase();
          transcriptedWord.push(upperCasedLetter);
        } else {
          transcriptedWord.push(transcriptedLetter);
        }
      } else {
        transcriptedWord.push(char);
      }
    });
    transcriptedMessage.push(transcriptedWord.join(''));
  });

  return transcriptedMessage.join(' ');
}

console.log(caesarCipher('Hello, World!', 3));
export { caesarCipher };
