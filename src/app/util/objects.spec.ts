import { Objects } from "@app/util/objects";

describe(Objects.name, () => {
  it("distinguishes objects from arrays and primitives", () => {
    expect(Objects.isObject({})).toBeTrue();
    expect(Objects.isObject([])).toBeFalse();
    expect(Objects.isObject("value")).toBeFalse();
    expect(Objects.isObject(null)).toBeFalsy();
  });

  it("groups mapped values in input order and skips missing keys", () => {
    const index = Objects.arrayToArrayIndex(
      ["apple", "banana", "", "apricot"],
      (word) => word[0],
      (word) => word.length,
    );
    expect(index).toEqual({ a: [5, 7], b: [6] });
  });

  it("filters by key and value without modifying the index", () => {
    const index = { a: 1, b: 2, c: 2 };
    expect(
      Objects.filterIndex(index, (key, value) => key !== "c" && value > 1),
    ).toEqual({ b: 2 });
    expect(index).toEqual({ a: 1, b: 2, c: 2 });
  });

  it("appends shared buckets and retains keys unique to each index", () => {
    const first = { a: [1], b: [2] };
    expect(Objects.mergeArrayIndex(first, { b: [3], c: [4] })).toEqual({
      a: [1],
      b: [2, 3],
      c: [4],
    });
    expect(first.b).toEqual([2]);
  });

  it("merges nested objects with earlier values taking precedence", () => {
    const first = { labels: { start: "Start" }, sizes: [4] };
    const defaults = { labels: { start: "Go", end: "End" }, sizes: [9] };
    expect(
      Objects.mergeDeep<{ labels: Record<string, string>; sizes: number[] }>(
        first,
        defaults,
      ),
    ).toEqual({
      labels: { start: "Start", end: "End" },
      sizes: [4],
    });
    expect(first.labels).toEqual({ start: "Start" });
  });

  it("keeps the first matching entry within each bucket", () => {
    const index = { a: ["One", "two", "one"], b: ["one"] };
    expect(
      Objects.uniqueArrayIndex(
        index,
        (a, b) => a.toLowerCase() === b.toLowerCase(),
      ),
    ).toEqual({
      a: ["One", "two"],
      b: ["one"],
    });
  });

  it("compares array contents without requiring the same order", () => {
    expect(Objects.arraysEqualIgnoringOrder([1, 2], [2, 1])).toBeTrue();
    expect(Objects.arraysEqualIgnoringOrder([1], [1, 2])).toBeFalse();
    expect(Objects.arraysEqualIgnoringOrder([1, 2], [1, 3])).toBeFalse();
    expect(Objects.arraysEqualIgnoringOrder(null, undefined)).toBeTrue();
    expect(Objects.arraysEqualIgnoringOrder([], null)).toBeFalse();
    expect(Objects.arraysEqualIgnoringOrder(undefined, [])).toBeFalse();
  });
});
