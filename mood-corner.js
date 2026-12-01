
// AFTERHOURS — MOOD CORNER

const moodContent = {
    Happy: {
        quote: "Happiness is made of little moments.",
        message: "Let yourself enjoy this feeling. You deserve every bit of this happiness.",
        prompt: "What is one little thing that made you smile today?"
    },

    Calm: {
        quote: "In the quiet, you can hear yourself again.",
        message: "You don't have to rush. It's okay to slow down and simply exist.",
        prompt: "What helps you feel peaceful and grounded?"
    },

    Sad: {
        quote: "Even the longest nights make room for morning.",
        message: "You don't have to pretend to be okay. Give yourself permission to feel.",
        prompt: "If your sadness could speak, what would it want you to know?"
    },

    Angry: {
        quote: "Your feelings are valid, but they do not have to define you.",
        message: "Take a breath. You are allowed to feel angry. Give yourself space before reacting.",
        prompt: "What is really bothering you beneath the anger?"
    },

    Anxious: {
        quote: "You only have to take the next small step.",
        message: "You don't need to figure everything out right now. Come back to this moment.",
        prompt: "What is one thing you can let go of for today?"
    },

    Hopeful: {
        quote: "There is still so much good waiting to find you.",
        message: "Hold on to that little spark. You don't need to know how everything will turn out.",
        prompt: "What is something you are looking forward to?"
    },

    Lonely: {
        quote: "You are worthy of love, even on the days you feel unseen.",
        message: "Feeling alone doesn't mean you are forgotten. Be gentle with yourself today.",
        prompt: "What would you like someone to understand about you?"
    },

    Grateful: {
        quote: "Sometimes the smallest things take up the biggest space in your heart.",
        message: "Take a moment to appreciate what is already here, even if it seems ordinary.",
        prompt: "What are three things you feel grateful for today?"
    }
};

// GET PAGE ELEMENTS

const moodOptions = document.getElementById("moodOptions");
const moodCards = document.querySelectorAll(".mood-card");

const reflectionSection = document.getElementById("reflectionSection");
const selectedMoodTitle = document.getElementById("selectedMoodTitle");
const moodQuote = document.getElementById("moodQuote");
const moodMessage = document.getElementById("moodMessage");
const moodPrompt = document.getElementById("moodPrompt");
const changeMoodButton = document.getElementById("changeMood");

// WHEN A MOOD IS SELECTED

moodOptions.addEventListener("click", function(event) {

    const selectedCard = event.target.closest(".mood-card");

    if (!selectedCard) {
        return;
    }

    const selectedMood = selectedCard.dataset.mood;
    const content = moodContent[selectedMood];

    if (!content) {
        return;
    }

    // Highlight selected mood

    moodCards.forEach(function(card) {
        card.classList.remove("selected");
    });

    selectedCard.classList.add("selected");

    // Display mood content

    selectedMoodTitle.textContent = selectedMood;
    moodQuote.textContent = "“" + content.quote + "”";
    moodMessage.textContent = content.message;
    moodPrompt.textContent = content.prompt;

    // Show reflection section

    reflectionSection.hidden = false;

    // Scroll to the reflection

    reflectionSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// CHANGE MOOD BUTTON

changeMoodButton.addEventListener("click", function() {

    reflectionSection.hidden = true;

    moodCards.forEach(function(card) {
        card.classList.remove("selected");
    });

    moodOptions.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
