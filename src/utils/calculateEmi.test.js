import { describe, it, expect } from "vitest";
import { calculateEmi } from "./calculateEmi";

describe("calculateEmi", () => {

  it("should calculate EMI correctly for normal interest rate", () => {
    const result = calculateEmi(100000, 12, 12);

    expect(result.emi).toBeCloseTo(8884.88, 2);
    expect(result.totalInterest).toBeCloseTo(6618.55, 2);
  });

  it("should calculate EMI correctly for zero interest", () => {
    const result = calculateEmi(120000, 0, 12);

    expect(result.emi).toBe(10000);
    expect(result.totalInterest).toBe(0);
  });

  it("should handle very small interest rates", () => {
    const result = calculateEmi(100000, 0.01, 12);

    expect(Number.isFinite(result.emi)).toBe(true);
    expect(Number.isFinite(result.totalInterest)).toBe(true);
  });

  it("should throw an error for invalid inputs", () => {
    expect(() => calculateEmi(-100000, 12, 12)).toThrow();

    expect(() => calculateEmi(100000, -5, 12)).toThrow();

    expect(() => calculateEmi(100000, 12, 0)).toThrow();
  });

});
