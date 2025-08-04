
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let farmerImg = new Image();
farmerImg.src = "assets/farmer.png";

let enemyImg = new Image();
enemyImg.src = "assets/enemy.png";

let shootSound = new Audio("assets/shoot.wav");
let hitSound = new Audio("assets/hit.wav");

let bullets = [];
let enemies = [];
let score = 0;
let gameOver = false;

const farmer = {
    x: 200,
    y: 500,
    width: 64,
    height: 64,
    speed: 5
};

function drawFarmer() {
    ctx.drawImage(farmerImg, farmer.x, farmer.y, farmer.width, farmer.height);
}

function drawBullets() {
    ctx.fillStyle = "#00ffff";
    bullets.forEach((b, i) => {
        b.y -= 8;
        ctx.fillRect(b.x, b.y, 5, 10);
        if (b.y < 0) bullets.splice(i, 1);
    });
}

function drawEnemies() {
    enemies.forEach((e, i) => {
        e.y += 2 + score / 100;
        ctx.drawImage(enemyImg, e.x, e.y, 48, 48);
        if (e.y > canvas.height) {
            gameOver = true;
        }
    });
}

function detectCollisions() {
    enemies.forEach((e, ei) => {
        bullets.forEach((b, bi) => {
            if (b.x < e.x + 48 && b.x + 5 > e.x && b.y < e.y + 48 && b.y + 10 > e.y) {
                enemies.splice(ei, 1);
                bullets.splice(bi, 1);
                score += 10;
                hitSound.play();
            }
        });
    });
}

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.fillText("Game Over", 160, 320);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#a7e7a7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawFarmer();
    drawBullets();
    drawEnemies();
    detectCollisions();

    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);

    requestAnimationFrame(gameLoop);
}

setInterval(() => {
    if (!gameOver) {
        enemies.push({ x: Math.random() * 432, y: -48 });
    }
}, 1000);

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && farmer.x > 0) farmer.x -= farmer.speed;
    if (e.key === "ArrowRight" && farmer.x < canvas.width - farmer.width) farmer.x += farmer.speed;
    if (e.key === " ") {
        bullets.push({ x: farmer.x + farmer.width / 2 - 2.5, y: farmer.y });
        shootSound.play();
    }
});

window.onload = () => {
    document.getElementById("bgm").volume = 0.3;
    gameLoop();
};
