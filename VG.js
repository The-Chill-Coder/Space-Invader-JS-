const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const playerImg = new Image();
playerImg.src = 'ship.png';

const bulletImg = new Image();
bulletImg.src = 'missile.png';

const enemyImg = new Image();
enemyImg.src = 'alien.png';

// Game variables
let playerX = 370;
const playerY = 480;
let playerSpeed = 0;

const bulletSpeed = 10;
let bulletX = 0;
let bulletY = 480;
let bulletState = "ready";

const numEnemies = 6;
let enemies = [];

let score = 0;
let gameOver = false;

// Load sounds
const shootSound = document.getElementById("shootSound");
const popSound = document.getElementById("popSound");

function resetGame() {
  playerX = 370;
  playerSpeed = 0;
  bulletY = 480;
  bulletState = "ready";
  score = 0;
  gameOver = false;
  enemies = [];
  for (let i = 0; i < numEnemies; i++) {
    enemies.push({
      x: Math.random() * 735,
      y: Math.random() * 100 + 50,
      dx: 4,
      dy: 40
    });
  }
}

function drawPlayer() {
  ctx.drawImage(playerImg, playerX, playerY);
}

function drawEnemy(enemy) {
  ctx.drawImage(enemyImg, enemy.x, enemy.y);
}

function fireBullet(x, y) {
  bulletState = "fire";
  ctx.drawImage(bulletImg, x + 16, y + 10);
}

function isCollision(ex, ey, bx, by) {
  const dist = Math.sqrt((ex - bx) ** 2 + (ey - by) ** 2);
  return dist < 27;
}

function drawScore() {
  ctx.fillStyle = "#fff";
  ctx.font = "32px Arial";
  ctx.fillText("Score: " + score, 10, 30);
}

function drawGameOver() {
  ctx.fillStyle = "#ffffffff";
  ctx.font = "64px Arial";
  ctx.fillText("GAME OVER", 200, 250);
  ctx.font = "32px Arial";
  ctx.fillText("Press R to Restart", 250, 330);
}

function updateGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    playerX += playerSpeed;
    if (playerX < 0) playerX = 0;
    if (playerX > 736) playerX = 736;

    drawPlayer();

    // Enemy movement
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];

      if (e.y > playerY - 40) {
        gameOver = true;
        break;
      }

      e.x += e.dx;
      if (e.x <= 0 || e.x >= 736) {
        e.dx *= -1;
        e.y += e.dy;
      }

      if (isCollision(e.x, e.y, bulletX, bulletY)) {
        popSound.play();
        bulletState = "ready";
        bulletY = 480;
        score += 1;
        e.x = Math.random() * 735;
        e.y = Math.random() * 100 + 50;
      }

      drawEnemy(e);
    }

    // Bullet
    if (bulletState === "fire") {
      fireBullet(bulletX, bulletY);
      bulletY -= bulletSpeed;
      if (bulletY <= 0) {
        bulletState = "ready";
        bulletY = 480;
      }
    }

    drawScore();
  } else {
    drawGameOver();
  }

  requestAnimationFrame(updateGame);
}

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    playerSpeed = -5;
  } else if (e.key === "ArrowRight") {
    playerSpeed = 5;
  } else if (e.key === " " && bulletState === "ready") {
    shootSound.play();
    bulletX = playerX;
    bulletState = "fire";
  } else if (e.key === "r" || e.key === "R") {
    resetGame();
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    playerSpeed = 0;
  }
});

// Start the game
resetGame();
updateGame();
