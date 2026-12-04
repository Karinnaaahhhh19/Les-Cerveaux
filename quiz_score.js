let quizScore = 0;
let quizQuestionIndex = 0;
let quizTimerInterval = null;
let timeLeft = 15;

function initQuiz() {
  const startQuizBtn = document.getElementById('start-quiz-btn');
  const exitQuizBtn = document.getElementById('exit-quiz-btn');

  if (startQuizBtn) {
    startQuizBtn.addEventListener('click', startQuiz);
  }

  if (exitQuizBtn) {
    exitQuizBtn.addEventListener('click', exitQuizMidway);
  }
}

function startQuiz() {
  quizScore = 0;
  quizQuestionIndex = 0;
  
  document.querySelector('.card-section').style.display = 'none';
  document.querySelector('.toolbar-section').style.display = 'none';
  
  const quizBox = document.getElementById('quiz-box');
  quizBox.style.display = 'flex';
  
  renderQuizQuestion();
}

function exitQuizMidway() {
  clearInterval(quizTimerInterval);
  
  // Թաքցնում ենք Quiz-ը և ցուցադրում քարտերը
  document.getElementById('quiz-box').style.display = 'none';
  document.querySelector('.card-section').style.display = 'flex';
  document.querySelector('.toolbar-section').style.display = 'flex';
}

function renderQuizQuestion() {
  clearInterval(quizTimerInterval);
  
  if (quizQuestionIndex >= sampleVocabulary.length) {
    showQuizResults();
    return;
  }

  timeLeft = 15;
  document.getElementById('quiz-timer').textContent = `⏱️ ${timeLeft}վ`;
  document.getElementById('quiz-step').textContent = `Հարց ${quizQuestionIndex + 1} / ${sampleVocabulary.length}`;

  quizTimerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('quiz-timer').textContent = `⏱️ ${timeLeft}վ`;
    if (timeLeft <= 0) {
      clearInterval(quizTimerInterval);
      handleAnswer(false);
    }
  }, 1000);

  const currentQuestion = sampleVocabulary[quizQuestionIndex];
  document.getElementById('quiz-question').textContent = `Ի՞նչ է նշանակում «${currentQuestion.french}»-ը:`;

  let options = [currentQuestion.armenian];
  while (options.length < 3) {
    let randomItem = sampleVocabulary[Math.floor(Math.random() * sampleVocabulary.length)].armenian;
    if (!options.includes(randomItem)) {
      options.push(randomItem);
    }
  }
  options.sort(() => Math.random() - 0.5);

  const optionsContainer = document.getElementById('quiz-options');
  optionsContainer.innerHTML = '';

  options.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-secondary quiz-opt-btn';
    btn.textContent = option;
    btn.onclick = () => {
      clearInterval(quizTimerInterval);
      handleAnswer(option === currentQuestion.armenian);
    };
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(isCorrect) {
  if (isCorrect) quizScore += 10;
  quizQuestionIndex++;
  renderQuizQuestion();
}

function showQuizResults() {
  clearInterval(quizTimerInterval);
  const quizBox = document.getElementById('quiz-box');
  const maxScore = sampleVocabulary.length * 10;
  const percentage = Math.round((quizScore / maxScore) * 100);

  quizBox.innerHTML = `
    <div style="text-align: center;">
      <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">Թեստն ավարտվեց 🎉</h2>
      <p style="font-size: 1.2rem; color: var(--accent-cyan); margin: 1rem 0;">
        Ձեր արդյունքը: <strong>${quizScore} / ${maxScore}</strong> (${percentage}%)
      </p>
      <button onclick="exitQuizMidway()" class="btn btn-primary" style="margin: 0 auto;">
        Վերադառնալ Քարտերին
      </button>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', initQuiz);