const target = document.getElementById("target");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameArea = document.getElementById("gameArea");

let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;
let gameRunning = false;

function randomPosition() {
  const maxX = gameArea.clientWidth - target.clientWidth;
  const maxY = gameArea.clientHeight - target.clientHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  target.style.left = randomX + "px";
  target.style.top = randomY + "px";
}

target.addEventListener("click", () => {
  if (!gameRunning) return;

  score++;
  scoreDisplay.textContent = score;
  randomPosition();
});

function startGame() {
  if (gameRunning) return;

  score = 0;
  timeLeft = 30;
  gameRunning = true;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  randomPosition();

  gameInterval = setInterval(randomPosition, 1000);

  timerInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  gameRunning = false;
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  alert("Game Over! Your score: " + score);
}