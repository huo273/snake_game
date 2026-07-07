const board = document.getElementById("game-board");
const ctx = board.getContext("2d");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("best-score");
const statusEl = document.getElementById("status");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const restartBtn = document.getElementById("restart-btn");

const tileSize = 21;
const tileCount = board.width / tileSize;
const initialSpeed = 140;
const minSpeed = 75;
const speedStep = 4;
const bestScoreKey = "snake-best-score";

let snake;
let direction;
let nextDirection;
let food;
let score;
let gameLoop = null;
let gameStarted = false;
let isPaused = false;
let currentSpeed = initialSpeed;

function loadBestScore() {
  const saved = window.localStorage.getItem(bestScoreKey);
  return saved ? Number(saved) : 0;
}

let bestScore = loadBestScore();
bestScoreEl.textContent = String(bestScore);

function randomPosition() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };
}

function placeFood() {
  let nextFood = randomPosition();

  while (snake.some((segment) => segment.x === nextFood.x && segment.y === nextFood.y)) {
    nextFood = randomPosition();
  }

  food = nextFood;
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  currentSpeed = initialSpeed;
  isPaused = false;
  gameStarted = false;
  clearInterval(gameLoop);
  gameLoop = null;
  placeFood();
  updateScore();
  setStatus("点击“开始游戏”开始。");
  draw();
}

function updateScore() {
  scoreEl.textContent = String(score);

  if (score > bestScore) {
    bestScore = score;
    bestScoreEl.textContent = String(bestScore);
    window.localStorage.setItem(bestScoreKey, String(bestScore));
  }
}

function setStatus(message) {
  statusEl.textContent = message;
}

function startGame() {
  if (gameStarted && !isPaused) {
    return;
  }

  if (!gameStarted) {
    gameStarted = true;
    setStatus("游戏进行中，保持节奏。");
  } else {
    isPaused = false;
    setStatus("已继续游戏。");
  }

  clearInterval(gameLoop);
  gameLoop = setInterval(update, currentSpeed);
}

function pauseGame() {
  if (!gameStarted) {
    return;
  }

  if (isPaused) {
    startGame();
    return;
  }

  isPaused = true;
  clearInterval(gameLoop);
  setStatus("游戏已暂停，按空格或点击按钮继续。");
}

function restartGame() {
  resetGame();
  startGame();
}

function update() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  const hitWall =
    head.x < 0 || head.x >= tileCount ||
    head.y < 0 || head.y >= tileCount;

  const hitSelf = snake.some((segment) => segment.x === head.x && segment.y === head.y);

  if (hitWall || hitSelf) {
    clearInterval(gameLoop);
    gameStarted = false;
    setStatus(`游戏结束，最终得分 ${score}。点击“重新开始”再来一局。`);
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    currentSpeed = Math.max(minSpeed, initialSpeed - score * speedStep);
    updateScore();
    placeFood();
    clearInterval(gameLoop);
    gameLoop = setInterval(update, currentSpeed);
    setStatus("吃到食物了，速度提升。");
  } else {
    snake.pop();
  }

  draw();
}

function drawRoundedTile(x, y, color, radius = 6) {
  const px = x * tileSize;
  const py = y * tileSize;
  const size = tileSize - 2;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(px + 1 + radius, py + 1);
  ctx.arcTo(px + size + 1, py + 1, px + size + 1, py + size + 1, radius);
  ctx.arcTo(px + size + 1, py + size + 1, px + 1, py + size + 1, radius);
  ctx.arcTo(px + 1, py + size + 1, px + 1, py + 1, radius);
  ctx.arcTo(px + 1, py + 1, px + size + 1, py + 1, radius);
  ctx.closePath();
  ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, board.width, board.height);

  drawRoundedTile(food.x, food.y, "#ff5964", 9);

  snake.forEach((segment, index) => {
    const color = index === 0 ? "#ffd166" : "#7bd389";
    drawRoundedTile(segment.x, segment.y, color);
  });

  const eyeOffsetX = direction.x === 0 ? 4 : direction.x > 0 ? 13 : 7;
  const eyeOffsetY = direction.y === 0 ? 6 : direction.y > 0 ? 13 : 7;
  const secondEyeX = direction.y === 0 ? eyeOffsetX : eyeOffsetX + 6;
  const secondEyeY = direction.x === 0 ? eyeOffsetY : eyeOffsetY + 6;

  ctx.fillStyle = "#2f241d";
  ctx.beginPath();
  ctx.arc(snake[0].x * tileSize + eyeOffsetX, snake[0].y * tileSize + eyeOffsetY, 2, 0, Math.PI * 2);
  ctx.arc(snake[0].x * tileSize + secondEyeX, snake[0].y * tileSize + secondEyeY, 2, 0, Math.PI * 2);
  ctx.fill();
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (key === " ") {
    event.preventDefault();
    pauseGame();
    return;
  }

  const moves = {
    arrowup: { x: 0, y: -1 },
    w: { x: 0, y: -1 },
    arrowdown: { x: 0, y: 1 },
    s: { x: 0, y: 1 },
    arrowleft: { x: -1, y: 0 },
    a: { x: -1, y: 0 },
    arrowright: { x: 1, y: 0 },
    d: { x: 1, y: 0 },
  };

  const move = moves[key];
  if (!move) {
    return;
  }

  const isReverse = move.x === -direction.x && move.y === -direction.y;
  if (!isReverse) {
    nextDirection = move;
  }

  if (!gameStarted && !isPaused) {
    startGame();
  }
});

startBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", pauseGame);
restartBtn.addEventListener("click", restartGame);

resetGame();
