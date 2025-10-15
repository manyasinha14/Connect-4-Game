// Simple AI using a heuristic: try to win, block opponent, or choose center

function getBestMove(board) {
    const COLS = board[0].length;
    // Check for winning move
    for (let c = 0; c < COLS; c++) {
        const r = getAvailableRow(c);
        if (r === -1) continue;
        board[r][c] = 2;
        if (checkWin(2)) {
            board[r][c] = 0;
            return c;
        }
        board[r][c] = 0;
    }
    // Block player winning move
    for (let c = 0; c < COLS; c++) {
        const r = getAvailableRow(c);
        if (r === -1) continue;
        board[r][c] = 1;
        if (checkWin(1)) {
            board[r][c] = 0;
            return c;
        }
        board[r][c] = 0;
    }
    // Prefer center column
    const center = Math.floor(COLS/2);
    if (getAvailableRow(center) !== -1) return center;
    // Otherwise choose random valid column
    const validCols = [];
    for (let c = 0; c < COLS; c++) if (getAvailableRow(c) !== -1) validCols.push(c);
    return validCols[Math.floor(Math.random() * validCols.length)];
}
