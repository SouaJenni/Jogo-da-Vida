let rows;
let columns;
let grid;
let squareSize = 10;

function make2DArray (rows, columns) {
    let array = [];
    for (let i = 0; i < rows; i++) {
        array[i] = new Array(columns);
    }
    return array;
}

function setup() {
    createCanvas(600, 600);
    rows = height / squareSize;
    columns = width / squareSize;

    grid = make2DArray(rows, columns);
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            grid[i][j] = Math.floor(random(2));
        }
    }
}

function draw() {
    background(0);
    let nextGeneration = make2DArray(rows, columns);

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            let x = i * squareSize;
            let y = j * squareSize;
            if(grid[i][j] === 1){
                fill(186,85,211);
                rect(x, y, squareSize, squareSize);
            }
        }
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            let state = grid[i][j];
            let neighbours = countNeighbours(grid, i, j);
            if (state === 0 && neighbours === 3) {
                nextGeneration[i][j] = 1;
            } else if (state === 1 && (neighbours < 2 || neighbours > 3)) {
                nextGeneration[i][j] = 0;
            } else {
                nextGeneration[i][j] = state;
            }
        }
    }
    grid = nextGeneration;
}

function countNeighbours(grid, x, y) {
    let count = 0;
    for(let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            let cRows = x + i;
            let cColumns = y + j;
            if (cColumns < 0 || cRows < 0 || cColumns >= columns || cRows >= rows) {
                continue;
            }
            count += grid[cRows][cColumns];
        }
    }
    count -= grid[x][y];
    return count;
}
