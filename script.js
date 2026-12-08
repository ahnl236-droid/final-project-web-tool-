
// intro header: DISPLAY TODAY'S DATE

const dateElement = document.getElementById("today-date");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
});

// the MOOD CHECK-IN, oOoOoOo

const moodButtons = document.querySelectorAll(".mood");
const moodResult = document.getElementById("mood-result");

moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        moodButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        const mood = button.dataset.mood;

        moodResult.textContent = "Today, you're feeling: " + mood;

        localStorage.setItem("dailyMood", mood);

    });

});


// saving the JOURNAL ENTRY

const journalEntry = document.getElementById("journal-entry");
const saveButton = document.getElementById("save-entry");
const saveMessage = document.getElementById("save-message");

saveButton.addEventListener("click", function() {

    const entry = journalEntry.value;

    if (entry.trim() === "") {
        saveMessage.textContent = "you should actually write something ;_)";
        return;
    }

    const todayKey = new Date().toLocaleDateString("en-CA");

    localStorage.setItem("journal-" + todayKey, entry);

    saveMessage.textContent = "Your entry has been saved.";

});


// loading the JOURNAL ENTRY

const todayKey = new Date().toLocaleDateString("en-CA");

const savedEntry = localStorage.getItem("journal-" + todayKey);

if (savedEntry) {
    journalEntry.value = savedEntry;
}


// loading CURRENT MOOD

const savedMood = localStorage.getItem("dailyMood");

if (savedMood) {

    moodResult.textContent = "Today, you're feeling: " + savedMood;

    moodButtons.forEach(function(button) {

        if (button.dataset.mood === savedMood) {
            button.classList.add("selected");
        }

    });

}

const sentences = [
    "You're a shining star :D",
    "Today is a good day to try.",
    "Remember Lord Garmadon couldn't ruin Lloyd's life, he wasn't even there.",
    "Don't let your worries take away today's peace.",
    "I'm gonna be the prettiest girl at the party!!! - Bubbles",
    "When life gives you lemons, make lemonade :]"
];

document.getElementById("sentence-btn").addEventListener("click", function() {
    const random = sentences[Math.floor(Math.random() * sentences.length)];
    document.getElementById("sentence-result").textContent = random;
});