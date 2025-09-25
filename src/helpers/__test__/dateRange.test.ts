import dateRange from "../date-range-helper";

describe("dateRange helper", () => {
  const field = "created";

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("returns empty string if range undefined or no type", () => {
    expect(dateRange(field, undefined)).toBe("");
    expect(dateRange(field, {} as any)).toBe("");
  });

  it("handles 'before' type", () => {
    const date = "2023-01-01";
    expect(dateRange(field, { type: "before", date })).toBe(` created:<2023-01-01`);
    expect(dateRange(field, { type: "before", date: null })).toBe("");
  });

  it("handles 'onOrBefore' type", () => {
    const date = "2023-01-01";
    expect(dateRange(field, { type: "onOrBefore", date })).toBe(` created:<=2023-01-01`);
  });

  it("handles 'after' type", () => {
    const date = "2023-01-01";
    expect(dateRange(field, { type: "after", date })).toBe(` created:>2023-01-01`);
  });

  it("handles 'onOrAfter' type", () => {
    const date = "2023-01-01";
    expect(dateRange(field, { type: "onOrAfter", date })).toBe(` created:>=2023-01-01`);
  });

  it("handles 'between' type", () => {
    const min = "2023-01-01";
    const max = "2023-12-31";
    expect(dateRange(field, { type: "between", min, max })).toBe(` created:2023-01-01..2023-12-31`);
    expect(dateRange(field, { type: "between", min: null, max })).toBe("");
  });

  it("returns empty string on unknown type", () => {
    expect(dateRange(field, { type: "unknown" } as any)).toBe("");
  });
});
