"use strict";

console.log("Welcome to Flashcard App!");

fetch("https://localhost:7029/api/FlashCard")
  .then((response) => response.json())
  .then((flashcards) => console.log(flashcards))
  .catch((error) => console.error("Error fetching flashcards:", error));

