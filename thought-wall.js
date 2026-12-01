
/* ==========================================
   AFTERHOURS — THE THOUGHT WALL
   DAY 5: ANONYMOUS THOUGHTS
========================================== */

const THOUGHTS_KEY = "afterhours_wall_thoughts";
const LIKES_KEY = "afterhours_wall_likes";


// ELEMENTS

const thoughtForm = document.getElementById("thoughtForm");

const thoughtText = document.getElementById("thoughtText");

const thoughtMood = document.getElementById("thoughtMood");

const thoughtGrid = document.getElementById("thoughtGrid");

const thoughtCount = document.getElementById("thoughtCount");

const searchThoughts = document.getElementById("searchThoughts");

const moodFilter = document.getElementById("moodFilter");

const wallMessage = document.getElementById("wallMessage");

const wallCharacterCount =
    document.getElementById("wallCharacterCount");


// SAMPLE THOUGHTS

const sampleThoughts = [

    {
        id: "sample-1",
        text: "I hope one day I become someone my younger self would be proud of.",
        mood: "Hopeful",
        likes: 12,
        sample: true
    },

    {
        id: "sample-2",
        text: "Sometimes the most beautiful thing you can do is simply give yourself another day.",
        mood: "Calm",
        likes: 18,
        sample: true
    },

    {
        id: "sample-3",
        text: "I miss the version of life where everything felt a little simpler.",
        mood: "Lonely",
        likes: 9,
        sample: true
    },

    {
        id: "sample-4",
        text: "Today was difficult, but I made it through. That counts.",
        mood: "Grateful",
        likes: 24,
        sample: true
    },

    {
        id: "sample-5",
        text: "There are so many things I haven't experienced yet. That thought makes me smile.",
        mood: "Happy",
        likes: 15,
        sample: true
    },

    {
        id: "sample-6",
        text: "I wish people knew how much courage it takes to keep trying quietly.",
        mood: "Sad",
        likes: 21,
        sample: true
    }

];


// LOAD SAVED THOUGHTS

function getThoughts() {

    try {

        const saved = localStorage.getItem(THOUGHTS_KEY);

        const thoughts = saved ? JSON.parse(saved) : [];

        return Array.isArray(thoughts) ? thoughts : [];

    } catch (error) {

        console.error("Unable to load thoughts:", error);

        return [];

    }

}


// SAVE THOUGHTS

function saveThoughts(thoughts) {

    try {

        localStorage.setItem(
            THOUGHTS_KEY,
            JSON.stringify(thoughts)
        );

        return true;

    } catch (error) {

        console.error("Unable to save thoughts:", error);

        wallMessage.textContent =
            "Unable to save your thought. Please check browser storage.";

        return false;

    }

}


// LOAD LIKES

function getLikes() {

    try {

        return JSON.parse(
            localStorage.getItem(LIKES_KEY) || "[]"
        );

    } catch (error) {

        return [];

    }

}


// SAVE LIKES

function saveLikes(likes) {

    try {

        localStorage.setItem(
            LIKES_KEY,
            JSON.stringify(likes)
        );

        return true;

    } catch (error) {

        return false;

    }

}


// COMBINE SAMPLE AND USER THOUGHTS

function getAllThoughts() {

    return [
        ...sampleThoughts,
        ...getThoughts()
    ];

}


// CHARACTER COUNTER

thoughtText.addEventListener("input", function () {

    wallCharacterCount.textContent =
        `${thoughtText.value.length} / 500`;

});


// SUBMIT A NEW ANONYMOUS THOUGHT

thoughtForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = thoughtText.value.trim();

    const mood = thoughtMood.value;


    if (!text || !mood) {

        wallMessage.textContent =
            "Please write something and choose a feeling.";

        return;

    }


    const newThought = {

        id: crypto.randomUUID(),

        text: text,

        mood: mood,

        likes: 0,

        date: new Date().toISOString(),

        sample: false

    };


    const thoughts = getThoughts();

    thoughts.unshift(newThought);


    if (!saveThoughts(thoughts)) {

        return;

    }


    thoughtForm.reset();

    wallCharacterCount.textContent = "0 / 500";

    wallMessage.textContent =
        "Your words have found a little home here. ♡";


    renderThoughts();

});


// DISPLAY THOUGHTS

function renderThoughts() {

    const allThoughts = getAllThoughts();

    const search = searchThoughts.value
        .trim()
        .toLowerCase();

    const selectedMood = moodFilter.value;


    const filteredThoughts = allThoughts.filter(function (thought) {

        const matchesSearch =
            thought.text.toLowerCase().includes(search);

        const matchesMood =
            selectedMood === "All" ||
            thought.mood === selectedMood;

        return matchesSearch && matchesMood;

    });


    thoughtCount.textContent =
        `${allThoughts.length} little thoughts`;


    thoughtGrid.replaceChildren();


    if (filteredThoughts.length === 0) {

        const empty = document.createElement("div");

        empty.className = "no-thoughts";


        const heading = document.createElement("h3");

        heading.textContent = "Nothing found just yet.";


        const paragraph = document.createElement("p");

        paragraph.textContent =
            "Maybe those words are waiting to be written.";


        empty.append(heading, paragraph);

        thoughtGrid.appendChild(empty);

        return;

    }


    const likedThoughts = getLikes();


    filteredThoughts.forEach(function (thought) {

        const card = document.createElement("article");

        card.className = "thought-card";


        const mood = document.createElement("span");

        mood.className = "thought-mood";

        mood.textContent = thought.mood;


        const text = document.createElement("p");

        text.className = "thought-text";

        text.textContent = `“${thought.text}”`;


        const footer = document.createElement("div");

        footer.className = "thought-footer";


        const author = document.createElement("span");

        author.textContent = "A thought from someone";


        const likeButton = document.createElement("button");

        likeButton.type = "button";

        likeButton.className = "like-button";


        const alreadyLiked =
            likedThoughts.includes(thought.id);


        const currentLikes =
            (thought.likes || 0) +
            (alreadyLiked ? 1 : 0);


        likeButton.textContent =
            alreadyLiked
                ? `♥ ${currentLikes} liked`
                : `♡ ${currentLikes} likes`;


        likeButton.setAttribute(
            "aria-pressed",
            String(alreadyLiked)
        );


        likeButton.addEventListener("click", function () {

            toggleLike(thought.id);

        });


        footer.append(author, likeButton);

        card.append(mood, text, footer);

        thoughtGrid.appendChild(card);

    });

}


// LIKE OR UNLIKE A THOUGHT

function toggleLike(id) {

    const likedThoughts = getLikes();

    let updatedLikes;


    if (likedThoughts.includes(id)) {

        updatedLikes = likedThoughts.filter(function (likedId) {

            return likedId !== id;

        });

    } else {

        updatedLikes = [...likedThoughts, id];

    }


    if (saveLikes(updatedLikes)) {

        renderThoughts();

    }

}


// SEARCH THOUGHTS

searchThoughts.addEventListener("input", renderThoughts);


// FILTER BY MOOD

moodFilter.addEventListener("change", renderThoughts);


// INITIAL DISPLAY

renderThoughts();
