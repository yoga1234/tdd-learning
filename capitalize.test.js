const capitalize = require("./capitalize");

test("huruf pertama jadi kapital", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("tetap benar jika sudah kapital", () => {
  expect(capitalize("Hello")).toBe("Hello");
});

test("handle string kosong", () => {
  expect(capitalize("")).toBe("");
});

test("hanya huruf pertama yang berubah", () => {
  expect(capitalize("hELLO")).toBe("HELLO");
});
