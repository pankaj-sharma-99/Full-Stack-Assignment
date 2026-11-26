
// Get board element
const board = document.getElementById("board");

// Snake positions
const snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72
};

// Ladder positions
const ladders = {
    6: 25,
    11: 40,
    17: 69,
    46: 90,
    60: 85
};

// Player positions
let player1 = 0;
let player2 = 0;

let currentPlayer = 1;
let gameOver = false;

// Create 100 cells
function createBoard() {

    board.innerHTML = "";

    for (let row = 9; row >= 0; row--) {

        for (let col = 0; col < 10; col++) {

            let number;

            // Zigzag numbering
            if (row % 2 === 0) {
                number = row * 10 + col + 1;
            } else {
                number = row * 10 + (9 - col) + 1;
            }

            let cell = document.createElement("div");

            cell.className = "cell";
            cell.id = "cell-" + number;

            cell.innerHTML = number;

            if (snakes[number]) {
                cell.classList.add("snake");
                cell.innerHTML += " 🐍";
            }

            if (ladders[number]) {
                cell.classList.add("ladder");
                cell.innerHTML += " 🪜";
            }

            board.appendChild(cell);
        }
    }

    updateBoard();
}

// Update player positions
function updateBoard() {

    // Remove old player symbols
    document.querySelectorAll(".cell span").forEach(
        span => span.remove()
    );

    if (player1 > 0) {
        let cell = document.getElementById("cell-" + player1);

        let token = document.createElement("span");
        token.textContent = "🔴";

        cell.appendChild(token);
    }

    if (player2 > 0) {
        let cell = document.getElementById("cell-" + player2);

        let token = document.createElement("span");
        token.textContent = "🔵";

        cell.appendChild(token);
    }

    document.getElementById("p1").textContent = player1;
    document.getElementById("p2").textContent = player2;
}

// Roll dice
function rollDice() {

    if (gameOver) return;

    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").textContent = dice;

    let position;

    if (currentPlayer === 1) {
        position = player1;
    } else {
        position = player2;
    }

    let newPosition = position + dice;

    if (newPosition > 100) {
        document.getElementById("message").textContent =
            "You need an exact number to reach 100!";
    } else {

        position = newPosition;

        // Check snake
        if (snakes[position]) {
            document.getElementById("message").textContent =
                "Oh no! Snake bite! Go down.";
            position = snakes[position];
        }

        // Check ladder
        else if (ladders[position]) {
            document.getElementById("message").textContent =
                "Great! You climbed a ladder!";
            position = ladders[position];
        }

        else {
            document.getElementById("message").textContent =
                "You moved " + dice + " steps.";
        }

        if (currentPlayer === 1) {
            player1 = position;
        } else {
            player2 = position;
        }

        updateBoard();

        // Check winner
        if (position === 100) {

            document.getElementById("message").textContent =
                "🎉 Player " + currentPlayer + " Wins!";

            document.getElementById("turn").textContent =
                "Game Over!";

            gameOver = true;
            return;
        }
    }

    // Switch player
    currentPlayer = currentPlayer === 1 ? 2 : 1;

    document.getElementById("turn").textContent =
        "Player " + currentPlayer + "'s Turn";
}

// Reset game
function resetGame() {

    player1 = 0;
    player2 = 0;
    currentPlayer = 1;
    gameOver = false;

    document.getElementById("dice").textContent = "🎲";

    document.getElementById("turn").textContent =
        "Player 1's Turn";

    document.getElementById("message").textContent =
        "Roll the dice to start!";

    updateBoard();
}

// Start game
createBoard();
