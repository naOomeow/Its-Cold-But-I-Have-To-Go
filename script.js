let gameStart = false;

const root = document.querySelector(`#root`);
const imageBox = document.querySelector(`#imageBox`);
const start = document.querySelector(`#Start`);
const startBtn = document.querySelector(`#startBtn`);

function startGame() {
    gameStart = true;
    imageBox.removeChild(start);
    imageBox.removeAttribute(`class`);
    imageBox.setAttribute(`class`, `attic`)
}

startBtn.addEventListener(`click`, () => {
    startGame();
})