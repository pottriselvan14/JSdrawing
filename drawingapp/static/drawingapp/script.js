const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");
const clearButton = document.getElementById("clearButton");

let startX = 0;
let startY = 0;
let isDrawing = false;

canvas.addEventListener("pointerdown", function(event) {
    const rect = canvas.getBoundingClientRect();

    startX = (event.clientX - rect.left) * canvas.width / rect.width;
    startY = (event.clientY - rect.top) * canvas.height / rect.height;

    isDrawing = true;
    canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointerup", function(event) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();

    let endX = (event.clientX - rect.left) * canvas.width / rect.width;
    let endY = (event.clientY - rect.top) * canvas.height / rect.height;

    const selectedShape = shapeSelect.value;

    ctx.beginPath();
    ctx.strokeStyle = "blue";
    ctx.lineWidth = 3;

    if (selectedShape === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (selectedShape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (selectedShape === "circle") {
        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    isDrawing = false;
});

canvas.addEventListener("pointercancel", function() {
    isDrawing = false;
});

clearButton.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});