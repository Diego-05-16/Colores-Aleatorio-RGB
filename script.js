let currentColor = { r: 52, g: 152, b: 216 };

const colorDisplay = document.getElementById('colorDisplay');
const colorCodeText = document.getElementById('colorCode');
const btnGenerate = document.getElementById('btnGenerate');
const btnCopy = document.getElementById('btnCopy');
const message = document.getElementById('message');

function getRandomColorValue() {
    return Math.floor(Math.random() * 256);
}

function generateRandomColor() {
    currentColor.r = getRandomColorValue();
    currentColor.g = getRandomColorValue();
    currentColor.b = getRandomColorValue();

    const colorString = `rgb(${currentColor.r}, ${currentColor.g}, ${currentColor.b})`;

    colorDisplay.style.backgroundColor = colorString;

    colorCodeText.textContent = colorString;

    document.body.style.backgroundColor = `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.3)`;
}

function copyColorCode() {
    window.open("https://github.com/Diego-05-16", "_blank");
    
 
}

btnGenerate.addEventListener('click', generateRandomColor);
btnCopy.addEventListener('click', copyColorCode);

window.addEventListener('load', generateRandomColor);