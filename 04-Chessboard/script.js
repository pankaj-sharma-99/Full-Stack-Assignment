
// Create chessboard container
let board = document.createElement("div");

board.className = "chessboard";

// Chess pieces
let pieces = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

// Generate 8 rows and 8 columns
for (let row = 0; row < 8; row++) {

    for (let col = 0; col < 8; col++) {

        // Create square
        let square = document.createElement("div");

        square.className = "square";

        // Apply alternate colors
        if ((row + col) % 2 === 0) {
            square.classList.add("white");
        } else {
            square.classList.add("black");
        }

        // Add chess pieces
        square.textContent = pieces[row][col];

        // Add square to board
        board.appendChild(square);
    }
}

// Add board to webpage
document.body.appendChild(board);
