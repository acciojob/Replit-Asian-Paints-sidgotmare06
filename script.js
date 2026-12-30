//your JS code here. If required.
let blockId = document.getElementById("block_id");
let colourId = document.getElementById("colour_id");

let changeButton = document.getElementById("change_button");
let resetButton = document.getElementById("Reset");

let gridItems = document.querySelectorAll("#grid-item");

changeButton.addEventListener("click", function () {
    let id = blockId.value;
    let color = colourId.value;

    gridItems.forEach(function (item) {
        item.style.backgroundColor = "transparent";
    });

    gridItems.forEach(function (item) {
        if (item.getAttribute("data-id") === id && id !== "" && color !== "") {
            item.style.backgroundColor = color;
        }
    });
});

resetButton.addEventListener("click", function () {
    gridItems.forEach(function (item) {
        item.style.backgroundColor = "transparent";
    });

    blockId.value = "";
    colourId.value = "";
});