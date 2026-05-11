'use strict';

// ====== get elements ======
let startBtn = document.querySelector('.start_btn');
let restartBtn = document.querySelector('.restart_btn');
const boardArray = document.querySelectorAll('.border_area');
const message = document.querySelector('.message');

const cellsArray = Array.from(boardArray);

// ====== players declaration ======
const player1 = {
    name: "Player 1",
    symbol: "X",
    selectedBoards: [],
    winner: false
};

const player2 = {
    name: "Player 2",
    symbol: "O",
    selectedBoards: [],
    winner: false
};

const players = [player1, player2];

// ====== win patterns ======
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let currentPlayer;

// ====== switching player ======
function switchPlayer() {
    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    message.innerText = `${currentPlayer.name} Turn!`;
    
}

// ====== find winning pattern ======
function getWinPattern(player) {
    return winPatterns.find(pattern =>
        pattern.every(index =>
            player.selectedBoards.includes(index)
        )
    );
}

// ====== win handler ======
function win(player, winPattern) {
    player.winner = true;

    message.innerText = `${player.name} Win !`;

    highlightBoard(winPattern);
}

// ====== highlight to winner ======
function highlightBoard(winPattern) {

    cellsArray.forEach((cell, index) => {

        if (!winPattern.includes(index)) {
            cell.classList.add("blurred"); // losers
        } else {
            cell.classList.add("winner"); // winners
        }

    });

}

// ====== check game cases ======
function playCases() {

    let winPattern = getWinPattern(currentPlayer);

    if (winPattern) {
        win(currentPlayer, winPattern);
    }
    else if (cellsArray.every(cell => cell.value !== "")) {
        message.textContent = "Draw ...";
    }
    else {
        switchPlayer();
    }

}

// ====== main game ======
function playOn(board) {

    currentPlayer = players[0];
    message.textContent = `${currentPlayer.name} Turn!`;

    board.forEach((cell, index) => {

        cell.value = "";

        cell.addEventListener("click", function () {

            if (cell.value === "" && !currentPlayer.winner) {

                
                cell.value = currentPlayer.symbol;

                
                let htmlImg = `<img src="/img/${currentPlayer.symbol}.png" class="element" width="70%">`;
                cell.insertAdjacentHTML("afterbegin", htmlImg);

                
                currentPlayer.selectedBoards.push(index);

                
                playCases();
            }

        });

    });

}

// ====== start game ======
function startGame() {
    startBtn.disabled = true;
    playOn(cellsArray);
    
}

// ====== restart game ======
function restartGame() {

    document.querySelectorAll('.element').forEach(img => img.remove());

    cellsArray.forEach(cell => {
        cell.value = "";
        cell.classList.remove("blurred", "winner");
    });


    for (let player of players) {
        player.selectedBoards = [];
        player.winner = false;
    }


    currentPlayer = players[0];
    message.textContent = `${currentPlayer.name} Turn!`;
}

// ====== btn events ======
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

//====== hover player =====
