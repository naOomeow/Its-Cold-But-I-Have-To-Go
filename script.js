let gameStart = false;
let dialoguePlay = false;
let level = ``;

const states = {
    dusterPicked: false,
    cobWebRemoved: false,
    crowBarPicked: false,
    roomDoorOpen: false,
    dinoImageViewed: false,
};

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
    crowBar: `Now we're talking, this will do.`,
    toys: `Huh... They really are familiar...`,

};

const toolBoxMsg = {
    screwDriver: `That wont do much...`,
    hammer: `A hammer would do... But not this one..`,
    other: `A lockpick?`,
    duster: `I have a feeling... Those cobwebs are hiding something...`,
    duster2: `I should clear them out and check...`,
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

function clearInteractionButtons() {
    while (interactionScreen.firstChild) {
        interactionScreen.removeChild(interactionScreen.firstChild);
    };
};

//function to change background image
function changeBackground(classId, additional = null) {
    imageBox.removeAttribute(`class`);
    imageBox.setAttribute(`class`, classId);
    if (additional) {
        additional();
    }
};

function createScreenElement(height, width, left, top, msg, onClose = null) {
    const element = document.createElement(`button`);
    element.style.height = height;
    element.style.width = width;
    element.style.position = `absolute`;
    element.style.left = left;
    element.style.top = top;
    element.style.backgroundColor = `#00000000`; 
    element.style.border = `none`;
    element.type = `button`;
    element.style.cursor = `pointer`;
    element.style.padding = `0px`;
    element.setAttribute(`class`, `clickies`); // dory_
    element.onclick = () => {
        if (msg !== null) {
            dialogue(msg, onClose);        
        } else {
            onClose();
        }
    };
    interactionScreen.appendChild(element);
    return element;
};

function cobWebInteraction() {
    dialogue(`i should clean these`, () => {
        changeBackground(`cobRemoved`);
        const cobWeb = document.querySelector(`#cobWeb`);
        cobWeb.remove();
        states["cobWebRemoved"] = true;
        clearInteractionButtons();
        atticItems();
    });
};

function crowBarInteraction() {
    changeBackground(`pickedCrowbar`);
    const crowbar = document.querySelector(`#crowbar`);
    states["crowBarPicked"] = true;
    crowbar.remove();
    clearInteractionButtons()
    atticItems();
};

//Load new room
function moveToRoomOne() {
    clearInteractionButtons();
    changeBackground(`roomOneDoor`);
    level2buttons();
};

function returnToysBox() {
    clearInteractionButtons();
    imageBox.removeAttribute(`class`);
    if (states["cobWebRemoved"] && states["crowBarPicked"] === false) {
        changeBackground(`cobRemoved`)    
    } else if (states["crowBarPicked"] === true) {
        changeBackground(`pickedCrowbar`)
    } else {
        changeBackground(`attic`)
    };
    atticItems();
};

function toyBoxInteractions() {
    const backbtn = createScreenElement(`10%`, `100%`, `0%`, `90%`, null, returnToysBox);
    backbtn.classList.add(`icon`);
    backbtn.classList.add(`backButton`);
}

function toysBoxView() {
    clearInteractionButtons();
    changeBackground(`toysBox`);
    dialogue(msgLibrary["toys"]);
    toyBoxInteractions();
};


//height, width, left, top, msg
function atticItems() {
    createScreenElement(`30%`, `20%`, `40%`, `16%`, msgLibrary["window"] );
    if (states["crowBarPicked"] === true) {
        level = `room1`;
        createScreenElement(`16%`, `25%`, `38%`, `58%`, msgLibrary["trapDoorOpen"], moveToRoomOne);        
    } else{
        createScreenElement(`16%`, `25%`, `38%`, `58%`, msgLibrary["trapDoorUnopen"]); 
    };
    createScreenElement(`15%`, `25%`, `6%`, `40%`, msgLibrary["toolBox"], toolBoxView);
    createScreenElement(`25%`, `15%`, `3%`, `60%`, msgLibrary["furniture1"]);
    createScreenElement(`25%`, `10%`, `89%`, `67%`, msgLibrary["furniture2"]);
    if (states["cobWebRemoved"] === false) {
        const cobWeb = createScreenElement(`25%`, `10%`, `90%`, `20%`, msgLibrary["cobWebUnclean"], states["dusterPicked"]? cobWebInteraction : null);
        cobWeb.setAttribute(`id`, `cobWeb`);
    } else if(states["cobWebRemoved"] === true && states["crowBarPicked"] === false){
        const crowbar = createScreenElement(`10%`, `11%`, `88%`, `20%`, msgLibrary["crowBar"], crowBarInteraction);
        crowbar.setAttribute(`id`, `crowbar`);
    } 
    createScreenElement(`15%`, `15%`, `85%`, `50%`, msgLibrary["toyBox"], toysBoxView);
};

//toolbox
function dusterSeq() {
    dialogue(toolBoxMsg["duster2"]);
    let duster = document.querySelector(`#duster`);
    duster.remove();
    changeBackground(`toolBoxNoDuster`);
    states["dusterPicked"] = true;
}
//after get the duster
function toolBoxReturn() {
    clearInteractionButtons();
    if (states["cobWebRemoved"] === false) {
        changeBackground(`attic`)
    } else if((states["cobWebRemoved"]=== true) && (states["crowBarPicked"] === false)){
        changeBackground(`cobRemoved`)
    } else if((states["cobWebRemoved"] === true) && (states["crowBarPicked"] === true)){
        changeBackground(`pickedCrowbar`)
    };
    atticItems();
};
//height, width, left, top, msg
function toolBoxInteractionScreen() {
    createScreenElement(`15%`, `46%`, `43%`, `22%`, toolBoxMsg["hammer"]);
    const screwD = createScreenElement(`10%`, `25%`, `10%`, `41%`, toolBoxMsg["screwDriver"]);
    screwD.style.transform = `skewY(-5deg)`; 
    createScreenElement(`10%`, `25%`, `60%`, `39%`, toolBoxMsg["other"]);
    if (states["dusterPicked"] !== true) {
        const duster = createScreenElement(`20%`, `58%`, `38%`, `53%`, toolBoxMsg["duster"], dusterSeq);
        duster.style.transform = `skewY(5deg)`;
        duster.setAttribute(`id`, `duster`);
    }
    const backbtn = createScreenElement(`15%`, `100%`, `0%`, `80%`, null, toolBoxReturn);
    backbtn.classList.add(`icon`);
    backbtn.classList.add(`backButton`);
};

function toolBoxView() {
    console.log(`looking into tool box`);
    if (states["dusterPicked"] !== true) {
        changeBackground(`toolBox`)
    } else{
        changeBackground(`toolBoxNoDuster`)
    }
    clearInteractionButtons();
    toolBoxInteractionScreen();
};

//Level 2 The Room
const msgLibrary2 = {
    doorUnopen : `The door is locked... Maybe i need to find a key`,
    doorUnopen2 : `I SHOULD really try to look every where`,
    doorOpen: `I need to be careful...`,
    trophies: `I used to get lots of trophies as a kid too...`,
    hanger: `Thats a weird coat hanger.. Theres nothing in the bag too..`,
    trashbin: `The key couldnt be in the trash..`,
    photoPeople: `This photo is messed up, and Nothing is beind the frame..`,
    photoLook: `Nothing Behind the frame, Cute Kitty.`,
    photoCat: `Reminds me of milo back home...`,
    photoDino: `Whats this..`,
    photoDino2: `What the hell!!!`,
    photoDino3: `I need to get out...`,
    lookRight: `*Looks Right*`,
    lookRight2: `I... Need to leave soon...`,
    doorOpen2: `The door Opened?`,
};

function doorUnopenSeq() {
    dialogue(msgLibrary2["doorUnopen2"]);
};

function returnToRoom() {
    clearInteractionButtons();
    level2buttons();
    changeBackground(`roomOneDoor`);
};

function returnToRoomDoorOpen() {
    clearInteractionButtons();
    level2buttons();
    changeBackground(`roomOneDoorOpen`);
    dialogue(msgLibrary2["doorOpen2"]);
}

function lookPhotoPeople() {
    changeBackground(`peoplePhoto`);
    clearInteractionButtons();
    const backbtn = createScreenElement(`10%`, `100%`, `0%`, `90%`, null,states["roomDoorOpen"] === true ? returnToRoomDoorOpen : returnToRoom);
    backbtn.classList.add(`icon`);
    backbtn.classList.add(`backButton`);
};

function lookPhotoDino() {
    clearInteractionButtons();
    function changeBackgroundDino() {
        changeBackground(`dinoPhoto2`, () => dialogue(msgLibrary2["photoDino3"]))
        states["dinoImageViewed"] = true;
    };
    if (states["dinoImageViewed"] === false) {
        changeBackground(`dinoPhoto`);
        dialogue(msgLibrary2["photoDino"], changeBackgroundDino);
    } else if(states["dinoImageViewed"] === true){
        changeBackgroundDino();
    };
    const backbtn = createScreenElement(`10%`, `100%`, `0%`, `90%`, null, states["roomDoorOpen"]? returnToRoomDoorOpen : returnToRoom);
    backbtn.classList.add(`icon`);
    backbtn.classList.add(`backButton`);
};

function lookPhotoCat() {
    changeBackground(`catPhoto`);
    clearInteractionButtons();
    dialogue(msgLibrary2["photoCat"]);
    const backbtn = createScreenElement(`10%`, `100%`, `0%`, `90%`, null, states["roomDoorOpen"]? returnToRoomDoorOpen : returnToRoom);
    backbtn.classList.add(`icon`);
    backbtn.classList.add(`backButton`);
};

function lookRight() {
    changeBackground(`roomRight`);
    clearInteractionButtons();
    states["roomDoorOpen"] = true;
    dialogue(msgLibrary2["lookRight2"], states["roomDoorOpen"]? returnToRoomDoorOpen : returnToRoom)
};

function goNextRoom() {
    changeBackground(`stairWay`);
    clearInteractionButtons();
};

//height, width, left, top, msg, function
function level2buttons() {
    if (states["roomDoorOpen"]) {
        createScreenElement(`51%`, `19%`, `6%`, `15%`, msgLibrary2["doorOpen"], goNextRoom); //add function to go to next level.
    } else {
        createScreenElement(`51%`, `19%`, `6%`, `15%`, msgLibrary2["doorUnopen"], doorUnopenSeq);    
    };
    createScreenElement(`12%`, `20%`, `33%`, `15%`, msgLibrary2["trophies"]);
    createScreenElement(`10%`, `7%`, `63%`, `19%`, msgLibrary2["photoPeople"], lookPhotoPeople);
    createScreenElement(`12%`, `13%`, `72%`, `28%`, msgLibrary2["photoDino"], lookPhotoDino);
    createScreenElement(`6%`, `10%`, `78%`, `18%`, msgLibrary2["photoLook"], lookPhotoCat);
    createScreenElement(`12%`, `6%`, `28%`, `56%`, msgLibrary2["trashbin"]);
    createScreenElement(`26%`, `9%`, `34%`, `30%`, msgLibrary2["hanger"]);
    const rightbtn = createScreenElement(`10%`, `8%`, `90%`, `56%`,msgLibrary2["lookRight"], lookRight);
    rightbtn.classList.add(`icon`);
    rightbtn.classList.add(`rightButton`);
};
