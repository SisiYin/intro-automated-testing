import { divide } from "../src/calculator.js";

describe("divide", () => {
  // ✅ positive test
  it("divides two valid numbers", () => {
    expect(divide(6, 2)).toBe(3);
  });

  // ❌ negative tests
  it("throws TypeError if a is not a number", () => {
    expect(() => divide("6", 2)).toThrow(TypeError);
    expect(() => divide("6", 2)).toThrow("Both arguments must be numbers");
  });

  it("throws TypeError if b is not a number", () => {
    expect(() => divide(6, "2")).toThrow(TypeError);
    expect(() => divide(6, "2")).toThrow("Both arguments must be numbers");
  });

  it("throws TypeError if a is NaN", () => {
    expect(() => divide(NaN, 2)).toThrow(TypeError);
    expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
  });

  it("throws RangeError when dividing by zero", () => {
    expect(() => divide(6, 0)).toThrow(RangeError);
    expect(() => divide(6, 0)).toThrow("Division by zero is not allowed");
  });
});
