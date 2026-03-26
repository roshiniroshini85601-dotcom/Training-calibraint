const dino = document.querySelector(".dino");
const cac = document.querySelector(".cac");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const gameOverText=document.getElementById("gameOverText");

let check;
let scoreInterval;
let score = 0;

let highScore = localStorage.getItem("highScore") || 0;
highScoreEl.textContent = highScore;

let gameStarted=false;

function startGame() {
    gameOverText.style.display="none" ;
    score = 0;
    scoreEl.textContent = score;

    cac.classList.add("move");
    scoreInterval = setInterval(() => {
        score++;
        scoreEl.textContent = score;
    }, 100);

    check = setInterval(() => {
        let dinoBottom = parseInt(
            window.getComputedStyle(dino).getPropertyValue("bottom")
        );

        let cacLeft = parseInt(
            window.getComputedStyle(cac).getPropertyValue("left")
        );

        if (cacLeft > 40 && cacLeft < 100 && dinoBottom < 40) {
            gameOver();
        }
    }, 10);
}
function jump() {
    if (!dino.classList.contains("jump")) {
        dino.classList.add("jump");

        setTimeout(() => {
            dino.classList.remove("jump");
        }, 400);
    }
}

function gameOver() {

    clearInterval(check);
    clearInterval(scoreInterval);

    cac.classList.remove("move");
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        highScoreEl.textContent = highScore;
    }
    gameOverText.style.display="block";
    restartGame();
}
function restartGame() {

    cac.style.left = "600px";

    setTimeout(() => {
        gameStarted=false;
    }, 500);
}
document.addEventListener("keydown", function (event) {
    if (event.code === "Space" || event.code === "ArrowDown"||event.code === "ArrowUp") {
        event.preventDefault();
        if(!gameStarted){
            gameStarted=true;
            startGame();
        }else{
          jump();
        }
    }
});