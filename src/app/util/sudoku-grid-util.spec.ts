import { SudokuGrid } from "@app/types/sudoku-grid";
import { SudokuGridUtil } from "@app/util/sudoku-grid-util";

describe(SudokuGridUtil.name, () => {
  const grid: SudokuGrid = [
    [1, null, [2, 3], 4],
    [[3, 4], 4, 1, 2],
    [2, 1, undefined, 3],
    [4, 3, 2, 1],
  ];

  it("allows replacing cells in a cloned row without changing the source", () => {
    const copy = SudokuGridUtil.clone(grid);
    expect(copy).toEqual(grid);
    copy[0][1] = 2;
    expect(grid[0][1]).toBeNull();
  });

  it("requires a defined value in every cell for completion", () => {
    expect(SudokuGridUtil.isDone(null)).toBeFalse();
    expect(SudokuGridUtil.isDone([[null]])).toBeFalse();
    expect(SudokuGridUtil.isDone([[[1]]])).toBeFalse();
    expect(SudokuGridUtil.isDone([[1]])).toBeTrue();
  });

  it("returns only fixed values from a row, column or square", () => {
    expect(SudokuGridUtil.getRowValues(grid, 0)).toEqual([1, 4]);
    expect(SudokuGridUtil.getRowValues(grid, 4)).toEqual([]);
    expect(SudokuGridUtil.getColumnValues(grid, 2)).toEqual([1, 2]);
    expect(SudokuGridUtil.getSquareValues(grid, 1, 0)).toEqual([1, 4]);
    expect(SudokuGridUtil.getSquareValues(grid, 2, 3)).toEqual([3, 2, 1]);
  });

  it("preserves candidates and empty positions when requesting column cells", () => {
    expect(SudokuGridUtil.getColumnCells(grid, 2)).toEqual([
      [2, 3],
      1,
      undefined,
      2,
    ]);
  });

  it("formats candidates separately from fixed values", () => {
    expect(
      SudokuGridUtil.toString([
        [1, [2, 3]],
        [2, 1],
      ]),
    ).toBe("\n[\n[ 1, [2,3] ]\n[ 2, 1 ]\n]\n");
  });
});
