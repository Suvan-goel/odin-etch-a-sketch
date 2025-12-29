let square = document.querySelector(".square");
let row = document.querySelector(".row");
let container = document.querySelector(".container");
let dimensionButton = document.querySelector(".dimensions");
let dimensions = 16;
let clearButton = document.querySelector(".clear");
let containerHeight = 500;
let hoverCount = 0;

container.style.height = `${containerHeight}px`

function drawGrid(dimensions){

    removeGrid();
    squareDimensions = containerHeight/dimensions;
    square.style.height = `${squareDimensions}px`;
    square.style.width = `${squareDimensions}px`;

    for (let i = 0; i < dimensions - 1; i++){
        const squareClone = square.cloneNode(true);
        row.appendChild(squareClone);
    }

    for (let i = 0; i < dimensions - 1; i++){
        const rowClone = row.cloneNode(true);
        container.appendChild(rowClone);
    }
}

function removeGrid() {
    let allSquares = document.querySelectorAll(".square");
    allSquares.forEach(sq => sq.remove())
}

function clearGrid(){
    let allSquares = document.querySelectorAll(".square");
    allSquares.forEach(sq => {
        if (sq.classList.contains("hovered")) {
            sq.classList.remove("hovered");
            sq.style.background = "rgb(255,255,255)"
        }})
}


drawGrid(dimensions);


container.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("square"))
    {
        if (!(e.target.classList.contains("hovered")))
        {
            hoverCount++;
            randomColor(e.target, hoverCount);
            e.target.classList.add("hovered");
        }
    }
    })

dimensionButton.addEventListener("click", () => {

    do {
        dimensions = prompt("New grid sizing (max size = 100):");
    } while (dimensions > 100)

    drawGrid(dimensions);
    })

clearButton.addEventListener("click", clearGrid);

function randomColor(sq, hoverCount) {
    let valueOne = Math.floor(Math.random()*255);
    let valueTwo = Math.floor(Math.random()*255);
    let valueThree = Math.floor(Math.random()*255);

    opacity = hoverCount*0.1;
    //sq.style.backgroundColor = `rgba(${valueOne},${valueTwo},${valueThree},${opacity})`;
    sq.style.backgroundColor = `rgba(0,0,0,${opacity})`;
}