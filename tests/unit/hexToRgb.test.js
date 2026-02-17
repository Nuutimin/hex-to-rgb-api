const hexToRgb = require("../../hexToRgb");

test("muuntaa #ff00aa oikein", () => {
  expect(hexToRgb("#ff00aa")).toEqual({ r: 255, g: 0, b: 170 });
});

test("muuntaa lyhyen #0f0 muodon oikein", () => {
  expect(hexToRgb("#0f0")).toEqual({ r: 0, g: 255, b: 0 });
});

test("heittää virheen väärästä arvosta", () => {
  expect(() => hexToRgb("#zzzzzz")).toThrow("Invalid hex color");
});