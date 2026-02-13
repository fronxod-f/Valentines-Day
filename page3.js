// ---------------------------
//  CONFIG
// ---------------------------
const SIZE = 4;
let board;

// ---------------------------
//  INITIAL RENDER (ONE TIME)
// ---------------------------

function createBoardDOM() {
    const grid = document.querySelector(".grid");
    grid.innerHTML = "";

    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const div = document.createElement("div");
            div.className = "tile";
            div.dataset.r = r;
            div.dataset.c = c;

            grid.appendChild(div);
        }
    }
}

// ---------------------------
//  UPDATE ONLY CHANGED TILES
// ---------------------------

function updateTile(r, c) {
    const div = document.querySelector(`.tile[data-r="${r}"][data-c="${c}"]`);
    const id = board[r][c];

    div.innerHTML = "";

    if (id === "blank") {
        div.className = "tile blank";
    } else {
        div.className = "tile";
        div.id = id;

        const img = document.createElement("img");
        img.src = `Valentinka/${id}.png`;
        div.appendChild(img);
    }
}

function updateBoardDOM() {
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            updateTile(r, c);
        }
    }
}

// ---------------------------
//  UTILITY FUNCTIONS
// ---------------------------

function findTile(id) {
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            if (board[r][c] === id) return { r, c };
        }
    }
}

function isAdjacent(a, b) {
    return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}

function shake(tile) {
    tile.classList.add("shake");
    setTimeout(() => tile.classList.remove("shake"), 300);
}

// ---------------------------
//  MOVE LOGIC
// ---------------------------

function moveTile(id) {
    const tilePos = findTile(id);
    const blankPos = findTile("blank");

    if (!isAdjacent(tilePos, blankPos)) return;

    // Swap in board array
    board[blankPos.r][blankPos.c] = id;
    board[tilePos.r][tilePos.c] = "blank";

    // Update only two tiles
    updateTile(blankPos.r, blankPos.c);
    updateTile(tilePos.r, tilePos.c);

    checkWin();
}

// ---------------------------
//  WIN LOGIC (unchanged)
// ---------------------------

function checkWin() {
    const solved =
        board[0][0] === "v1" &&
        board[0][1] === "v2" &&
        board[0][2] === "v3" &&
        board[0][3] === "blank" &&
        board[1][0] === "v5" &&
        board[1][1] === "v6" &&
        board[1][2] === "v7" &&
        board[1][3] === "v8";

    if (!solved) return;

    const blankPos = findTile("blank");

    setTimeout(() => {
        board[blankPos.r][blankPos.c] = "v4";
        updateTile(blankPos.r, blankPos.c);

        const v4tile = document.getElementById("v4");
        if (v4tile) v4tile.classList.add("v4-appear");

        setTimeout(() => {
            document.querySelectorAll(".tile").forEach(t => {
                t.classList.add("fade-out");
            });

            setTimeout(() => {
                document.querySelector(".full-image").classList.add("show");
            }, 100);

            setTimeout(() => {
                document.querySelector(".final-text").classList.add("show");
            }, 800);

            // No tap hint — just go to next page on tap
            document.body.addEventListener("click", goToNextPage, { once: true });

        }, 800);

    }, 100);
}

// ---------------------------
//  CLICK LISTENERS
// ---------------------------

function attachListeners() {
    document.querySelectorAll(".tile").forEach(tile => {
        tile.addEventListener("click", () => {
            if (tile.classList.contains("blank")) return;

            const id = tile.id;
            const tilePos = findTile(id);
            const blankPos = findTile("blank");

            if (isAdjacent(tilePos, blankPos)) {
                moveTile(id);
            } else {
                shake(tile);
            }
        });
    });
}

// ---------------------------
//  SHUFFLING (4–6 MOVES)
// ---------------------------

function shuffleBoard(minMoves = 4, maxMoves = 6) {
    const moves = Math.floor(Math.random() * (maxMoves - minMoves + 1)) + minMoves;

    let lastMoved = null;

    for (let i = 0; i < moves; i++) {
        const blank = findTile("blank");

        const neighbors = [];
        if (blank.r > 0) neighbors.push(board[blank.r - 1][blank.c]);
        if (blank.r < SIZE - 1) neighbors.push(board[blank.r + 1][blank.c]);
        if (blank.c > 0) neighbors.push(board[blank.r][blank.c - 1]);
        if (blank.c < SIZE - 1) neighbors.push(board[blank.r][blank.c + 1]);

        const filtered = neighbors.filter(id => id !== lastMoved);
        const choices = filtered.length ? filtered : neighbors;

        const randomTile = choices[Math.floor(Math.random() * choices.length)];

        lastMoved = randomTile;
        moveTile(randomTile);
    }
}

// ---------------------------
//  INITIALIZATION
// ---------------------------

function initBoard() {
    board = [
        ["v1", "v2", "v3", "blank"],
        ["v5", "v6", "v7", "v8"],
        ["v9", "v10", "v11", "v12"],
        ["v13", "v14", "v15", "v16"]
    ];

    createBoardDOM();
    updateBoardDOM();
    attachListeners();
    shuffleBoard(4, 6);
}

initBoard();

function goToNextPage() {
    window.location.href = "page4.html";
}
