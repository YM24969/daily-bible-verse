
// Collection of Bible verses (KJV)
const verses = [

    {
        verse: "I can do all things through Christ which strengtheneth me.",
        reference: "Philippians 4:13",
        encouragement: "Whatever challenges you face today, remember that your strength comes from Christ."
    },

    {
        verse: "Be still, and know that I am God.",
        reference: "Psalm 46:10",
        encouragement: "Trust in God's timing and find peace in His presence."
    },

    {
        verse: "For with God nothing shall be impossible.",
        reference: "Luke 1:37",
        encouragement: "Remember that God's power is greater than your circumstances."
    },

    {
        verse: "The LORD is my shepherd; I shall not want.",
        reference: "Psalm 23:1",
        encouragement: "Trust that God knows your needs and cares for you."
    },

    {
        verse: "We love him, because he first loved us.",
        reference: "1 John 4:19",
        encouragement: "Let God's love guide your actions and relationships today."
    },

    {
        verse: "Pray without ceasing.",
        reference: "1 Thessalonians 5:17",
        encouragement: "Make prayer a part of your everyday life."
    },

    {
        verse: "For we walk by faith, not by sight.",
        reference: "2 Corinthians 5:7",
        encouragement: "Continue trusting God even when you cannot see what lies ahead."
    },

    {
        verse: "Rejoice in the Lord alway: and again I say, Rejoice.",
        reference: "Philippians 4:4",
        encouragement: "Find your joy in the Lord, regardless of your circumstances."
    },

    {
        verse: "Cast thy burden upon the LORD, and he shall sustain thee.",
        reference: "Psalm 55:22",
        encouragement: "Bring your worries to God and trust Him to sustain you."
    },

    {
        verse: "Let all your things be done with charity.",
        reference: "1 Corinthians 16:14",
        encouragement: "Approach everything you do today with love."
    }

];

// Get today's date
const today = new Date();

// Display today's date
document.getElementById("today").textContent =
    today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

// Select a verse based on the calendar date
const dayNumber = Math.floor(
    Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ) / 86400000
);

let currentIndex = dayNumber % verses.length;

// Display the selected verse
function displayVerse(index) {

    const selected = verses[index];

    document.getElementById("verse").textContent =
        '"' + selected.verse + '"';

    document.getElementById("reference").textContent =
        selected.reference + " (KJV)";

    document.getElementById("encouragement").textContent =
        selected.encouragement;
}

// Generate a different random verse
function generateNewVerse() {

    let newIndex;

    do {
        newIndex = Math.floor(
            Math.random() * verses.length
        );
    } while (newIndex === currentIndex);

    currentIndex = newIndex;

    displayVerse(currentIndex);
}

// Connect the button to the function
document.getElementById("newVerseButton")
    .addEventListener("click", generateNewVerse);

// Display the daily verse when the page opens
displayVerse(currentIndex);