
/* ==========================================
   AFTERHOURS — THE JOURNAL
   DAY 4: SEARCH, FILTER & EDIT
========================================== */

const STORAGE_KEY = "afterhours_journal_entries";


// ELEMENTS

const journalForm = document.getElementById("journalForm");
const entryTitle = document.getElementById("entryTitle");
const entryContent = document.getElementById("entryContent");

const entriesList = document.getElementById("entriesList");
const entryCount = document.getElementById("entryCount");

const saveMessage = document.getElementById("saveMessage");
const characterCount = document.getElementById("characterCount");

const searchEntries = document.getElementById("searchEntries");
const filterMood = document.getElementById("filterMood");
const clearFilters = document.getElementById("clearFilters");

const editDialog = document.getElementById("editDialog");
const editForm = document.getElementById("editForm");

const editEntryId = document.getElementById("editEntryId");
const editTitle = document.getElementById("editTitle");
const editMood = document.getElementById("editMood");
const editContent = document.getElementById("editContent");

const cancelEdit = document.getElementById("cancelEdit");


// STORAGE FUNCTIONS

function getEntries() {

    try {

        const savedData = localStorage.getItem(STORAGE_KEY);

        const entries = savedData ? JSON.parse(savedData) : [];

        return Array.isArray(entries) ? entries : [];

    } catch (error) {

        console.error("Journal loading error:", error);

        return [];

    }

}


function storeEntries(entries) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(entries)
        );

        return true;

    } catch (error) {

        console.error("Journal saving error:", error);

        saveMessage.textContent =
            "Unable to save. Please check your browser storage.";

        return false;

    }

}


// CHARACTER COUNTER

entryContent.addEventListener("input", function () {

    characterCount.textContent =
        `${entryContent.value.length} / 5000`;

});


// CREATE NEW ENTRY

journalForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = entryTitle.value.trim();

    const content = entryContent.value.trim();

    const selectedMood = document.querySelector(
        'input[name="mood"]:checked'
    );

    if (!title || !content || !selectedMood) {

        saveMessage.textContent =
            "Please complete all the fields.";

        return;

    }

    const newEntry = {

        id: crypto.randomUUID(),

        title: title,

        content: content,

        mood: selectedMood.value,

        date: new Date().toISOString()

    };

    const entries = getEntries();

    entries.unshift(newEntry);

    if (!storeEntries(entries)) return;

    journalForm.reset();

    characterCount.textContent = "0 / 5000";

    saveMessage.textContent =
        "Your thought has been saved. Keep it close. ♡";

    displayEntries();

});


// DISPLAY ENTRIES WITH SEARCH AND FILTER

function displayEntries() {

    const entries = getEntries();

    const searchText = searchEntries.value
        .trim()
        .toLowerCase();

    const selectedMood = filterMood.value;


    const filteredEntries = entries.filter(function (entry) {

        const matchesSearch =
            entry.title.toLowerCase().includes(searchText) ||
            entry.content.toLowerCase().includes(searchText);

        const matchesMood =
            selectedMood === "All" ||
            entry.mood === selectedMood;

        return matchesSearch && matchesMood;

    });


    entryCount.textContent =
        `${filteredEntries.length} of ${entries.length} ${
            entries.length === 1 ? "entry" : "entries"
        }`;

    entriesList.replaceChildren();


    // EMPTY COLLECTION

    if (entries.length === 0) {

        showEmptyState(
            "Your pages are waiting.",
            "Every beautiful collection begins with a single thought."
        );

        return;

    }


    // NO SEARCH RESULTS

    if (filteredEntries.length === 0) {

        showEmptyState(
            "Nothing found just yet.",
            "Try another search or change your mood filter."
        );

        return;

    }


    // CREATE ENTRY CARDS

    filteredEntries.forEach(function (entry) {

        const card = document.createElement("article");

        card.className = "entry-card";


        const meta = document.createElement("div");

        meta.className = "entry-meta";


        const date = document.createElement("span");

        const parsedDate = new Date(entry.date);

        date.textContent = Number.isNaN(parsedDate.getTime())
            ? "Saved entry"
            : parsedDate.toLocaleDateString(undefined, {
                day: "numeric",
                month: "long",
                year: "numeric"
            });


        const label = document.createElement("span");

        label.textContent = "A MOMENT TO KEEP";

        meta.append(date, label);


        const heading = document.createElement("h3");

        heading.textContent = entry.title;


        const mood = document.createElement("span");

        mood.className = "entry-mood";

        mood.textContent = entry.mood;


        const content = document.createElement("p");

        content.className = "entry-content";

        content.textContent = entry.content;


        const actions = document.createElement("div");

        actions.className = "entry-actions";


        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.className = "edit-button";

        editButton.textContent = "Edit thought ↗";

        editButton.addEventListener("click", function () {

            openEditDialog(entry);

        });


        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "delete-button";

        deleteButton.textContent = "Delete ×";

        deleteButton.addEventListener("click", function () {

            deleteEntry(entry.id);

        });


        actions.append(editButton, deleteButton);

        card.append(meta, heading, mood, content, actions);

        entriesList.appendChild(card);

    });

}


// EMPTY STATE FUNCTION

function showEmptyState(title, message) {

    const box = document.createElement("div");

    box.className = "no-results";


    const heading = document.createElement("h3");

    heading.textContent = title;


    const paragraph = document.createElement("p");

    paragraph.textContent = message;


    box.append(heading, paragraph);

    entriesList.appendChild(box);

}


// SEARCH

searchEntries.addEventListener("input", displayEntries);


// MOOD FILTER

filterMood.addEventListener("change", displayEntries);


// CLEAR FILTERS

clearFilters.addEventListener("click", function () {

    searchEntries.value = "";

    filterMood.value = "All";

    displayEntries();

});


// OPEN EDIT WINDOW

function openEditDialog(entry) {

    editEntryId.value = entry.id;

    editTitle.value = entry.title;

    editMood.value = entry.mood;

    editContent.value = entry.content;

    editDialog.showModal();

}


// CANCEL EDITING

cancelEdit.addEventListener("click", function () {

    editDialog.close();

});


// SAVE EDITED ENTRY

editForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const id = editEntryId.value;

    const title = editTitle.value.trim();

    const content = editContent.value.trim();

    const mood = editMood.value;


    if (!title || !content || !mood) {

        return;

    }


    const entries = getEntries();

    const updatedEntries = entries.map(function (entry) {

        if (entry.id === id) {

            return {

                ...entry,

                title: title,

                content: content,

                mood: mood

            };

        }

        return entry;

    });


    if (!storeEntries(updatedEntries)) return;


    editDialog.close();

    displayEntries();

    saveMessage.textContent =
        "Your changes have been saved. ♡";

});


// DELETE ENTRY

function deleteEntry(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this journal entry?"
    );

    if (!confirmed) return;


    const entries = getEntries();

    const updatedEntries = entries.filter(function (entry) {

        return entry.id !== id;

    });


    if (!storeEntries(updatedEntries)) return;


    displayEntries();

    saveMessage.textContent =
        "Your entry has been removed.";

}


// INITIAL LOAD

displayEntries();
