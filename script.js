let gameStart = false;
let dialoguePlay = false;

let level = ``;

//Dialogue Messages
const msgLibrary = {
    start: `Huh? W...w..where am i?`,
    look: `Let's see now, there could be a tool here.. in this room` ,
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
const interactionScreen = document.querySelector(`#interactionScreen`);
const startBtnCont = document.querySelector(`#startBtnCont`);
const startBtn = document.querySelector(`#startBtn`);

function startGame() {
    interactionScreen.removeChild(startBtnCont);
    interactionScreen.removeAttribute(`class`);
    imageBox.setAttribute(`class`, `attic`)
    level = `attic`;
    console.log(gameStart);
    atticItems();
};

//use this for all dialogues
//type 1 = another dialogue, 0 = remove child
function dialogue(say, onClose = null) {
    if (dialoguePlay !== false) {
        return;
    }
    const dialogueBox = document.createElement(`div`);
        dialogueBox.setAttribute(`class`, `dialogues`);
        dialogueBox.addEventListener(`click`, () => {
            imageBox.removeChild(dialogueBox);
            dialoguePlay = false;
            if (onClose) {
                onClose();
            };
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

function createScreenElement(height, width, left, top, msg, onClose = null) {
    const element = document.createElement(`button`);
    element.style.height = height;
    element.style.width = width;
    element.style.position = `absolute`;
    element.style.left = left;
    element.style.top = top;
    element.style.backgroundColor = `#00000065`;
    element.style.border = `none`;
    element.type = `button`;
    element.style.cursor = `pointer`;
    element.style.padding = `0px`;
    element.setAttribute(`class`, `clickies`); // dory_ 
    element.onclick = () => dialogue(msg, onClose);
    interactionScreen.appendChild(element);
};

function atticWindow(height, width, left, top, msg, onClose) {
    createScreenElement(height, width, left, top, msg , onClose);
};

function atticTrapDoor(height, width, left, top, msg,  onClose) {
    createScreenElement(height, width, left, top, msg,  onClose);
};

function furniture1(height, width, left, top, msg,  onClose) {
    createScreenElement(height, width, left, top, msg,  onClose);
};

function furniture2(height, width, left, top, msg,  onClose) {
    createScreenElement(height, width, left, top, msg,  onClose);
};

function toyBox(height, width, left, top, msg,  onClose) {
    createScreenElement(height, width, left, top, msg,  onClose);
};

function cobWeb(height, width, left, top, msg,  onClose) {
    createScreenElement(height, width, left, top, msg,  onClose);
};

function toolBox(height, width, left, top, msg, onClose) {
    createScreenElement(height, width, left, top, msg, onClose);
};

function toolBoxView() {
    console.log(`looking into tool box`);
};

//attic window, height = 30%, width = 20%, left = 40%, top = 19%, msg = msgLibrary["window"]
//height, width, left, top, msg
function atticItems() {
    atticWindow(`30%`, `20%`, `40%`, `16%`, msgLibrary["window"] );
    atticTrapDoor(`16%`, `25%`, `38%`, `58%`, msgLibrary["trapDoorUnopen"]);
    toolBox(`15%`, `18%`, `10%`, `40%`, msgLibrary["toolBox"], toolBoxView);
    furniture1(`25%`, `15%`, `20px`, `60%`, msgLibrary["furniture1"]);
    furniture2(`25%`, `10%`, `89%`, `67%`, msgLibrary["furniture2"]);
    cobWeb(`25%`, `10%`, `90%`, `20%`, msgLibrary["cobWebUnclean"]);
    toyBox(`15%`, `12%`, `87%`, `50%`, msgLibrary["toyBox"]);
};