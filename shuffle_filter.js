function initShuffleFilter() {
  const filterSelect = document.getElementById('category-filter');
  const statusSelect = document.getElementById('status-filter');
  const searchInput = document.getElementById('search-input');
  const shuffleBtn = document.getElementById('shuffle-btn');

  if (filterSelect) filterSelect.addEventListener('change', applyFilters);
  if (statusSelect) statusSelect.addEventListener('change', applyFilters);
  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (shuffleBtn) shuffleBtn.addEventListener('click', shuffleCurrentWords);
}

function applyFilters() {
  const category = document.getElementById('category-filter').value;
  const status = document.getElementById('status-filter').value;
  const query = document.getElementById('search-input').value.toLowerCase().trim();

  currentWords = sampleVocabulary.filter(item => {
    const matchesCategory = (category === 'All') || (item.category === category);
    const isKnown = typeof knownWordIds !== 'undefined' && knownWordIds.includes(item.id);
    const matchesStatus =
      (status === 'All') ||
      (status === 'Learned' && isKnown) ||
      (status === 'Unlearned' && !isKnown);

    const matchesSearch =
      item.french.toLowerCase().includes(query) ||
      item.armenian.toLowerCase().includes(query);

    return matchesCategory && matchesStatus && matchesSearch;
  });

  activeIndex = 0;
  renderCard(activeIndex);
}

function shuffleCurrentWords() {
  for (let i = currentWords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentWords[i], currentWords[j]] = [currentWords[j], currentWords[i]];
  }
  activeIndex = 0;
  renderCard(activeIndex);
}

document.addEventListener('DOMContentLoaded', initShuffleFilter);