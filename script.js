// ==========================
// 🧠 Mood Tracker Logic
// ==========================

// Array to store mood entries
let moodEntries = [];

// DOM elements
const moodInput = document.getElementById("moodInput");
const moodLog = document.getElementById("moodLog");

// Function to log mood
function logMood() {
    const selectedMood = moodInput.value;

    if (selectedMood === "") {
        alert("Please select a mood before logging.");
        return;
    }

    const timestamp = new Date().toLocaleString();
    const entry = `${timestamp} — ${selectedMood}`;
    moodEntries.push(entry);

    renderMoodLog();
    moodInput.value = "";
}

// Function to render mood log
function renderMoodLog() {
    moodLog.innerHTML = "";

    moodEntries.forEach(entry => {
        const li = document.createElement("li");
        li.textContent = entry;
        moodLog.appendChild(li);
    });
}

// Event listener
document.getElementById("logMoodBtn").addEventListener("click", logMood);
