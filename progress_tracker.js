
let knownWordIds = JSON.parse(
    localStorage.getItem('ufar_known_words')
) || [];

function initProgressTracker() {
    const markKnownBtn = document.getElementById('mark-known-btn');

    if (markKnownBtn) {
        markKnownBtn.addEventListener('click', toggleKnownStatus);
    }

    setupKeyboardForProgress();
    updateProgressUI();
}

function toggleKnownStatus() {
    if (currentWords.length === 0) return;

    const currentId = currentWords[activeIndex].id;
    const indexInKnown = knownWordIds.indexOf(currentId);

    if (indexInKnown === -1) {
        knownWordIds.push(currentId);
    } else {
        knownWordIds.splice(indexInKnown, 1);
    }

    localStorage.setItem(
        'ufar_known_words',
        JSON.stringify(knownWordIds)
    );

    updateProgressUI();
}

function updateProgressUI() {
    const progressBar = document.getElementById('progress-bar-fill');
    const progressText = document.getElementById('progress-text');
    const markBtn = document.getElementById('mark-known-btn');

    const totalCount = sampleVocabulary.length;
    const knownCount = knownWordIds.length;

    const percentage = totalCount > 0
        ? Math.round((knownCount / totalCount) * 100)
        : 0;

    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }

    if (progressText) {
        progressText.textContent =
            `${knownCount} / ${totalCount} սովորած (${percentage}%)`;
    }

    if (markBtn && currentWords[activeIndex]) {
        const isKnown = knownWordIds.includes(
            currentWords[activeIndex].id
        );

        markBtn.innerHTML = isKnown
            ? '✓ Իմացված է <kbd class="kbd-sub">K</kbd>'
            : 'Նշել որպես իմացված <kbd class="kbd-sub">K</kbd>';

        markBtn.classList.toggle('active', isKnown);
    }
}

function setupKeyboardForProgress() {
    document.addEventListener('keydown', (e) => {
        if (
            document.activeElement.tagName === 'INPUT' ||
            document.activeElement.tagName === 'SELECT' ||
            document.activeElement.tagName === 'TEXTAREA'
        ) {
            return;
        }

        if (e.code === 'KeyK') {
            toggleKnownStatus();
        }
    });
}

const originalRenderCard = renderCard;

renderCard = function(index) {
    originalRenderCard(index);
    updateProgressUI();
};

document.addEventListener(
    'DOMContentLoaded',
    initProgressTracker
);
