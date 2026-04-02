const reverseString = require("./reverseString");

test("membalik string biasa", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("membalik kata lain", () => {
  expect(reverseString("world")).toBe("dlrow");
});

test("handle string kosong", () => {
  expect(reverseString("")).toBe("");
});

test("handle satu huruf", () => {
  expect(reverseString("a")).toBe("a");
});
