const board = document.getElementById("board");
const size = 8;

/* =======================
   VARIABLES GLOBALES
======================= */
let pieces = [];
let selectedPiece = null;

let currentPlayer = "red";

let score = {
  red: 0,
  blue: 0
};

/* =======================
   CREATION DU PLATEAU
======================= */
function createBoard() {

  board.innerHTML = "";

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {

      const cell = document.createElement("div");
      cell.classList.add("cell");

      if ((row + col) % 2 === 0)
        cell.classList.add("white");
      else
        cell.classList.add("black");

      cell.dataset.row = row;
      cell.dataset.col = col;

      cell.addEventListener("click", movePiece);

      board.appendChild(cell);
    }
  }
}

/* =======================
   INITIALISER PIECES
======================= */
function initPieces() {

  pieces = [];

  // rouges en haut
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < size; col++) {
      if ((row + col) % 2 !== 0)
        pieces.push({ row, col, color: "red" });
    }
  }

  // bleues en bas
  for (let row = 5; row < 8; row++) {
    for (let col = 0; col < size; col++) {
      if ((row + col) % 2 !== 0)
        pieces.push({ row, col, color: "blue" });
    }
  }
}

/* =======================
   AFFICHER PIECES
======================= */
function renderPieces() {

  document.querySelectorAll(".piece").forEach(p => p.remove());

  pieces.forEach(piece => {

    const cell = document.querySelector(
      `.cell[data-row="${piece.row}"][data-col="${piece.col}"]`
    );

    if (!cell) return;

    const div = document.createElement("div");
    div.classList.add("piece", piece.color);

    div.addEventListener("click", function (e) {
      e.stopPropagation();
      selectedPiece = piece;
      console.log("Sélection :", piece);
    });

    cell.appendChild(div);
  });

  updateScore();
}

/* =======================
   SCORE
======================= */
function updateScore() {
  const scoreBox = document.getElementById("score");
  if (scoreBox) {
    scoreBox.innerText =
      `Tour : ${currentPlayer} | Rouge: ${score.red} | Bleu: ${score.blue}`;
  }
}

/* =======================
   DEPLACEMENT + CAPTURE
======================= */
function movePiece(e) {

  if (!selectedPiece) return;

  if (selectedPiece.color !== currentPlayer) {
    document.writeln("<h3 style='color: antiquewhite;'>Ce n'est pas ton tour !</h3>");
    return;
  }

  const newRow = Number(e.currentTarget.dataset.row);
  const newCol = Number(e.currentTarget.dataset.col);

  const rowDiff = newRow - selectedPiece.row;
  const colDiff = newCol - selectedPiece.col;

  const target = pieces.find(p => p.row === newRow && p.col === newCol);

  // =========================
  // CAPTURE (manger une pièce)
  // =========================
  if (target && target.color !== selectedPiece.color) {

    const midRow = selectedPiece.row + rowDiff / 2;
    const midCol = selectedPiece.col + colDiff / 2;

    const between = pieces.find(p => p.row === midRow && p.col === midCol);

    if (between) {

      pieces = pieces.filter(p => p !== between);

      score[currentPlayer]++;

      console.log("Pièce mangée !");
    }
  }

  // =========================
  // DEPLACEMENT
  // =========================
  selectedPiece.row = newRow;
  selectedPiece.col = newCol;

  // changer joueur
  currentPlayer = currentPlayer === "red" ? "blue" : "red";

  selectedPiece = null;

  renderPieces();

  // fetch("/save");
  // fetch("/load");
}



/* =======================
   INITIALISATION
======================= */
createBoard();
initPieces();
renderPieces();
let piece = [];

const div = document.createElement("div");
div.classList.add("piece", piece.color);
div.addEventListener("click", function (e) {
  e.stopPropagation();
  selectedPiece = piece;

  // enlever ancien highlight
  document.querySelectorAll(".piece")
    .forEach(p => p.classList.remove("selected"));

  // ajouter highlight
  div.classList.add("selected");
});