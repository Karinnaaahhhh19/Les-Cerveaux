# AI Tools & Prompts Disclosure

## Melanie Sargsyan: Card Display (`card_display.js`)

* **AI Tool Used:** ChatGPT – Used to generate and improve JavaScript code for the interactive vocabulary flashcards.

* **Prompts That Mattered:**
  - Create French-Armenian vocabulary flashcards.
  - Add functionality to flip cards and navigate between words.
  - Implement keyboard shortcuts using arrow keys and the spacebar.
  - Display French words, Armenian translations, phonetics, categories, and example sentences.

* **What Had to Be Corrected:**
  - Fixed the navigation between flashcards.
  - Added conditions to prevent moving beyond the first and last cards.
  - Ensured cards return to their original side when switching words.
  - Added a message for cases when no vocabulary words are available.
  - Corrected HTML element references to display vocabulary information properly.

## Karina Poghosyan: Shuffle & Filter (`shuffle_filter.js`)

- **AI Tool Used:** Gemini – Used to generate and improve JavaScript code for filtering, searching, and shuffling the vocabulary flashcards.

- **Prompts That Mattered:**
  - Create category and learning status filters for the flashcards.
  - Add real-time search functionality for both French and Armenian words.
  - Implement a shuffle button to randomize the current vocabulary list.
  - Update the flashcard display and reset the index when filters or shuffle are used.
  - Assist in creating and fixing YAML syntax for automated checks in .github/workflows/check.yml.

- **What Had to Be Corrected:**
  - Fixed filtering errors when the learned words list was undefined.
  - Made the search input ignore uppercase letters and extra spaces.
  - Added checks to prevent errors if HTML filter or shuffle elements are missing.
  - Improved the shuffle function to randomize cards evenly and reset to the first card.
  - Fixed YAML indentation and step structure in check.yml to pass GitHub Actions automated checks.

## Lilit Bektashyan: Progress Tracker (`progress_tracker.js`)

- **AI Tool Used:** ChatGPT – Used to generate and improve JavaScript code for tracking learning progress.

- **Prompts That Mattered:**
  - Create a progress bar for learned words.
  - Add a Mark as Known button.
  - Save learned words using LocalStorage.
  - Add a K keyboard shortcut.

- **What Had to Be Corrected:**
  - Fixed progress percentage calculation when the vocabulary list was empty.
  - Added checks to prevent errors when HTML elements were missing.
  - Fixed button text and status updates when switching cards.
  - Prevented keyboard shortcuts from interfering with typing.

## Manuk Simonyan: Quiz Score (`quiz_score.js`)

- **AI Tool Used:** Gemini — Used to create and refine the interactive quiz module and timer logic.

- **Prompts That Mattered:**
  - Create a quiz module with multiple-choice questions.
  - Add a 15-second timer for each question.
  - Add an exit button to leave the quiz midway.
  - Split the app into 4 separate JS files.

- **What Had to Be Corrected:**
  - Fixed timer issue so it stops when exiting the quiz early.
  - Restored flashcards view properly when leaving the quiz.
  - Removed streak and audio code to prevent console errors.
  - Cleaned up layout styles for quiz options.