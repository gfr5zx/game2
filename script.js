const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreText = document.getElementById("score");

let snake = [{ x: 200, y: 200 }];
let food = {};
let dx = 20;
let dy = 0;
let gameLoop;
let score = 0;
let gameStarted = false;

function startGame() {
    snake = [{ x: 200, y: 200 }];
    dx = 20;
    dy = 0;
    score = 0;
    scoreText.textContent = score;
    gameStarted = true;

    generateFood();
    clearInterval(gameLoop);
    gameLoop = setInterval(update, 120);
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * 20) * 20,
        y: Math.floor(Math.random() * 20) * 20
    };
}

function update() {
    if (!gameStarted) return;

    let head = { x: snake[0].x + dx, y: snake[0].y + dy };

    if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400) {
        gameOver();
        return;
    }

    for (let s of snake) {
        if (head.x === s.x && head.y === s.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreText.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    ctx.fillStyle = "#052e16";
    ctx.fillRect(0, 0, 400, 400);

    ctx.fillStyle = "#22c55e";
    snake.forEach(s => ctx.fillRect(s.x, s.y, 20, 20));

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);
}

function gameOver() {
    clearInterval(gameLoop);
    gameStarted = false;

    ctx.fillStyle = "white";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over", 120, 200);
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && dy === 0) {
        dx = 0; dy = -20;
    }
    if (e.key === "ArrowDown" && dy === 0) {
        dx = 0; dy = 20;
    }
    if (e.key === "ArrowLeft" && dx === 0) {
        dx = -20; dy = 0;
    }
    if (e.key === "ArrowRight" && dx === 0) {
        dx = 20; dy = 0;
    }
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
