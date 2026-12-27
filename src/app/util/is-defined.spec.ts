import { isDefined } from "@app/util/is-defined";

describe(isDefined.name, () => {
  it("excludes only null and undefined", () => {
    expect([null, 0, false, undefined, "", 1].filter(isDefined)).toEqual([
      0,
      false,
      "",
      1,
    ]);
  });
});
