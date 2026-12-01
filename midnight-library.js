
// AFTERHOURS — MIDNIGHT LIBRARY

// QUOTE COLLECTION

const quotes = [
    {
        id: 1,
        category: "Love",
        text: "You deserve a love that feels like coming home.",
        author: "AFTERHOURS"
    },
    {
        id: 2,
        category: "Life",
        text: "Life is not a race. You are allowed to find your own pace.",
        author: "AFTERHOURS"
    },
    {
        id: 3,
        category: "Healing",
        text: "Healing is not linear. Some days you bloom, some days you rest.",
        author: "AFTERHOURS"
    },
    {
        id: 4,
        category: "Growth",
        text: "You are allowed to outgrow the versions of yourself that once kept you safe.",
        author: "AFTERHOURS"
    },
    {
        id: 5,
        category: "Loneliness",
        text: "Being alone does not mean you are unworthy of being understood.",
        author: "AFTERHOURS"
    },
    {
        id: 6,
        category: "Hope",
        text: "Even a small light can make a difference in a dark room.",
        author: "AFTERHOURS"
    },
    {
        id: 7,
        category: "Love",
        text: "Never make yourself smaller to fit into someone else's world.",
        author: "AFTERHOURS"
    },
    {
        id: 8,
        category: "Life",
        text: "Some chapters are meant to teach you, not stay with you.",
        author: "AFTERHOURS"
    },
    {
        id: 9,
        category: "Healing",
        text: "Give yourself the same kindness you so freely give to others.",
        author: "AFTERHOURS"
    },
    {
        id: 10,
        category: "Growth",
        text: "Be proud of the quiet progress nobody else gets to see.",
        author: "AFTERHOURS"
    },
    {
        id: 11,
        category: "Loneliness",
        text: "You can miss someone and still know that moving on was right.",
        author: "AFTERHOURS"
    },
    {
        id: 12,
        category: "Hope",
        text: "There are beautiful things ahead that you haven't even imagined yet.",
        author: "AFTERHOURS"
    },
    {
        id: 13,
        category: "Love",
        text: "The right people will never make you question your worth.",
        author: "AFTERHOURS"
    },
    {
        id: 14,
        category: "Life",
        text: "Not every day needs to be productive. Some days are for simply being.",
        author: "AFTERHOURS"
    },
    {
        id: 15,
        category: "Healing",
        text: "You don't have to forget the past to make peace with it.",
        author: "AFTERHOURS"
    },
    {
        id: 16,
        category: "Growth",
        text: "Your journey is yours. Stop measuring it against someone else's.",
        author: "AFTERHOURS"
    },
    {
        id: 17,
        category: "Loneliness",
        text: "Sometimes the most important person to reconnect with is yourself.",
        author: "AFTERHOURS"
    },
    {
        id: 18,
        category: "Hope",
        text: "A difficult season is still just a season, not your whole story.",
        author: "AFTERHOURS"
    }
];

// GET HTML ELEMENTS

const quoteGrid = document.getElementById("quoteGrid");
const categoryButtons = document.getElementById("categoryButtons");

const favouritesGrid = document.getElementById("favouritesGrid");
const emptyFavourites = document.getElementById("emptyFavourites");

const randomQuoteButton = document.getElementById("randomQuoteButton");
const randomQuoteResult = document.getElementById("randomQuoteResult");
const randomQuoteText = document.getElementById("randomQuoteText");
const randomQuoteCategory = document.getElementById("randomQuoteCategory");

// GET SAVED FAVOURITES

let favourites = JSON.parse(
    localStorage.getItem("afterhours_library_favourites")
) || [];

let currentCategory = "All";

// SAVE FAVOURITES TO BROWSER

function saveFavourites() {
    localStorage.setItem(
        "afterhours_library_favourites",
        JSON.stringify(favourites)
    );
}

// CHECK IF QUOTE IS FAVOURITED

function isFavourite(id) {
    return favourites.includes(id);
}

// CREATE QUOTE CARD

function createQuoteCard(quote) {

    const card = document.createElement("article");
    card.className = "quote-card";

    const category = document.createElement("p");
    category.className = "quote-category";
    category.textContent = quote.category.toUpperCase();

    const quoteText = document.createElement("p");
    quoteText.className = "quote-text";
    quoteText.textContent = "“" + quote.text + "”";

    const actions = document.createElement("div");
    actions.className = "quote-actions";

    const author = document.createElement("span");
    author.className = "quote-author";
    author.textContent = quote.author;

    const saveButton = document.createElement("button");
    saveButton.className = "save-quote";

    saveButton.textContent = isFavourite(quote.id)
        ? "♥ Saved"
        : "♡ Save";

    saveButton.setAttribute("aria-label", "Save or remove favourite quote");

    saveButton.addEventListener("click", function() {
        toggleFavourite(quote.id);
    });

    actions.appendChild(author);
    actions.appendChild(saveButton);

    card.appendChild(category);
    card.appendChild(quoteText);
    card.appendChild(actions);

    return card;
}

// DISPLAY QUOTES

function displayQuotes() {

    quoteGrid.innerHTML = "";

    const filteredQuotes = currentCategory === "All"
        ? quotes
        : quotes.filter(function(quote) {
            return quote.category === currentCategory;
        });

    filteredQuotes.forEach(function(quote) {
        quoteGrid.appendChild(createQuoteCard(quote));
    });
}

// DISPLAY FAVOURITES

function displayFavourites() {

    favouritesGrid.innerHTML = "";

    const favouriteQuotes = quotes.filter(function(quote) {
        return favourites.includes(quote.id);
    });

    emptyFavourites.style.display = favouriteQuotes.length === 0
        ? "block"
        : "none";

    favouriteQuotes.forEach(function(quote) {
        favouritesGrid.appendChild(createQuoteCard(quote));
    });
}

// SAVE OR REMOVE FAVOURITE

function toggleFavourite(id) {

    if (isFavourite(id)) {
        favourites = favourites.filter(function(favouriteId) {
            return favouriteId !== id;
        });
    } else {
        favourites.push(id);
    }

    saveFavourites();

    displayQuotes();
    displayFavourites();
}

// CATEGORY FILTER

categoryButtons.addEventListener("click", function(event) {

    const button = event.target.closest(".category-btn");

    if (!button) {
        return;
    }

    currentCategory = button.dataset.category;

    document.querySelectorAll(".category-btn").forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayQuotes();
});

// RANDOM QUOTE DISCOVERY

randomQuoteButton.addEventListener("click", function() {

    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    randomQuoteText.textContent = "“" + randomQuote.text + "”";
    randomQuoteCategory.textContent = randomQuote.category.toUpperCase();

    randomQuoteResult.hidden = false;

    randomQuoteResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// INITIAL DISPLAY

displayQuotes();
displayFavourites();
