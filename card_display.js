const sampleVocabulary = [
  { id: 1, french: "Algorithme", phonetics: "/al.ɡɔ.ʁitm/", armenian: "Ալգորիթմ", category: "Informatique", example: "L'algorithme de tri rapide est très efficace." },
  { id: 2, french: "Base de données", phonetics: "/baz də dɔ.ne/", armenian: "Տվյալների բազա", category: "Informatique", example: "La base de données relationnelle stocke les utilisateurs." },
  { id: 3, french: "Matrice", phonetics: "/ma.tʁis/", armenian: "Մատրից", category: "Mathématiques", example: "Calculez le déterminant de cette matrice carrée." },
  { id: 4, french: "Dérivée", phonetics: "/de.ʁi.ve/", armenian: "Ածանցյալ", category: "Mathématiques", example: "La dérivée première donne la pente de la tangente." },
  { id: 5, french: "Théorème", phonetics: "/te.ɔ.ʁɛm/", armenian: "Թեորեմ", category: "Mathématiques", example: "Le théorème de Pythagore est fondamental en géométrie." },
  { id: 6, french: "Réseau", phonetics: "/ʁe.zo/", armenian: "Համակարգչային ցանց", category: "Informatique", example: "Le réseau informatique de l'UFAR est hautement sécurisé." },
  { id: 7, french: "Intégrale", phonetics: "/ɛ̃.te.ɡʁal/", armenian: "Ինտեգրալ", category: "Mathématiques", example: "L'intégrale définie calcule l'aire sous la courbe." },
  { id: 8, french: "Compilateur", phonetics: "/kɔ̃.pi.la.tœʁ/", armenian: "Կոմպիլյատոր (Ծրագրավորում)", category: "Informatique", example: "Le compilateur traduit le code source en langage machine." },
  { id: 9, french: "Hypothèse", phonetics: "/i.pɔ.tɛz/", armenian: "Վարկած / Հիպոթեզ", category: "Vocabulaire Académique", example: "Nous devons vérifier cette hypothèse avec une expérience." },
  { id: 10, french: "Régression", phonetics: "/ʁe.ɡʁɛ.sjɔ̃/", armenian: "Ռեգրեսիա (Վիճակագրություն)", category: "Mathématiques", example: "La régression linéaire permet de modéliser les tendances." }
];

let currentWords = [...sampleVocabulary];
let activeIndex = 0;

function initCardDisplay() {
  renderCard(activeIndex);
  setupCardEvents();
  setupKeyboardShortcuts();
}

function renderCard(index) {
  const cardElement = document.getElementById('flashcard');
  if (!cardElement || currentWords.length === 0) {
    document.getElementById('card-french').textContent = "Բառեր չեն գտնվել";
    document.getElementById('card-armenian').textContent = "Փոխեք ֆիլտրը";
    document.getElementById('card-category').textContent = "---";
    document.getElementById('card-phonetic').textContent = "";
    document.getElementById('card-example').textContent = "";
    return;
  }

  const item = currentWords[index];
  
  document.getElementById('card-category').textContent = item.category;
  document.getElementById('card-french').textContent = item.french;
  document.getElementById('card-phonetic').textContent = item.phonetics;
  document.getElementById('card-armenian').textContent = item.armenian;
  document.getElementById('card-example').textContent = `« ${item.example} »`;
  
  cardElement.classList.remove('flipped');
}

function setupCardEvents() {
  const cardElement = document.getElementById('flashcard');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (cardElement) {
    cardElement.addEventListener('click', () => {
      cardElement.classList.toggle('flipped');
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeIndex > 0) {
        activeIndex--;
        renderCard(activeIndex);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (activeIndex < currentWords.length - 1) {
        activeIndex++;
        renderCard(activeIndex);
      }
    });
  }
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT') return;

    if (e.code === 'ArrowRight' && activeIndex < currentWords.length - 1) {
      activeIndex++;
      renderCard(activeIndex);
    } else if (e.code === 'ArrowLeft' && activeIndex > 0) {
      activeIndex--;
      renderCard(activeIndex);
    } else if (e.code === 'Space') {
      e.preventDefault();
      document.getElementById('flashcard')?.classList.toggle('flipped');
    }
  });
}

document.addEventListener('DOMContentLoaded', initCardDisplay);