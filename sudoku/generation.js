function makeArray(length) {
  const array = []
  for (let i = 0; i < length; i++) {
    array.push(i + 1)
  }
  return array
}

/**
 * Math.random() generates a pseudo-random number between 0 and 1, exclude 1.
 * Math.floor() rounds down to the nearest integer -> make sure the index is in array bounds.
 * Math.random() * (i + 1) generates a pseudo-random number between 0 and i, include i.
 * [array[i], array[j]] = [array[j], array[i]] is sawapping the elements at index i and j.
 * This is a common algorithm for shuffling an array, known as the Fisher-Yates shuffle.
 * The algorithm works by iterating through the array from the last element to the first element.
 * For each element, it generates a random index between 0 and the current index (inclusive).
 * It then swaps the current element with the element at the random index.
 * This ensures that each element has an equal chance of being in any position in the array.
 * The time complexity of this algorithm is O(n), where n is the length of the array.
 * The space complexity is O(1), since it only uses a constant amount of extra space for the index variables.
 * This algorithm is efficient and works well for shuffling arrays of any size.
 * It is also easy to implement and understand, making it a popular choice for shuffling arrays in programming.
 */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}
const randomNumbers = shuffle(makeArray(9))
function loopingQueue() {
  const copy = [...randomNumbers]
  let index = 0
  return {
    next: function () {
      const number = copy[index]
      if (index === 8) {
        index = 0
      } else {
        index++
      }
      return number
    }
  }
}

function generateRandomSudoku() {
  const sudoku = Array.from({ length: 9 }, () => Array(9).fill(0))
  const rowsCheck = Array.from({ length: 9 }, () => new Set())
  const colsCheck = Array.from({ length: 9 }, () => new Set())
  const boxesCheck = Array.from({ length: 9 }, () => new Set())

  for (let row = 0; row < 9; row++) {
    const numberQueue = loopingQueue()
    for (let col = 0; col < 9; col++) {
      let number = numberQueue.next()
      const boxIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3)
			let count = 0
      while (count < 9 && (rowsCheck[row].has(number) || colsCheck[col].has(number) || boxesCheck[boxIndex].has(number))) {
        number = numberQueue.next()
				count++
      }
      if (count === 9) {
        throw new Error('Unable to generate a valid Sudoku number for this position.')
      }
      sudoku[row][col] = number
      rowsCheck[row].add(number)
      colsCheck[col].add(number)
      boxesCheck[boxIndex].add(number)
    }
  }
  return sudoku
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

const sudoku = generateRandomSudoku()
printSudoku(sudoku)
