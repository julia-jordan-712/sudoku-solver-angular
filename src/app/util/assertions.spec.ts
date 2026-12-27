import { Assert, AssertError } from "@app/util/assertions";

describe(Assert.name, () => {
  it("accepts a true condition, defined falsy values and integers", () => {
    expect(() => Assert.state(true)).not.toThrow();
    expect(() => Assert.defined(0)).not.toThrow();
    expect(() => Assert.defined(false)).not.toThrow();
    expect(() => Assert.integer(-1)).not.toThrow();
  });

  it("reports which assertion failed", () => {
    expect(() => Assert.state(false)).toThrowError(AssertError, "is not true");
    expect(() => Assert.defined(null)).toThrowError(
      AssertError,
      "is not defined",
    );
    expect(() => Assert.integer(1.5)).toThrowError(
      AssertError,
      "1.5 is not an integer",
    );
  });

  it("uses the supplied message", () => {
    expect(() => Assert.state(false, "invalid grid")).toThrowError(
      AssertError,
      "invalid grid",
    );
    expect(() => Assert.defined(undefined, "missing")).toThrowError(
      AssertError,
      "missing",
    );
    expect(() => Assert.integer(NaN, "invalid size")).toThrowError(
      AssertError,
      "invalid size",
    );
  });
});
