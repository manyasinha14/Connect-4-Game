const ROWS = 6;
const COLS = 7;
let board = [];
let gameOver = false;

const boardDiv = document.getElementById('board');
const messageDiv = document.getElementById('message');
const restartBtn = document.getElementById('restart');

function createBoard() {
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    boardDiv.innerHTML = '';
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener('click', () => playerMove(c));
            boardDiv.appendChild(cell);
        }
    }
    messageDiv.textContent = '';
    gameOver = false;
}

function playerMove(col) {
    if (gameOver) return;
    const row = getAvailableRow(col);
    if (row === -1) return;
    placePiece(row, col, 1);
    if (checkWin(1)) {
        messageDiv.textContent = 'You win!';
        gameOver = true;
        highlightWin(1);
        return;
    }
    if (isDraw()) {
        messageDiv.textContent = 'Draw!';
        gameOver = true;
        return;
    }
    setTimeout(aiMove, 300); // AI move after short delay
}

function aiMove() {
    if (gameOver) return;
    const col = getBestMove(board);
    const row = getAvailableRow(col);
    placePiece(row, col, 2);
    if (checkWin(2)) {
        messageDiv.textContent = 'AI wins!';
        gameOver = true;
        highlightWin(2);
        return;
    }
    if (isDraw()) {
        messageDiv.textContent = 'Draw!';
        gameOver = true;
    }
}

function getAvailableRow(col) {
    for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r][col] === 0) return r;
    }
    return -1;
}

function placePiece(row, col, player) {
    board[row][col] = player;
    const cell = boardDiv.querySelector(`.cell[data-row='${row}'][data-col='${col}']`);
    const piece = document.createElement('div');
    piece.classList.add('piece', player === 1 ? 'player' : 'ai');
    cell.appendChild(piece);
}

function isDraw() {
    return board.every(row => row.every(cell => cell !== 0));
}

function checkWin(player) {
    // Horizontal, vertical, diagonal checks
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS - 3; c++) {
            if ([board[r][c], board[r][c+1], board[r][c+2], board[r][c+3]].every(x => x === player)) return true;
        }
    }
    for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS - 3; r++) {
            if ([board[r][c], board[r+1][c], board[r+2][c], board[r+3][c]].every(x => x === player)) return true;
        }
    }
    for (let r = 0; r < ROWS - 3; r++) {
        for (let c = 0; c < COLS - 3; c++) {
            if ([board[r][c], board[r+1][c+1], board[r+2][c+2], board[r+3][c+3]].every(x => x === player)) return true;
        }
    }
    for (let r = 3; r < ROWS; r++) {
        for (let c = 0; c < COLS - 3; c++) {
            if ([board[r][c], board[r-1][c+1], board[r-2][c+2], board[r-3][c+3]].every(x => x === player)) return true;
        }
    }
    return false;
}

function highlightWin(player) {
    // Optional: highlight winning cells
}

restartBtn.addEventListener('click', createBoard);

createBoard();
