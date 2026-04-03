// contoh array yang diterima adalah seperti
// [1,8,3,4,2,6]

function analyzeArray(arr) {
  // cek apakah input adalah sebuah array/array tidak boleh kosong
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Input harus array dan tidak boleh kosong");
  }

  const length = arr.length;

  let sum = 0;
  let min = arr[0];
  let max = arr[0];

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];

    if (typeof num !== "number") {
      throw new Error("Semua elemen harus angka");
    }

    sum += num;

    if (num < min) min = num;
    if (num > max) max = num;
  }

  const average = sum / length;

  return {
    average,
    min,
    max,
    length,
  };
}

module.exports = analyzeArray;
