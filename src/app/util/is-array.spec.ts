import { SudokuGridCell } from "@app/types/sudoku-grid";
import { isArray, isNotArray } from "@app/util/is-array";

describe("cell array guards", () => {
  it("distinguishes candidate lists from fixed and empty cells", () => {
    const cells: SudokuGridCell[] = [null, [], 1, undefined, [2, 3]];
    expect(cells.filter(isArray)).toEqual([[], [2, 3]]);
    expect(cells.filter(isNotArray)).toEqual([null, 1, undefined]);
  });
});
