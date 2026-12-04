let gameStart = false;
let dialoguePlay = false;

let level = ``;

//Dialogue Messages
const msgLibrary = {
    start: `Huh? W...w..where am i?`,
    look: `Let's see now, there should be a tool here..` ,
    trapDoorUnopen: `I need something to pry this open with..`,
    trapDoorOpen: `Its open... I can go down now.`,
    window: `Its snowing... It looks cold out.`, 
    cobWebUnclean: `Those look really nasty...`,
    toolBox: `Maybe there is something useful in there...`,
    toyBox: `A box of toys... The Toys look familiar...`,
    furniture1: `Just some old furniture...`,
    furniture2: `More... Stuff...`,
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
    atticItems();
};

//use this for all dialogues
//type 1 = another dialogue, 0 = remove child
function dialogue(say) {
    if (dialoguePlay !== false) {
        return;
    }
    const dialogueBox = document.createElement(`div`);
        dialogueBox.setAttribute(`class`, `dialogues`);
        dialogueBox.addEventListener(`click`, () => {
            imageBox.removeChild(dialogueBox);
            dialoguePlay = false;
    });
    const p = document.createElement(`p`);
    p.textContent = say;
    dialogueBox.appendChild(p);
    imageBox.appendChild(dialogueBox);
    dialoguePlay = true;
};

startBtn.addEventListener(`click`, () => {
    gameStart = true;
    startGame();
    dialogue(msgLibrary["start"]);
});

function createScreenElement(height, width, left, top, msg) {
    const element = document.createElement(`button`);
    element.style.height = height;
    element.style.width = `clamp(100px, ${width}, 400px)`;
    element.style.position = `absolute`;
    element.style.left = left;
    element.style.top = top;
    element.style.backgroundColor = `#00000065`;
    element.style.border = `none`;
    imageBox.appendChild(element);
    element.addEventListener(`click`, () => {
        dialogue(msg);
    });
};

function atticWindow(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function atticTrapDoor(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function furniture1(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function furniture2(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function toyBox(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function cobWeb(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

function toolBox(height, width, left, top, msg) {
    createScreenElement(height, width, left, top, msg);
};

//attic window, height = 30%, width = 20%, left = 40%, top = 19%, msg = msgLibrary["window"]
//height, width, left, top, msg
function atticItems() {
    atticWindow(`30%`, `20%`, `40%`, `16%`, msgLibrary["window"] );
    atticTrapDoor(`16%`, `20%`, `40%`, `58%`, msgLibrary["trapDoorUnopen"]);
    toolBox(`15%`, `18%`, `18%`, `40%`, msgLibrary["toolBox"]);
    furniture1(`25%`, `15%`, `13%`, `60%`, msgLibrary["furniture1"]);
    furniture2(`25%`, `10%`, `78%`, `67%`, msgLibrary["furniture2"]);
    cobWeb(`25%`, `10%`, `78%`, `20%`, msgLibrary["cobWebUnclean"]);
    toyBox(`15%`, `12%`, `75%`, `50%`, msgLibrary["toyBox"]);
};