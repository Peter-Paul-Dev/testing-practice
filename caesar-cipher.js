function caesarCipher(str, key) {
  const alphabet = [];

  for (let i = 97; i <= 122; i++) {
    const element = {
      letter: String.fromCharCode(i),
      numericPosition: i - 97,
    };

    alphabet.push(element);
  }

  console.log(alphabet);
}

caesarCipher('xyz', 3);
