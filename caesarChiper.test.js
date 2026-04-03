const caesarChiper = require("./caesarChiper");

test("geser huruf kecil", () => {
  expect(caesarChiper("abc", 1)).toBe("bcd");
});
test("wrap dari z ke a", () => {
  expect(caesarChiper("xyz", 3)).toBe("abc");
});
test("huruf besar tetap huruf besar", () => {
  expect(caesarChiper("Abc", 1)).toBe("Bcd");
});
test("spasi dan simbol tidak berubah", () => {
  expect(caesarChiper("hello world!", 1)).toBe("ifmmp xpsme!");
});
