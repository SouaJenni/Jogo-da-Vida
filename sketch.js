let rows;
let columns;
let grid;
let squareSize = 40;

function make2DArray (rows, columns) {
    let array = [];
    for (let i = 0; i < rows; i++) {
        array[i] = new Array(columns);
    }
    console.log("array", array);
    return array;
}

function setup() {
    createCanvas(400, 400);
    rows = width / squareSize;
    columns = height / squareSize;
    grid = make2DArray(rows, columns);
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            grid[i][j] = Math.floor(random(2));
        }
    }
    console.log("grid", grid);
}

function draw() {
    background(0);
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            x = i * squareSize;
            y = j * squareSize;
            if(grid[i][j] === 1){
                fill(255);
                rect(x, y, squareSize, squareSize);
            }
        }
    }
}
