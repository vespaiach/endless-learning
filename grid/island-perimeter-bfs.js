function islandPerimeter(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const directions = [
    [ 0,  1],
    [ 0, -1],
    [ 1,  0],
    [-1,  0]
  ] // Right, Left, Down, Up
  const visitedCells = new Set() // To store "row,col" strings of visited land cells
  const cellsQueue = [] // Queue for BFS: stores [row, col] pairs
  let perimeter = 0

  // 1. Find the first land cell to start BFS
  const [startRow, startCol] = findEntryCell(grid)

  // 2. Initialize BFS
  cellsQueue.push([startRow, startCol])
  visitedCells.add(`${startRow},${startCol}`)

  // 3. BFS Loop
  while (cellsQueue.length > 0) {
    const [row, col] = cellsQueue.shift() // Dequeue the current cell

    // 4. Check neighbors
    for (const [dr, dc] of directions) {
      const nRow = row + dr
      const nCol = col + dc

      // Check for out of bounds OR water neighbor
      if (nRow < 0 || nRow >= rows || nCol < 0 || nCol >= cols || grid[nRow][nCol] === 0) {
        perimeter++
			} else { // Neighbor is within bounds and is land. Check if we have visited it.
        const neighborKey = `${nRow},${nCol}`
        if (!visitedCells.has(neighborKey)) {
          visitedCells.add(neighborKey)
          cellsQueue.push([nRow, nCol])
        }
      }
    }
  }

  return perimeter
}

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
