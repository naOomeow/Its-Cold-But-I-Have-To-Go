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

//height, width, left, top, msg
function atticItems() {
    createScreenElement(`30%`, `20%`, `40%`, `16%`, msgLibrary["window"] );
    createScreenElement(`16%`, `25%`, `38%`, `58%`, msgLibrary["trapDoorUnopen"]);
    createScreenElement(`15%`, `18%`, `10%`, `40%`, msgLibrary["toolBox"], toolBoxView);
    createScreenElement(`25%`, `15%`, `3%`, `60%`, msgLibrary["furniture1"]);
    createScreenElement(`25%`, `10%`, `89%`, `67%`, msgLibrary["furniture2"]);
    createScreenElement(`25%`, `10%`, `90%`, `20%`, msgLibrary["cobWebUnclean"]);
    createScreenElement(`15%`, `12%`, `87%`, `50%`, msgLibrary["toyBox"]);
};

//toolbox
const intScrnBtn = document.querySelectorAll(`.clickies`);

function toolBoxInteractionScreen() {
    
};

function toolBoxView() {
    console.log(`looking into tool box`);
    imageBox.removeAttribute(`class`);
    imageBox.setAttribute(`class`, `toolBox`);
    while (interactionScreen.firstChild) {
        interactionScreen.removeChild(interactionScreen.firstChild);        
    };
    toolBoxInteractionScreen();
};

//after get the duster
function toolBoxReturn() {
    dialogue(`i could use this on the cobweb`);
}