let gameStart = false;
let dialoguePlay = false;
let gameLevel = 0;

let level = ``;

const msgLibrary = [
    { start: `Huh? W...w..where am i?` },
    {look: `Let's see now, there should be a tool here..`},
    {trapdoorUnopen: `I need something to pry this open with..`}
]

const root = document.querySelector(`#root`);
const imageBox = document.querySelector(`#imageBox`);
const startBtnCont = document.querySelector(`#startBtnCont`);
const startBtn = document.querySelector(`#startBtn`);

function startGame() {
    imageBox.removeChild(startBtnCont);
    imageBox.removeAttribute(`class`);
    imageBox.setAttribute(`class`, `attic`)
    level = `attic`;
    gameLevel++;
    console.log(gameStart);
    console.log(gameLevel);
};

function dialogue(say) {
    const dialogue = document.createElement(`div`);
    dialogue.setAttribute(`class`, `dialogues`);
    dialogue.addEventListener(`click`, () => {
        imageBox.removeChild(dialogue);
    });
    const p = document.createElement(`p`);
    p.textContent = say;
    dialogue.appendChild(p);
    imageBox.appendChild(dialogue);
}

startBtn.addEventListener(`click`, () => {
    startGame();
    dialogue(msgLibrary[0].start);
});

