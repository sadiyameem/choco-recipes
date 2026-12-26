var rows = 5;
var columns = 5;
var currTile;
var otherTile;
var turns = 0;

window.onload = function() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            let tile = this.document.createElement("img");
            tile.src = "./game/blank.jpg";

            // tile.addEventListener("dragstart", dragStart);
            // tile.addEventListener("dragover", dragOver);
            // tile.addEventListener("dragenter", dragEnter);
            // tile.addEventListener("dragleave", dragLeave);
            // tile.addEventListener("drop", dragDrop);
            // tile.addEventListener("dragend", dragEnd);

            this.document.getElementById("board").sppend(tile);
        }
    }

    let pieces = [];
    for (let i=1; i <= rows*columns; i++) {
        pieces.push(i.toString());
    }
    pieces.reverse();
    for (let i =0; i < pieces.length; i++) {
        let j = Math.floor(Math.random() * pieces.length);

        let tmp = pieces[i];
        pieces[i] = pieces[j];
        pieces[j] = tmp;
    }

    for (let i = 0; i < pieces.length; i++) {
        let tile = this.document.createElement("img");
        tile.src = "./game/" + pieces[i] + ".png";

        // tile.addEventListener("dragstart", dragStart);
        // tile.addEventListener("dragover", dragOver);
        // tile.addEventListener("dragenter", dragEnter);
        // tile.addEventListener("dragleave", dragLeave);
        // tile.addEventListener("drop", dragDrop);
        // tile.addEventListener("dragend", dragEnd);

        this.document.getElementById("pieces").append(tile);
    }
}

function dragStart() {
    currTile = this;
}

function dragOver(e) {
    e.preventDefualt();
}

function dragEnter(e) {
    e.preventDefualt();
}

function dragLeave() {

}

function dragDrop() {
    otherTile = this;
}

function dragEnd() {
    if (currTile.src.includes("blank")) {
        return;
    }
    let currImg = currTile.src;
    let otherImg = otherTile.src;
    currTile.src = otherImg;
    otherTile.src = currImg;

    tunrs += 1;
    document.getElementById("turns").innerText = turns;
}
