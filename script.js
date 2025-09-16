document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.game-cell');
    const statusDisplay = document.getElementById('gameStatus');
    const resetButton = document.getElementById('resetButton');

    let board = ['', '', '', '', '', '', '', '', ''];
    let currentPlayer = 'X';
    let gameActive = true;
    let vsComputer = true;

    const winningConditions = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    function checkWin(player) {
        for (let cond of winningConditions) {
            if (cond.every(i => board[i] === player)) return true;
        }
        return false;
    }

    function findBestMove() {
        // Check for winning move
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                if (checkWin('O')) {
                    board[i] = '';
                    return i;
                }
                board[i] = '';
            }
        }
        // Check for blocking move
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                if (checkWin('X')) {
                    board[i] = '';
                    return i;
                }
                board[i] = '';
            }
        }
        // Take center if available
        if (board[4] === '') return 4;
        // Take corners
        const corners = [0, 2, 6, 8];
        for (let c of corners) {
            if (board[c] === '') return c;
        }
        // Random move
        const available = [];
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') available.push(i);
        }
        return available[Math.floor(Math.random() * available.length)];
    }

    function computerMove() {
        const move = findBestMove();
        currentPlayer = 'O';
        handleCellPlayed(cells[move], move);
        handleResultValidation();
    }

    function handleCellPlayed(clickedCell, clickedIndex) {
        board[clickedIndex] = currentPlayer;
        clickedCell.textContent = currentPlayer;
    }

    function handlePlayerChange() {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }

    function handleResultValidation() {
        let roundWon = false;
        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            const a = board[winCondition[0]];
            const b = board[winCondition[1]];
            const c = board[winCondition[2]];
            if (a === '' || b === '' || c === '') {
                continue;
            }
            if (a === b && b === c) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            statusDisplay.textContent = currentPlayer === 'X' ? 'You have won!' : 'Computer has won!';
            gameActive = false;
            return;
        }

        if (!board.includes('')) {
            statusDisplay.textContent = `It's a draw!`;
            gameActive = false;
            return;
        }

        if (vsComputer && currentPlayer === 'X') {
            computerMove();
        } else {
            handlePlayerChange();
        }
        statusDisplay.textContent = 'Your turn';
    }

    function handleCellClick(event) {
        const clickedCell = event.target;
        const clickedIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

        if (board[clickedIndex] !== '' || !gameActive) {
            return;
        }

        handleCellPlayed(clickedCell, clickedIndex);
        handleResultValidation();
    }

    function handleRestartGame() {
        board = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        currentPlayer = 'X';
        statusDisplay.textContent = 'Your turn';
        cells.forEach(cell => cell.textContent = '');
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    resetButton.addEventListener('click', handleRestartGame);

    // Initial status
    statusDisplay.textContent = 'Your turn';
});
