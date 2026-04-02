function capitalize(str) {
  if (!str) return ""; //untuk menghandle string kosong

  return str[0].toUpperCase() + str.slice(1);
}

module.exports = capitalize;
