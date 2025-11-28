const liRef = document.querySelectorAll("li")
const ulRef = document.querySelector(".gallery")

const width = liRef[0].offsetWidth
let position = 0
const maxleft = -(liRef.length - 1) * width
console.log(maxleft);

window.addEventListener("keydown", (e) => {
    console.log(e.code);
    if(e.code === "ArrowRight"){
        if(position > maxleft){
            position -= width
            ulRef.style.transform = `translateX(${position}px)`
        }
    }
    if(e.code === "ArrowLeft"){
        if(position < 0){
            position += width
            ulRef.style.transform = `translateX(${position}px)`
        }
    }
})




const inputRef = document.querySelector("#controls input");
const btnCreate = document.querySelector("[data-action='render']");
const btnDestroy = document.querySelector("[data-action='destroy']");
const boxesRef = document.querySelector("#boxes");

function getRandomColor() {
    return `rgb(
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)}
    )`;
}

function createBoxes(amount) {
    boxesRef.innerHTML = ""

    let size = 30;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < amount; i++) {
        const div = document.createElement("div");
        div.style.width = `${size}px`;
        div.style.height = `${size}px`;
        div.style.margin = "5px";
        div.style.backgroundColor = getRandomColor();

        fragment.appendChild(div);

        size += 10; 
    }

    boxesRef.appendChild(fragment);
}


function destroyBoxes() {
    boxesRef.innerHTML = "";
}

btnCreate.addEventListener("click", () => {
    const amount = Number(inputRef.value);
    createBoxes(amount);
});

btnDestroy.addEventListener("click", destroyBoxes);