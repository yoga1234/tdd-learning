function caesarChiper(str, shift) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    // cek huruf besar
    if (char >= "A" && char <= "Z") {
      let code = char.charCodeAt(0) - 65;
      code = (code + shift) % 26;
      result += String.fromCharCode(code + 65);
    }
    // cek huruf kecil
    else if (char >= "a" && char <= "z") {
      let code = char.charCodeAt(0) - 97;
      code = (code + shift) % 26;
      result += String.fromCharCode(code + 97);
    } else {
      result += char;
    }
  }
  return result;
}

module.exports = caesarChiper;
