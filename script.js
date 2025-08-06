let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "2p"; // default: two players

const statusDisplay = document.getElementById("status");
const boardContainer = document.getElementById("game-board");


function setMode(mode) {
    gameMode = mode;
    resetGame();
}

function createBoard() {
    boardContainer.innerHTML = "";
    board.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        cellElement.addEventListener("click", () => handleCellClick(index));
        cellElement.textContent = cell;
        boardContainer.appendChild(cellElement);
    });
}

function handleCellClick(index) {
    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    createBoard();
    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusDisplay.textContent = `Player ${currentPlayer}'s turn`;

        if (gameMode === "computer" && currentPlayer === "O") {
            setTimeout(computerMove, 500);
        }
    }
}

function computerMove() {
    let availableCells = board
        .map((val, idx) => (val === "" ? idx : null))
        .filter((val) => val !== null);

    if (availableCells.length > 0) {
        let randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
        board[randomIndex] = "O";
        createBoard();
        checkWinner();
        if (gameActive) {
            currentPlayer = "X";
            statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
        }
    }
}

function checkWinner() {
    const winningCombinations = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusDisplay.textContent = `Player ${board[a]} wins!`;
            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        statusDisplay.textContent = "It's a draw!";
        gameActive = false;
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    createBoard();
    statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
}

// Initialize the board
createBoard();
statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
