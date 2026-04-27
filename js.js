// Select elements
const searchInput = document.querySelector("input");
const notesContainer = document.querySelector("div");

// Create a function to add a note
function addNote(text) {
    const note = document.createElement("div");
    note.textContent = text;
    notesContainer.appendChild(note);
}

// Example notes (default)
addNote("Learn JavaScript");
addNote("Build Notes App");

// Search functionality
searchInput.addEventListener("input", function () {
    const value = searchInput.value.toLowerCase();
    const notes = notesContainer.children;

    for (let i = 0; i < notes.length; i++) {
        const noteText = notes[i].textContent.toLowerCase();

        if (noteText.includes(value)) {
            notes[i].style.display = "block";
        } else {
            notes[i].style.display = "none";
        }
    }
});