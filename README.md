# French Flashcards for UFAR Students

**Live App:** [UFAR French Vocab Studio](https://karinnaaahhhh19.github.io/Les-Cerveaux/)

## About the Project

French Flashcards is a web application designed for UFAR students to practice and improve their French vocabulary through interactive flashcards and quizzes.

## Team Members & Features

- **Melanie Sargsyan:** Card Flipping (`card_display.js`)
- **Karina Poghosyan:** Shuffle & Filter (`shuffle_filter.js`)
- **Lilit Bektashyan:** Progress Tracker (`progress_tracker.js`)
- **Manuk Simonyan:** Quiz Score (`quiz_score.js`)

## Technologies Used

- **HTML** – Application structure and layout.
- **CSS** – Styling, modular design, and 3D card flip animations.
- **JavaScript** – Application logic, LocalStorage, and quiz functionality.

## CI/CD & Automated Testing

The project uses **GitHub Actions** (`.github/workflows/check.yml`) to automatically check code quality and project integrity on every push and pull request.

The workflow includes:

- **File Structure Check:** Checks that essential project files are present (`index.html`, `style.css`, JavaScript files, and `README.md`).
- **JavaScript Syntax Check:** Validates JavaScript files using Node.js (`node --check`).
- **HTML Code Review:** Checks HTML syntax and code quality using `htmlhint`.

## How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/Karinnaaahhh19/Les-Cerveaux.git
   ```

2. Open the project folder.
3. Open `index.html` in any web browser.

## Project Goal

Our goal is to make French vocabulary learning easier, more interactive, and more effective for UFAR students.