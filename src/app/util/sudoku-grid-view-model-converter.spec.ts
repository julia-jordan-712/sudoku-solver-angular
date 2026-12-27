import { SudokuGridViewModel } from "@app/types/sudoku-grid-view-model";
import { CellPosition } from "@app/types/cell-position";
import { SudokuGrid } from "@app/types/sudoku-grid";
import { SudokuGridViewModelConverter } from "@app/util/sudoku-grid-view-model-converter";

describe(SudokuGridViewModelConverter.name, () => {
  const grid: SudokuGrid = [
    [1, [2, 3]],
    [null, 2],
  ];
  const data: SudokuGridViewModel["data"] = {
    branchInfo: { id: "left", isCurrent: false },
    verificationResult: null,
    highlightChangedCells: true,
  };

  it("preserves fixed, candidate and empty cells through a round trip", () => {
    const model = SudokuGridViewModelConverter.createViewModelFromGrid(
      grid,
      "test",
      data,
    );
    expect(model.id).toBe("test_left");
    expect(model.rows[0].cells[1].previous).toBeUndefined();
    expect(SudokuGridViewModelConverter.createGridFromViewModel(model)).toEqual(
      grid,
    );
  });

  it("matches each current cell to the same position in the previous grid", () => {
    const previous: SudokuGrid = [
      [1, null],
      [3, [1, 2]],
    ];
    const model = SudokuGridViewModelConverter.createViewModelFromGrid(
      grid,
      "test",
      {
        ...data,
        branchInfo: { id: "left", isCurrent: true },
      },
      previous,
    );
    expect(model.id).toBe("test_CURRENT");
    const cell = model.rows[1].cells[0];
    expect(cell.id).toBe("test_cell-1-0");
    expect(cell.data.cellPosition).toEqual(new CellPosition(1, 0));
    expect(cell.previous).toBe(3);
    expect(cell.data.maxValue).toBe(2);
    expect(cell.data.highlightChangedCells).toBeTrue();
  });
});
