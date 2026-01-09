/* =============================
   LEADERS SLIDER (RESPONSIVE + INFINITE)
============================= */

const track = document.querySelector('.leaders-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const speed = 500;
let visibleCards = window.innerWidth <= 768 ? 1 : 3;
let index = visibleCards;
let isDragging = false;
let startX = 0;

/* ---------- Helpers ---------- */
const getCardWidth = () => {
  const card = track.querySelector('.leader-card');
  const style = window.getComputedStyle(track);
  const gap = parseFloat(style.columnGap || style.gap || 0);
  return card.getBoundingClientRect().width + gap;
};


const setTransition = on => {
  track.style.transition = on ? `transform ${speed}ms ease` : 'none';
};

const translate = i => {
  track.style.transform = `translateX(-${i * getCardWidth()}px)`;
};

/* ---------- Build Clones ---------- */
let originalCards = [];

const buildSlider = () => {
  visibleCards = window.innerWidth <= 768 ? 1 : 3;
  track.innerHTML = '';
  originalCards.forEach(card => track.appendChild(card));

  const before = originalCards.slice(-visibleCards).map(c => c.cloneNode(true));
  const after  = originalCards.slice(0, visibleCards).map(c => c.cloneNode(true));

  before.forEach(c => track.prepend(c));
  after.forEach(c => track.append(c));

  index = visibleCards;
  setTransition(false);
  translate(index);
  track.offsetHeight;
  setTransition(true);
};

/* ---------- Normalize Infinite Loop ---------- */
const normalize = () => {
  const total = track.children.length;
  const max = total - visibleCards;

  if (index >= max) {
    index = visibleCards;
    setTransition(false);
    translate(index);
    track.offsetHeight;
    setTransition(true);
  }

  if (index <= 0) {
    index = max - visibleCards;
    setTransition(false);
    translate(index);
    track.offsetHeight;
    setTransition(true);
  }
};

/* ---------- Navigation ---------- */
const goTo = step => {
  index += step;
  translate(index);
  setTimeout(normalize, speed);
};

/* ---------- Init ---------- */
originalCards = [...track.children];
buildSlider();

nextBtn.addEventListener('click', () => goTo(1));
prevBtn.addEventListener('click', () => goTo(-1));

/* ---------- Touch Support ---------- */
track.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  isDragging = true;
  setTransition(false);
}, { passive: true });

track.addEventListener('touchmove', e => {
  if (!isDragging) return;
  const diff = e.touches[0].clientX - startX;
  track.style.transform =
    `translateX(${-(index * getCardWidth()) + diff}px)`;
}, { passive: true });

track.addEventListener('touchend', e => {
  isDragging = false;
  setTransition(true);

  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 60) {
    goTo(diff < 0 ? 1 : -1);
  } else {
    translate(index);
  }
});

/* ---------- Rebuild on Resize ---------- */
window.addEventListener('resize', buildSlider);

/* =============================
   LEADER VIDEO MODAL (FIXED)
============================= */

const modal = document.getElementById('videoModal');
const frame = document.getElementById('videoFrame');
const closeBtn = modal.querySelector('.close');

document.addEventListener('click', e => {
  const playBtn = e.target.closest('.play-btn');
  if (!playBtn) return;

  const card = playBtn.closest('.leader-card');
  if (!card) return;

  const avatar = card.querySelector('.leader-avatar');
  const videoUrl = avatar?.dataset.video;
  if (!videoUrl) return;

  frame.src =
    videoUrl + (videoUrl.includes('?') ? '&' : '?') + 'autoplay=1';

  modal.style.display = 'flex';
});

const closeModal = () => {
  modal.style.display = 'none';
  frame.src = '';
};

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

