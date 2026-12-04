# Manual Testing Report

## Feature 1: Card Display (Melanie Sargsyan)

* **What was checked:**
  - Flashcard display of French words and Armenian translations.
  - Card-flipping functionality.
  - Previous and next navigation buttons.
  - Keyboard shortcuts (arrow keys and spacebar).
  - Display of phonetics, categories, and example sentences.

* **Bugs found:**
  - Navigation could potentially exceed the available cards.
  - Flashcards needed to reset their flipped state when changing words.
  - Empty vocabulary lists needed a proper fallback message.

* **How it was fixed:**
  - Added conditions to prevent navigation beyond the first and last cards.
  - Reset the card to its original side when displaying a new word.
  - Added a message when no vocabulary words are available.
  - Checked HTML element references to ensure correct data display.

## Feature 2: Shuffle & Filter (Karina Poghosyan)

- **What was checked:**
  - Category and learning status dropdown filters.
  - Real-time search input for French and Armenian words.
  - Shuffle button functionality to randomize flashcards.
  - Card display updates after filtering or shuffling.

- **Bugs found:**
  - Filtering by learning status could fail if the learned words list was undefined.
  - Search queries with uppercase letters or extra spaces did not match properly.
  - Event listeners could cause errors if HTML elements were missing.

- **How it was fixed:**
  - Added a check to verify the learned words list exists before filtering.
  - Converted search input to lowercase and trimmed extra spaces.
  - Added null checks before attaching event listeners to HTML elements.
  - Implemented the Fisher-Yates shuffle and reset the active card index to zero.

## Feature 3: Progress Tracker (Lilit Bektashyan)

- **What was checked:**
  - Progress bar functionality and percentage calculation.
  - Progress text showing the number of learned words and total vocabulary.
  - Mark as Known button functionality to mark and unmark words.
  - Keyboard shortcut (K) to mark the current word as learned.
  - LocalStorage functionality to save learned words after page refresh.
  - Automatic progress updates when switching between flashcards.

- **Bugs found:**
  - Progress percentage calculation could cause an error if the total vocabulary count was zero.
  - HTML elements could be missing, causing errors when updating the progress bar or button.
  - Keyboard shortcuts could interfere with typing in input fields.
  - The Mark as Known button state and text could become outdated when switching between cards.
  - Learned word IDs needed to be stored and retrieved correctly.

- **How it was fixed:**
  - Added a condition to prevent division by zero when calculating progress.
  - Added null checks before updating HTML elements.
  - Implemented LocalStorage to save and restore learned word IDs.
  - Added the K keyboard shortcut to mark or unmark words.
  - Updated the button text and active class depending on the current word's learning status.
  - Connected the Progress Tracker to the renderCard() function to update progress automatically when navigating between flashcards.
  - Added keyboard input checks to prevent shortcuts from interfering with typing.

## Feature 4: Quiz Score (Member 4)
* **What was checked:** 
* **Bugs found:** 
* **How it was fixed:**