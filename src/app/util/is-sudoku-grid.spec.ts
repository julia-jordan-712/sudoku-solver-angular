import { isSudoku } from "@app/util/is-sudoku-grid";

describe(isSudoku.name, () => {
  it("accepts rows of equal length with fixed, empty and candidate cells", () => {
    expect(
      isSudoku([
        [1, null],
        [[1, 2], 2],
      ]),
    ).toBeTrue();
  });

  it("rejects missing, flat and ragged grids", () => {
    expect(isSudoku(null)).toBeFalse();
    expect(isSudoku([])).toBeFalse();
    expect(isSudoku([1, 2])).toBeFalse();
    expect(isSudoku([[1], null])).toBeFalse();
    expect(isSudoku([[1, 2], [3]])).toBeFalse();
  });
});
