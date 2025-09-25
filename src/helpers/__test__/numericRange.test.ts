import numericRange from "../numeric-range-helper";

describe("numericRange helper", () => {
  const field = "stars";

  test("returns empty string if range undefined or no type", () => {
    expect(numericRange(field, undefined)).toBe("");
    expect(numericRange(field, {} as any)).toBe("");
  });

  test("handles 'equal' type", () => {
    expect(numericRange(field, { type: "equal", value: 10 })).toBe(" stars:10");
    expect(numericRange(field, { type: "equal", value: null })).toBe("");
  });

  test("handles 'greaterThan' type", () => {
    expect(numericRange(field, { type: "greaterThan", value: 5 })).toBe(" stars:>5");
  });

  test("handles 'lessThan' type", () => {
    expect(numericRange(field, { type: "lessThan", value: 20 })).toBe(" stars:<20");
  });

  test("handles 'between' type", () => {
    expect(numericRange(field, { type: "between", min: 5, max: 15 })).toBe(" stars:5..15");
    expect(numericRange(field, { type: "between", min: 5, max: undefined })).toBe("");
  });

  test("returns empty string on unknown type", () => {
    expect(numericRange(field, { type: "unknown" } as any)).toBe("");
  });
});
