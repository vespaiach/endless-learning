const CELL_SIZE = 8

function drawGrid(row = 30, col = 30) {
    
}

function findShortestPath(entrance, exit, maze) {
    const directions = [
        [0, 1], // right
        [1, 0], // down
        [0, -1], // left
        [-1, 0] // up
    ]

    const queue = [{ row: entrance[0], col: entrance[1], path: [[entrance]] }]
    const visitedMoves = new Set()

    while (queue.length > 0) {
        const move = queue.shift()

        if (move.row === exit[0] && move.col === exit[1]) return move.path

        visitedMoves.add(`${move.row}:${move.col}`)

        for (let direction of directions) {
            const newRow = move.row + direction[0]
            const newCol = move.col + direction[1]
            if (newRow >= 0 && newRow < maze.length && maze[newRow][newCol] === 1 && !visitedMoves.has(`${newRow}:${newCol}`)) {
                queue.push({ row: newRow, col: newCol, path: [...move.path, [newRow, newCol]] })
            }
        }
    }

    return []
}

function findAndDrawPath() {
    const path = findShortestPath(ENTRANCE, EXIT, mazeData)
    if (path.length > 0) {
        shortestPath = path
        drawMaze()
    } else {
        alert('No path found')
    }
}

async function drawPath(paths) {
    for (let i = 0; i < paths.length; i++) {
        drawPoint(paths[i][0], paths[i][1])
        await new Promise(resolve => setTimeout(resolve, 100));  // Pause for 100ms
    }
}

function drawPoint(row, col) {
    const canvas = document.getElementById('mazeCanvas')
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'blue'
    ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE)
}