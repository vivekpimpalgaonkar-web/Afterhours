
/* ==================================
   AFTERHOURS — INTERACTIONS
================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// DAILY THOUGHT GENERATOR

const prompts = [

    "What is one little thing that made you smile recently?",

    "If you could revisit one beautiful memory, which would it be?",

    "What is something you wish people understood about you?",

    "When was the last time you felt truly at peace?",

    "What is one thing you are quietly proud of?",

    "What would you tell your younger self today?",

    "What is something you want to remember forever?",

    "What does a perfect ordinary day look like to you?",

    "What is one thing you need to let go of?",

    "What is something you are looking forward to?"
];


const dailyPrompt = document.getElementById("dailyPrompt");

const promptButton = document.getElementById("promptButton");

let previousPrompt = 0;


promptButton.addEventListener("click", function () {

    let newPrompt;

    do {

        newPrompt = Math.floor(Math.random() * prompts.length);

    } while (newPrompt === previousPrompt);

    previousPrompt = newPrompt;

    dailyPrompt.textContent = prompts[newPrompt];

});
