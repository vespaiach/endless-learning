/**
 * Represents a single node in the grid for pathfinding.
 * @param {number} x - The x-coordinate of the node.
 * @param {number} y - The y-coordinate of the node.
 */
class Node {
    constructor(x, y) {
        this.x = x; // x-coordinate on the grid
        this.y = y; // y-coordinate on the grid
        this.g = 0; // Cost from start to this node
        this.h = 0; // Heuristic (estimated) cost from this node to the end
        this.f = 0; // Total cost (g + h)
        this.parent = null; // The node that came before this one in the path
    }
}

/**
 * Finds the shortest path between a start and end node on a grid using the A* algorithm.
 * @param {Array<Array<number>>} grid - 2D array representing the map. 0 is walkable, 1 is a wall.
 * @param {Node} start - The starting node.
 * @param {Node} end - The ending node.
 * @returns {Array<Node>|null} - An array of nodes representing the path, or null if no path is found.
 */
function astar(grid, start, end) {
    // 1. Initialize the open and closed lists
    const openList = [];
    const closedList = [];

    // Add the starting node to the open list
    openList.push(start);

    // 2. Loop until the open list is empty (or we find the end)
    while (openList.length > 0) {

        // 3. Find the node with the lowest F cost in the open list
        let lowestFIndex = 0;
        for (let i = 1; i < openList.length; i++) {
            if (openList[i].f < openList[lowestFIndex].f) {
                lowestFIndex = i;
            }
        }
        let currentNode = openList[lowestFIndex];

        // 4. Check if we've reached the end
        if (currentNode.x === end.x && currentNode.y === end.y) {
            // Path found! Reconstruct and return it.
            let path = [];
            let temp = currentNode;
            while (temp !== null) {
                path.push(temp);
                temp = temp.parent;
            }
            return path.reverse(); // Reverse to get path from start to end
        }

        // 5. Move the current node from the open list to the closed list
        openList.splice(lowestFIndex, 1);
        closedList.push(currentNode);

        // 6. Get the neighbors of the current node
        const neighbors = getNeighbors(grid, currentNode);

        for (const neighbor of neighbors) {
            // 7. Validate the neighbor
            // Skip if the neighbor is in the closed list
            if (closedList.some(node => node.x === neighbor.x && node.y === neighbor.y)) {
                continue;
            }

            // Calculate potential G cost for this path to the neighbor
            const gScore = currentNode.g + 1; // Assuming cost of 1 for each step

            let isNewPath = false;
            // 8. Check if neighbor is already in the open list
            const existingNeighbor = openList.find(node => node.x === neighbor.x && node.y === neighbor.y);

            if (existingNeighbor) {
                // If this new path is better (lower G cost), update it
                if (gScore < existingNeighbor.g) {
                    existingNeighbor.g = gScore;
                    isNewPath = true;
                }
            } else {
                // If it's not in the open list, it's a new node to explore
                neighbor.g = gScore;
                isNewPath = true;
                openList.push(neighbor);
            }
            
            // 9. If it's a new or better path, update H and F costs
            if (isNewPath) {
                neighbor.h = heuristic(neighbor, end);
                neighbor.f = neighbor.g + neighbor.h;
                neighbor.parent = currentNode;
            }
        }
    }

    // No path found
    return null;
}

/**
 * Calculates the heuristic (Manhattan distance) between two nodes.
 * @param {Node} a - The first node.
 * @param {Node} b - The second node.
 * @returns {number} The estimated distance.
 */
function heuristic(a, b) {
    // Manhattan distance: |x1 - x2| + |y1 - y2|
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

/**
 * Gets the valid, walkable neighbors of a given node.
 * @param {Array<Array<number>>} grid - The grid map.
 * @param {Node} node - The node to get neighbors for.
 * @returns {Array<Node>} An array of neighbor nodes.
 */
function getNeighbors(grid, node) {
    const neighbors = [];
    const { x, y } = node;
    const rows = grid.length;
    const cols = grid[0].length;

    // Check Up, Down, Left, Right
    if (y > 0) neighbors.push(new Node(x, y - 1));       // Up
    if (y < rows - 1) neighbors.push(new Node(x, y + 1)); // Down
    if (x > 0) neighbors.push(new Node(x - 1, y));       // Left
    if (x < cols - 1) neighbors.push(new Node(x + 1, y)); // Right

    // Filter out walls
    return neighbors.filter(neighbor => grid[neighbor.y][neighbor.x] === 0);
}


// --- Example Usage ---

// Define the grid (0 = walkable, 1 = wall)
const grid = [
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
];

// Define start and end points
const startNode = new Node(0, 0);
const endNode = new Node(4, 2);

// Run the A* algorithm
const path = astar(grid, startNode, endNode);

// Output the result
if (path) {
    console.log("Path found!");
    // Print the path coordinates
    const pathCoords = path.map(node => `(${node.x}, ${node.y})`);
    console.log(pathCoords.join(" -> "));
} else {
    console.log("No path found.");
}