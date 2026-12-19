
const generateBtn = document.getElementById("generateBtn");
const swatches = document.querySelectorAll(".swatch");

// Generate a random colour
function generateRandomColour() {
    const letters = "0123456789ABCDEF";
    let colour = "#";

    for (let i = 0; i < 6; i++) {
        let randomNumber = Math.floor(Math.random() * 16);
        colour += letters[randomNumber];
    }

    return colour;
}

// Change the colours in the palette
function generatePalette() {
    for (let i = 0; i < swatches.length; i++) {
        let colour = generateRandomColour();

        let colourBox = swatches[i].querySelector(".colour");
        let hexText = swatches[i].querySelector(".hex");

        colourBox.style.backgroundColor = colour;
        hexText.textContent = colour;
    }
}

// Copy a colour when its HEX code is clicked
for (let i = 0; i < swatches.length; i++) {
    let hexText = swatches[i].querySelector(".hex");

    hexText.addEventListener("click", function() {
        let colour = hexText.textContent;

        navigator.clipboard.writeText(colour).then(function() {
            alert(colour + " copied!");
        });
    });
}

// Generate a new palette when the button is clicked
generateBtn.addEventListener("click", generatePalette);

// Generate the first palette
generatePalette();
