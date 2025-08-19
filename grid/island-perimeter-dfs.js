// Find entry cell
function findEntryCell(grid) {
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === 1) {
        return [r, c] // Return the first land cell found
      }
    }
  }
  return [-1, -1] // No land found. This will never happen based on constraints.
}

// DFS
function dfs(grid, r, c, visitedCells) {
	const rows = grid.length;
	const cols = grid[0].length;

	// Base Case 1: Out of bounds or water cell -> contributes 1 to perimeter
	if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === 0) {
			return 1;
	}

	// Base Case 2: Already visitedCells land cell -> contributes 0 (already processed)
	const key = `${r},${c}`;
	if (visitedCells.has(key)) {
			return 0;
	}

	// Mark current land cell as visited cell
	visitedCells.add(key);

	let perimeterCount = 0;

	// Explore neighbors recursively
	perimeterCount += dfs(grid, r + 1, c, visitedCells); // Down
	perimeterCount += dfs(grid, r - 1, c, visitedCells); // Up
	perimeterCount += dfs(grid, r, c + 1, visitedCells); // Right
	perimeterCount += dfs(grid, r, c - 1, visitedCells); // Left

	return perimeterCount;
}


/**
* Main function to calculate the island perimeter using DFS.
* @param {number[][]} grid
* @return {number}
*/
function islandPerimeter(grid) {
	const [startRow, startCol] = findEntryCell(grid);

	const visitedCells = new Set(); // Keep track of visitedCells LAND cells

	// Start DFS from the first land cell found
	return dfs(grid, startRow, startCol, visitedCells);
};

// Example Usage:
const grid1 = [
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 0, 0],
  [1, 1, 0, 0]
]
console.log("Example 1 Output:", islandPerimeter(grid1)); // Expected: 16

const grid2 = [[1]];
console.log("Example 2 Output:", islandPerimeter(grid2)); // Expected: 4

const grid3 = [[1,0]];
console.log("Example 3 Output:", islandPerimeter(grid3)); // Expected: 4