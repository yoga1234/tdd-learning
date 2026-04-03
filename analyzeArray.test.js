const analyzeArray = require("./analyzeArray");

test("mengembalikan object dengan average, min , max, length", () => {
  expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
    average: 3,
    min: 1,
    max: 5,
    length: 5,
  });
});

test("bisa handle angka negatif", () => {
  expect(analyzeArray([-1, -5, 0, 5])).toEqual({
    average: -0.25,
    min: -5,
    max: 5,
    length: 4,
  });
});

test("array dengan satu element", () => {
  expect(analyzeArray([10])).toEqual({
    average: 10,
    min: 10,
    max: 10,
    length: 1,
  });
});

test("error jika array kosong", () => {
  expect(() => analyzeArray([])).toThrow();
});

test("error jika bukan array", () => {
  expect(() => analyzeArray("abc")).toThrow();
});

test("error jika elemen bukan angka", () => {
  expect(() => analyzeArray([1, "a", 3])).toThrow();
});
