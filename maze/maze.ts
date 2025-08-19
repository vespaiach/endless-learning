async function main() {
    // Read the maze data from the JSON file
    const mazeData = await Bun.file('maze/maze.json').json();
    const htmlTemplate = await Bun.file('maze/index.html').text();

    // Inject the maze data into the HTML
    const htmlWithMaze = htmlTemplate.replace('MAZE_DATA_PLACEHOLDER', JSON.stringify(mazeData));

    const port = 3000;
    Bun.serve({
        port: port,
        routes: {
            "/maze.js": new Response(await Bun.file("maze/maze.js").text(), {
                headers: {
                    'Content-Type': 'application/javascript'
                }
            }),
        },
        fetch() {
            return new Response(htmlWithMaze, {
                headers: {
                    'Content-Type': 'text/html'
                }
            });
        }
    });
    
    console.log(`Maze server running on http://localhost:${port}`);
}

main().catch(console.error);
