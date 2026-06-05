let heightInput = document.querySelector(".height");
let widthInput = document.querySelector(".width");
const container = document.querySelector(".container");
const colors = document.querySelectorAll(".color");
const reset = document.querySelector(".reset");
const saveChanges = document.querySelector(".save-changes");
const newFrame = document.querySelector(".new-frame");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const continueFrame = document.querySelector(".continue-frame")
const run = document.querySelector(".run");
let penColor = "black";
let penCurr = false;
let fullContainer = false;
let frames = new Array();
let color = () => {};
let currIndex = 0;
let changeSaved = false;
let elements;
heightInput.addEventListener("keydown", 
    (event) => {
        if (event.key == "Enter" && dimValidate(heightInput.value)){
            container.style.height = heightInput.value + "px";
            fillContainer();
        }
    }
)

widthInput.addEventListener("keydown", 
    (event) => {
        if (event.key == "Enter" && dimValidate(widthInput.value)){
            container.style.width = widthInput.value + "px";
            fillContainer();
        }
    }
)

colors.forEach(
    (color) => {
        color.addEventListener("click", () => {
            penColor = color.textContent;})
    }
)

container.setAttribute("tabindex", "0");
container.addEventListener("click", 
    () => {
            if (penCurr){
                color = () => {};
            }
            else {
                color = colorELement;
            }
            penCurr = !penCurr;
    }
)

saveChanges.addEventListener("click",
    () => {
        changeSaved = true;
        for (let i = 0; 
        i < (Number(container.style.height.slice(0,-2)) *
        Number(container.style.width.slice(0, -2)))/16; i++){
            let bgColor = elements[i].style.backgroundColor;
            if (frames[currIndex][i] != bgColor){
                frames[currIndex][i] = bgColor;
            }
        }
        console.log(frames);
    }
)

reset.addEventListener("click", resetBoard)

newFrame.addEventListener("click",
    () => {
        if (changeSaved && currIndex + 1 == frames.length) {
            currIndex++;
            frames[currIndex] = [];
            resetBoard();
        }
        else {
            alert("Changes should be saved before moving to a new frame");
        }
    }
)

continueFrame.addEventListener("click",
    () => {
        if (changeSaved) {
            currIndex++;
            penCurr = false;
            frames[currIndex] = frames[currIndex - 1].slice();
        }
        else{
            alert("Changes should be saved before moving to a new frame");
        }
    }
)

next.addEventListener("click",
    () => {
        if (changeSaved){
        if (currIndex < frames.length - 1 ){
            currIndex++;
            applyFrame(frames[currIndex]);
        }
        else {
            alert("No more frames");
        }}
        else{
            alert("Changes should be saved before moving to a new frame");
        }
    }
)

prev.addEventListener("click",
    () => {
        if (currIndex > 0){
            currIndex--;
            applyFrame(frames[currIndex]);
        }
    }
)

run.addEventListener("click",
    () => {
        let currentIndex = 0;
        setInterval(() => {
            for (let i = 0; 
        i < (Number(container.style.height.slice(0,-2)) *
         Number(container.style.width.slice(0, -2)))/16; i++){
            elements[i].style.backgroundColor = frames[currentIndex][i];
        }
        currentIndex++;
        if (currentIndex == frames.length){
            return;
        }
    }, 120)
    }
)

function dimValidate(str){
    let num = Number(str);
    if (!Number.isNaN(num) && num >= 100 && num <= 400){
        return true;
    }
    else {
        alert ("Invalid input");
        return false;
    }
}

function fillContainer(){
    if (container.style.height && container.style.width && !fullContainer){
        frames[currIndex] = [];
        for (let i = 0; 
        i < (Number(container.style.height.slice(0,-2)) *
         Number(container.style.width.slice(0, -2)))/16; i++){
            let element = document.createElement("div");
            element.setAttribute("style", "width: 4px; height: 4px; background-color: white;");
            element.addEventListener("mouseover",(event) => color(event));
            container.appendChild(element);
            fullContainer = true;
            frames[currIndex].push("white");
        }
        elements = document.querySelectorAll(".container div");
    }
}

function colorELement(event){
    event.target.style.backgroundColor = penColor;
}

function resetBoard(){
    changeSaved = false;
    for (let i = 0; 
    i < (Number(container.style.height.slice(0,-2)) *
    Number(container.style.width.slice(0, -2)))/16; i++){
        elements[i].style.backgroundColor = "white";
        frames[currIndex][i] = "white";
        penColor = "black";
        penCurr = false;
    }
}

function applyFrame(frame){
    for (let i = 0; 
        i < (Number(container.style.height.slice(0,-2)) *
        Number(container.style.width.slice(0, -2)))/16; i++){
            elements[i].style.backgroundColor = frame[i]; 
        }
}