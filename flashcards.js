/* =========================================================
   CYBERLEX — FLASHCARD ENGINE
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const flashcard    = document.getElementById('flashcard');
  const fcQuestion   = document.getElementById('fc-question');
  const fcAnswer     = document.getElementById('fc-answer');
  const fcSection    = document.getElementById('fc-section');
  const fcTag        = document.getElementById('fc-tag');
  const fcPrev       = document.getElementById('fc-prev');
  const fcNext       = document.getElementById('fc-next');
  const fcProgFill   = document.getElementById('fc-progress-fill');

  let currentIndex = 0;
  let isFlipped = false;
  const cards = FLASHCARD_DATA;

  /* ── Render Card ── */
  function renderCard(idx, animated = true) {
    const card = cards[idx];
    if (!card) return;

    // Reset flip
    flashcard.classList.remove('flipped');
    isFlipped = false;

    if (animated) {
      flashcard.style.transition = 'none';
      flashcard.style.opacity = '0';
      flashcard.style.transform = 'translateX(30px)';
      setTimeout(() => {
        flashcard.style.transition = 'opacity 0.3s ease, transform 0.3s ease, rotateY 0.6s cubic-bezier(0.4,0,0.2,1)';
        flashcard.style.opacity = '1';
        flashcard.style.transform = 'translateX(0)';
      }, 50);
    }

    fcQuestion.textContent = card.q;
    fcAnswer.textContent   = card.a;
    fcSection.textContent  = '📌 ' + card.section;
    fcTag.textContent      = `Q ${idx + 1} of ${cards.length}`;

    // Progress bar
    fcProgFill.style.width = ((idx + 1) / cards.length * 100) + '%';

    // Button states
    fcPrev.style.opacity = idx === 0 ? '0.3' : '1';
    fcNext.style.opacity = idx === cards.length - 1 ? '0.3' : '1';
  }

  /* ── Flip Card ── */
  flashcard.addEventListener('click', () => {
    isFlipped = !isFlipped;
    flashcard.classList.toggle('flipped', isFlipped);
  });

  /* ── Keyboard navigation ── */
  document.addEventListener('keydown', (e) => {
    // Only when flashcard section is visible
    const section = document.getElementById('flashcards');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      navigate(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      navigate(-1);
    } else if (e.key === ' ') {
      e.preventDefault();
      isFlipped = !isFlipped;
      flashcard.classList.toggle('flipped', isFlipped);
    }
  });

  /* ── Navigate ── */
  function navigate(dir) {
    const newIdx = currentIndex + dir;
    if (newIdx < 0 || newIdx >= cards.length) return;

    // Slide out animation
    flashcard.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    flashcard.style.opacity = '0';
    flashcard.style.transform = dir > 0 ? 'translateX(-30px)' : 'translateX(30px)';

    setTimeout(() => {
      currentIndex = newIdx;
      renderCard(currentIndex);
    }, 200);
  }

  /* ── Button events ── */
  fcPrev.addEventListener('click', () => navigate(-1));
  fcNext.addEventListener('click', () => navigate(1));

  /* ── Touch / Swipe ── */
  let touchStartX = 0;
  flashcard.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  flashcard.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      navigate(dx < 0 ? 1 : -1);
    } else {
      // Short tap = flip
      isFlipped = !isFlipped;
      flashcard.classList.toggle('flipped', isFlipped);
    }
  });

  /* ── Init ── */
  renderCard(0, false);
});
