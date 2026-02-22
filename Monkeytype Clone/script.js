const textDisplay = document.getElementById("text-display");
const inputField = document.getElementById("input-field");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart-btn");

const WORDS = [
    "code", "keyboard", "speed", "javascript", "developer",
    "typing", "challenge", "practice", "accuracy", "focus",
    "computer", "internet", "project", "design", "future",
    "engineer", "science", "random", "words", "clone"
];

let timer = 30;
let interval = null;
let totalTyped = 0;
let correctTyped = 0;
let started = false;

// Generate random text
function generateText() {
    textDisplay.innerHTML = "";
    for (let i = 0; i < 50; i++) {
        const word = WORDS[Math.floor(Math.random() * WORDS.length)];
        const span = document.createElement("span");
        span.innerText = word + " ";
        textDisplay.appendChild(span);
    }
    textDisplay.firstChild.classList.add("current");
}

// Start Timer
function startTimer() {
    interval = setInterval(() => {
        timer--;
        timeElement.innerText = timer;

        if (timer === 0) {
            clearInterval(interval);
            inputField.disabled = true;
        }
    }, 1000);
}

// Calculate WPM
function calculateWPM() {
    const words = correctTyped / 5;
    return Math.round(words / (30 / 60));
}

// Calculate Accuracy
function calculateAccuracy() {
    return totalTyped === 0
        ? 0
        : Math.round((correctTyped / totalTyped) * 100);
}

// Typing Event
inputField.addEventListener("input", () => {

    if (!started) {
        startTimer();
        started = true;
    }

    const currentText = inputField.value;
    const spans = textDisplay.querySelectorAll("span");
    const currentSpan = spans[0];

    totalTyped++;

    if (currentText.trim() === currentSpan.innerText.trim()) {
        correctTyped += currentSpan.innerText.length;

        currentSpan.classList.remove("current");
        spans[1]?.classList.add("current");

        textDisplay.removeChild(currentSpan);
        inputField.value = "";
    }

    wpmElement.innerText = calculateWPM();
    accuracyElement.innerText = calculateAccuracy();
});

// Restart
restartBtn.addEventListener("click", () => {
    clearInterval(interval);
    timer = 30;
    totalTyped = 0;
    correctTyped = 0;
    started = false;

    timeElement.innerText = timer;
    wpmElement.innerText = 0;
    accuracyElement.innerText = 0;

    inputField.value = "";
    inputField.disabled = false;

    generateText();
});

generateText();