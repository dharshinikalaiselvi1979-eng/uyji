const isValidInput = require("../utils/validate");

test("valid input returns true", () => {
  expect(isValidInput("hello")).toBe(true);
});

test("empty input returns false", () => {
  expect(isValidInput("")).toBe(false);
});