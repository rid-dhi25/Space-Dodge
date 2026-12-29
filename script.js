
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// GAME SCREEN SIZE
canvas.width = 700;
canvas.height = 500;


// PLAYER
const player = {
    x: 330,
    y: 420,
    width: 40,
    height: 60,
    speed: 5
};


// METEOR VARIABLES
let meteors = [];

let meteorSpeed = 3;

let meteorTimer = 0;

let meteorSpawnRate = 60;


// GAME VARIABLES
let gameStarted = false;

let gameOver = false;

let score = 0;

let startTime = 0;

let elapsedTime = 0;

let difficultyLevel = 1;


// KEYBOARD CONTROLS
const keys = {};

document.addEventListener("keydown", function(event) {

    keys[event.key] = true;

});

document.addEventListener("keyup", function(event) {

    keys[event.key] = false;

});


// DRAW BACKGROUND
function drawBackground() {

    ctx.fillStyle = "#030817";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw small stars
    ctx.fillStyle = "white";

    for (let i = 0; i < 60; i++) {

        let x = (i * 97) % canvas.width;

        let y = (i * 53) % canvas.height;

        ctx.fillRect(x, y, 2, 2);

    }

}


// DRAW PLAYER
function drawPlayer() {

    ctx.fillStyle = "#00d9ff";

    ctx.beginPath();

    ctx.moveTo(
        player.x + player.width / 2,
        player.y
    );

    ctx.lineTo(
        player.x,
        player.y + player.height
    );

    ctx.lineTo(
        player.x + player.width,
        player.y + player.height
    );

    ctx.closePath();

    ctx.fill();

}


// UPDATE PLAYER POSITION
function updatePlayer() {

    if (
        (keys["ArrowLeft"] || keys["a"]) &&
        player.x > 0
    ) {

        player.x -= player.speed;

    }

    if (
        (keys["ArrowRight"] || keys["d"]) &&
        player.x + player.width < canvas.width
    ) {

        player.x += player.speed;

    }

}


// CREATE METEOR
function createMeteor() {

    const meteor = {

        x: Math.random() * (canvas.width - 35),

        y: -35,

        width: 35,

        height: 35,

        speed: meteorSpeed + Math.random() * 2

    };

    meteors.push(meteor);

}


// DRAW METEORS
function drawMeteors() {

    for (let meteor of meteors) {

        // Meteor body
        ctx.fillStyle = "#A5A5A5";

        ctx.beginPath();

        ctx.arc(
            meteor.x + meteor.width / 2,
            meteor.y + meteor.height / 2,
            meteor.width / 2,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Dark center
        ctx.fillStyle = "#555555";

        ctx.beginPath();

        ctx.arc(
            meteor.x + 12,
            meteor.y + 12,
            5,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

}


// UPDATE METEORS
function updateMeteors() {

    meteorTimer++;

    // Create meteor based on spawn rate
    if (meteorTimer >= meteorSpawnRate) {

        createMeteor();

        meteorTimer = 0;

    }

    // Move meteors downwards
    for (let meteor of meteors) {

        meteor.y += meteor.speed;

    }

    // Remove meteors outside the screen
    meteors = meteors.filter(function(meteor) {

        return meteor.y < canvas.height;

    });

}


// COLLISION DETECTION
function checkCollision() {

    for (let meteor of meteors) {

        if (

            player.x < meteor.x + meteor.width &&

            player.x + player.width > meteor.x &&

            player.y < meteor.y + meteor.height &&

            player.y + player.height > meteor.y

        ) {

            return true;

        }

    }

    return false;

}


// UPDATE TIMER AND SCORE
function updateTimer() {

    elapsedTime = Math.floor(

        (Date.now() - startTime) / 1000

    );

    score = elapsedTime * 10;

}


// UPDATE DIFFICULTY
function updateDifficulty() {

    difficultyLevel = Math.floor(elapsedTime / 10) + 1;

    // Increase meteor speed
    meteorSpeed = Math.min(

        3 + (difficultyLevel - 1) * 0.7,

        10

    );

    // Increase meteor frequency
    meteorSpawnRate = Math.max(

        60 - (difficultyLevel - 1) * 5,

        15

    );

}


// UPDATE GAME INFORMATION
function updateGameInfo() {

    document.getElementById("score").textContent = score;

    document.getElementById("timer").textContent = elapsedTime;

    document.getElementById("level").textContent = difficultyLevel;

}


// DRAW GAME OVER SCREEN
function drawGameOver() {

    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Game Over heading
    ctx.fillStyle = "#ff4444";

    ctx.font = "bold 50px Arial";

    ctx.textAlign = "center";

    ctx.fillText(

        "GAME OVER",

        canvas.width / 2,

        canvas.height / 2

    );

    // Restart message
    ctx.fillStyle = "white";

    ctx.font = "20px Arial";

    ctx.fillText(

        "Click RESTART to play again",

        canvas.width / 2,

        canvas.height / 2 + 45

    );

}


// MAIN GAME FUNCTION
function draw() {

    drawBackground();

    if (!gameOver) {

        updatePlayer();

        updateMeteors();

        updateTimer();

        updateDifficulty();

        // Check collision
        if (checkCollision()) {

            gameOver = true;

        }

    }

    drawMeteors();

    drawPlayer();

    updateGameInfo();

    if (gameOver) {

        drawGameOver();

    }

    requestAnimationFrame(draw);

}


// START BUTTON
document.getElementById("startBtn").addEventListener("click", function() {

    if (!gameStarted) {

        gameStarted = true;

        startTime = Date.now();

        draw();

    }

});


// RESTART BUTTON
document.getElementById("restartBtn").addEventListener("click", function() {

    player.x = 330;

    player.y = 420;

    meteors = [];

    meteorTimer = 0;

    meteorSpeed = 3;

    meteorSpawnRate = 60;

    score = 0;

    elapsedTime = 0;

    difficultyLevel = 1;

    startTime = Date.now();

    gameOver = false;

    gameStarted = true;

});
