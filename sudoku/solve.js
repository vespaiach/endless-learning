/**
 * Checks if placing a number in a specific cell is valid according to Sudoku rules.
 * @param {number[][]} board - The Sudoku board.
 * @param {number} row - The row index.
 * @param {number} col - The column index.
 * @param {number} num - The number to check.
 * @returns {boolean} - True if valid, false otherwise.
 */
function isValid(board, row, col, num) {
	// Check row
	for (let x = 0; x < 9; x++) {
			if (board[row][x] === num) {
					return false;
			}
	}

	// Check column
	for (let x = 0; x < 9; x++) {
			if (board[x][col] === num) {
					return false;
			}
	}

	// Check 3x3 subgrid
	const startRow = row - (row % 3);
	const startCol = col - (col % 3);
	for (let i = 0; i < 3; i++) {
			for (let j = 0; j < 3; j++) {
					if (board[i + startRow][j + startCol] === num) {
							return false;
					}
			}
	}

	return true;
}

/**
* Fills the Sudoku board using backtracking.
* @param {number[][]} board - The Sudoku board (partially or fully filled).
* @returns {boolean} - True if a solution was found, false otherwise.
*/
function solveSudoku(board) {
	for (let i = 0; i < 9; i++) {
			for (let j = 0; j < 9; j++) {
					if (board[i][j] === 0) { // Find an empty cell
							const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
							for (let num of numbers) {
									if (isValid(board, i, j, num)) {
											board[i][j] = num; // Try placing the number

											if (solveSudoku(board)) {
													return true; // If it leads to a solution, return true
											}

											board[i][j] = 0; // Otherwise, backtrack
									}
							}
							return false; // No valid number found for this cell
					}
			}
	}
	return true; // All cells are filled
}

/**
* Shuffles an array in place using Fisher-Yates algorithm.
* @param {Array} array - The array to shuffle.
* @returns {Array} - The shuffled array.
*/
function shuffleArray(array) {
	for (let i = array.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[array[i], array[j]] = [array[j], array[i]]; // Swap elements
	}
	return array;
}

/**
* Creates a Sudoku puzzle by removing cells from a solved board.
* @param {number[][]} board - A fully solved Sudoku board.
* @param {number} holes - The number of cells to remove (difficulty).
* @returns {number[][]} - The Sudoku puzzle board (with holes represented by 0).
*/
function createPuzzle(board, holes) {
	let puzzle = board.map(row => [...row]); // Create a deep copy
	let removed = 0;
	const cells = shuffleArray(Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9]));

	for (let [r, c] of cells) {
			if (puzzle[r][c] !== 0) {
					puzzle[r][c] = 0; // Remove the number
					removed++;
					if (removed >= holes) {
							break;
					}
			}
	}
	return puzzle;
}


/**
* Generates a new 9x9 Sudoku puzzle.
* @param {number} difficulty - Number of empty cells (e.g., 40=easy, 50=medium, 60=hard).
*                               Adjust based on testing. Max is theoretically 81.
* @returns {{solution: number[][], puzzle: number[][]}} - An object containing the full solution and the puzzle.
*/
function generateSudoku(difficulty = 45) {
	// 1. Create an empty 9x9 board
	const board = Array.from({ length: 9 }, () => Array(9).fill(0));

	// 2. Fill the board with a valid Sudoku solution
	if (!solveSudoku(board)) {
			console.error("Failed to generate a solved Sudoku board.");
			return null; // Should ideally not happen for an empty board
	}

	// Keep a copy of the full solution
	const solution = board.map(row => [...row]);

	// 3. Create the puzzle by removing cells
	//    Ensure difficulty is within reasonable bounds
	const holes = Math.max(10, Math.min(difficulty, 70)); // Example bounds
	const puzzle = createPuzzle(board, holes);

	return { solution, puzzle };
}

function printSudoku(sudoku) {
  const horizontalLine = '+-------+-------+-------+';

  console.log(horizontalLine);
  for (let row = 0; row < 9; row++) {
    let line = '| ';
    for (let col = 0; col < 9; col++) {
      line += sudoku[row][col] + ' ';
      if ((col + 1) % 3 === 0) {
        line += '| ';
      }
    }
    console.log(line);
    if ((row + 1) % 3 === 0) {
      console.log(horizontalLine);
    }
  }
  console.log('\n');
}

// --- Example Usage ---

const difficultyLevel = 50; // Number of empty cells (adjust for difficulty)
const generated = generateSudoku(difficultyLevel);

if (generated) {
	console.log("Generated Sudoku Puzzle:");
	generated.puzzle.forEach(row => console.log(row.join(" ")));

	console.log("\nFull Solution:");
	generated.solution.forEach(row => console.log(row.join(" ")));
}
printSudoku(generated.solution);