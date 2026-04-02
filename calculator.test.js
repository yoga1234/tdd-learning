const { add, subtract, divide, multiply } = require("./calculator");

// testing untuk add
test("pertambahan negatif dan negatif", () => {
  expect(add(-2, -2)).toBe(-4);
});
test("pertambahan negatif dan positif", () => {
  expect(add(-2, 2)).toBe(0);
});
test("pertambahan biasa", () => {
  expect(add(2, 2)).toBe(4);
});
test("pertambahan dengan 0", () => {
  expect(add(0, 2)).toBe(2);
});
test("pertambahan dengan angka desimal", () => {
  expect(add(0.5, 2)).toBe(2.5);
});
test("jika input string, hasilnya NaN", () => {
  expect(add("a", 2)).toBeNaN();
});
test("jika tidak ada parameter", () => {
  expect(add(2)).toBeNaN();
});
test("jika tidak ada parameter", () => {
  expect(add()).toBeNaN();
});

// testing untuk subtract
test("jika pengurangan normal", () => {
  expect(subtract(2, 2)).toBe(0);
});
test("jika angka negatif", () => {
  expect(subtract(2, -2)).toBe(4);
});
test("jika angka 0", () => {
  expect(subtract(2, 0)).toBe(2);
});
test("jika angka desimal", () => {
  expect(subtract(2, 0.5)).toBe(1.5);
});
test("jika input invalid", () => {
  expect(subtract("a", 2)).toBeNaN();
});
test("jika input ada yang kosong", () => {
  expect(subtract()).toBeNaN();
});

// testing untuk divide
test("angka normal", () => {
  expect(divide(4, 2)).toBe(2);
});
test("angka negatif", () => {
  expect(divide(6, -2)).toBe(-3);
});
test("angka 0", () => {
  expect(divide(6, 0)).toBe(Infinity);
});
test("angka desimal", () => {
  expect(divide(10, 2.5)).toBe(4);
});
test("angka tidak valid", () => {
  expect(divide("a", 2)).toBeNaN();
});
test("jumlah parameter tidak sesuai", () => {
  expect(divide()).toBeNaN();
});

// testing untuk multiply
test("kasus normal", () => {
  expect(multiply(2, 2)).toBe(4);
});
test("angka negatif", () => {
  expect(multiply(2, -2)).toBe(-4);
});
test("angka 0", () => {
  expect(multiply(2, 0)).toBe(0);
});
test("angka desimal", () => {
  expect(multiply(2, 2.5)).toBe(5);
});
test("angka tidak valid", () => {
  expect(multiply("a", 2)).toBeNaN();
});
test("parameter tidak lengkap", () => {
  expect(multiply()).toBeNaN();
});
