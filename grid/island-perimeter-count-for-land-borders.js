/**
 * Calculates the perimeter of the single island in the grid using iteration.
 * @param {number[][]} grid
 * @return {number}
 */
function islandPerimeter(grid) {
  const rows = grid.length
  const cols = grid[0].length
  let perimeter = 0

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Check if the current cell is land
      if (grid[r][c] === 1) {
        perimeter += 4 // Start with 4 sides for a land cell

        // Check neighbor above
        if (r > 0 && grid[r - 1][c] === 1) {
          perimeter -= 1 // Subtract shared edge
        }
        // Check neighbor below
        if (r < rows - 1 && grid[r + 1][c] === 1) {
          perimeter -= 1 // Subtract shared edge
        }
        // Check neighbor left
        if (c > 0 && grid[r][c - 1] === 1) {
          perimeter -= 1 // Subtract shared edge
        }
        // Check neighbor right
        if (c < cols - 1 && grid[r][c + 1] === 1) {
          perimeter -= 1 // Subtract shared edge
        }
      }
    }
  }

  return perimeter
}

// Example Usage:
const grid1 = [
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 0, 0],
  [1, 1, 0, 0]
]
console.log('Example 1 Output:', islandPerimeter(grid1)) // Expected: 16

const grid2 = [[1]]
console.log('Example 2 Output:', islandPerimeter(grid2)) // Expected: 4

const grid3 = [[1, 0]]
console.log('Example 3 Output:', islandPerimeter(grid3)) // Expected: 4
