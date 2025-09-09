let currentPlayer = 'X';

function handleCellClick(cellIndex) {
    const cell = document.querySelector(`.cell[data-cell-index="${cellIndex}"]`);
    if (cell.textContent === '') {
        cell.textContent = currentPlayer; // Draw X or O
        if (checkForWinner()) return;     // Alert if win/draw, then stop
        switchPlayer();                   // Switch only if no win/draw
    }
}

function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    // Optional: update UI
    const playerDisplay = document.getElementById('current-player');
    if (playerDisplay) {
        playerDisplay.textContent = `Current Player: ${currentPlayer}`;
    }
}

function checkForWinner() {
    const cells = document.querySelectorAll('.cell');
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ];

    for (const combination of winningCombinations) {
        if (
            cells[combination[0]].textContent &&
            cells[combination[0]].textContent === cells[combination[1]].textContent &&
            cells[combination[0]].textContent === cells[combination[2]].textContent
        ) {
            setTimeout(() => {
                alert(`${cells[combination[0]].textContent} wins!`);
                resetGame();
            }, 100); // Delay to show the last move
            return true;
        }
    }

    if ([...cells].every(cell => cell.textContent)) {
        setTimeout(() => {
            alert("It's a draw!");
            resetGame();
        }, 100);
        return true;
    }
    return false;
}

function resetGame() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
}

function restartGame() {
    resetGame();
    alert("Game restarted!");
}