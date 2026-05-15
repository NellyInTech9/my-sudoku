const baseMatrix = [
    [1,2,3,4,5,6,7,8,9],
    [4,5,6,7,8,9,1,2,3],
    [7,8,9,1,2,3,4,5,6],
    [2,3,1,5,6,4,8,9,7],
    [5,6,4,8,9,7,2,3,1],
    [8,9,7,2,3,1,5,6,4],
    [3,1,2,6,4,5,9,7,8],
    [6,4,5,9,7,8,3,1,2],
    [9,7,8,3,1,2,6,4,5]
];

let solution = [];
let startBoard = [];

function generateSudoku(difficulty) {
    let nums = [1,2,3,4,5,6,7,8,9];
    nums.sort(() => Math.random() - 0.5);
    
    let mixBoard = baseMatrix.map(row => row.map(cell => nums[cell - 1]));
    solution = mixBoard.map(row => [...row]);

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (Math.random() < difficulty) {
                mixBoard[r][c] = 0;
            }
        }
    }
    startBoard = mixBoard;
}

function drawGrid() {
    const gridContainer = document.getElementById('sudoku-grid');
    gridContainer.innerHTML = '';

    for (let br = 0; br < 3; br++) {
        for (let bc = 0; bc < 3; bc++) {
            const block = document.createElement('div');
            block.className = 'block-3x3';
            
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const globalRow = br * 3 + r;
                    const globalCol = bc * 3 + c;
                    const val = startBoard[globalRow][globalCol];

                    const input = document.createElement('input');
                    input.type = 'tel';
                    input.maxLength = 1;
                    
                    const cellColor = (br + bc) % 2 === 0 ? 'cell-1' : 'cell-2';
                    input.className = cellColor;

                    if (val !== 0) {
                        input.value = val;
                        input.disabled = true;
                        input.classList.add('cell-static');
                    } else {
                        input.addEventListener('input', (e) => checkCell(e.target, globalRow, globalCol, cellColor));
                    }
                    block.appendChild(input);
                }
            }
            gridContainer.appendChild(block);
        }
    }
}

function checkCell(input, row, col, cellColor) {
    const val = input.value;
    input.className = cellColor;

    if (val === '') return;

    if (!/[1-9]/.test(val)) {
        input.value = '';
        return;
    }

    if (parseInt(val) === solution[row][col]) {
        input.classList.add('cell-correct');
        checkWin();
    } else {
        input.classList.add('cell-wrong');
    }
}

function checkWin() {
    const inputs = document.querySelectorAll('#sudoku-grid input');
    for (let input of inputs) {
        if (input.value === '' || input.classList.contains('cell-wrong')) {
            return;
        }
    }
    document.getElementById('win-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('win-modal').style.display = 'none';
    startNewGame(0.4);
}

function startNewGame(difficulty) {
    generateSudoku(difficulty);
    drawGrid();
}

startNewGame(0.4);
