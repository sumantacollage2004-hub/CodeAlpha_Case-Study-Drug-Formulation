// ── State ──
let current = 0;
const TOTAL = 7;

// ── DOM refs ──
const slides = () => document.querySelectorAll('.slide');
const dots   = () => document.querySelectorAll('.dot');
const counter = document.getElementById('slide-counter');
const progress = document.getElementById('progress-bar');

// ── Go to slide ──
function goTo(index, dir = 1) {
  const all = slides();
  const dd  = dots();

  // Exit current
  all[current].classList.remove('active');
  all[current].classList.add('exit');
  setTimeout(() => all[current].classList.remove('exit'), 600);

  // Activate next
  current = (index + TOTAL) % TOTAL;
  all[current].classList.add('active');

  // Dots
  dd.forEach((d, i) => d.classList.toggle('active', i === current));

  // Counter
  counter.textContent = `${current + 1} / ${TOTAL}`;

  // Progress
  progress.style.width = ((current + 1) / TOTAL * 100) + '%';

  // Trigger bar animations on slide 5
  if (current === 4) triggerBars();
}

function next() { goTo(current + 1,  1); }
function prev() { goTo(current - 1, -1); }

// ── Keyboard ──
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')                     { e.preventDefault(); prev(); }
});

// ── Nav buttons ──
document.getElementById('btn-prev').addEventListener('click', prev);
document.getElementById('btn-next').addEventListener('click', next);

// ── Dot clicks ──
dots().forEach((d, i) => d.addEventListener('click', () => goTo(i)));

// ── Touch / swipe ──
let touchX = 0;
document.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; });
document.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
});

// ── Bar animation (Slide 5) ──
function triggerBars() {
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(b => {
    const target = b.dataset.width;
    setTimeout(() => { b.style.width = target; }, 100);
  });
}

// ── Init ──
(function init() {
  slides()[0].classList.add('active');
  dots()[0].classList.add('active');
  counter.textContent = `1 / ${TOTAL}`;
  progress.style.width = (1 / TOTAL * 100) + '%';
})();
