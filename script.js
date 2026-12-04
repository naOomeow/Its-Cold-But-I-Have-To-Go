let gameStart = false;
let dialoguePlay = false;

let level = ``;

//Dialogue Messages
const msgLibrary = {
    start: `Huh? W...w..where am i?`,
    look: `Let's see now, there should be a tool here..` ,
    trapDoorUnopen: `I need something to pry this open with..`,
    window: `Its snowing... It looks cold out.` 
    
};

const root = document.querySelector(`#root`);
const imageBox = document.querySelector(`#imageBox`);
const startBtnCont = document.querySelector(`#startBtnCont`);
const startBtn = document.querySelector(`#startBtn`);

function startGame() {
    imageBox.removeChild(startBtnCont);
    imageBox.removeAttribute(`class`);
    imageBox.setAttribute(`class`, `attic`)
    level = `attic`;
    console.log(gameStart);
};

//use this for all dialogues
function dialogue(say) {
    if (dialoguePlay !== false) {
        return;
    }
    const dialogueBox = document.createElement(`div`);
    dialogueBox.setAttribute(`class`, `dialogues`);
    dialogueBox.addEventListener(`click`, () => {
        imageBox.removeChild(dialogueBox);
        dialoguePlay = false;
        atticItems();
    });
    const p = document.createElement(`p`);
    p.textContent = say;
    dialogueBox.appendChild(p);
    imageBox.appendChild(dialogueBox);
    dialoguePlay = true;
}

startBtn.addEventListener(`click`, () => {
    gameStart = true;
    startGame();
    dialogue(msgLibrary["start"]);
});


function atticWindow(msg) {
    const window = document.createElement(`div`);
    window.style.height = `30%`;
    window.style.width = `20%`;
    window.style.position = `absolute`;
    window.style.left = `40%`;
    window.style.top = `19%`;
    imageBox.appendChild(window);
    window.addEventListener(`click`, () => {
        dialogue(msg);
    });
}

function atticItems() {
    if (dialoguePlay !== true) {
        atticWindow(msgLibrary["window"]);
    }
}