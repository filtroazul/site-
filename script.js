const preloader = document.getElementById('preloader');

window.addEventListener('load', () => {
  setTimeout(() => preloader.classList.add('hide'), 1650);
});

const roles = [
  'Publicitária',
  'Planejamento Estratégico',
  'Bicampeã da Expocom Sudeste',
  'Branding e Posicionamento',
  'Campeã da Ecosmostra 2026'
];

const typedText = document.getElementById('typed-text');
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    typedText.textContent = current.slice(0, letterIndex + 1);
    letterIndex += 1;

    if (letterIndex === current.length) {
      deleting = true;
      setTimeout(typingLoop, 1300);
      return;
    }

    setTimeout(typingLoop, 90);
  } else {
    typedText.textContent = current.slice(0, letterIndex - 1);
    letterIndex -= 1;

    if (letterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typingLoop, 45);
  }
}

typingLoop();

const revealElements = document.querySelectorAll('.reveal, .reveal-bg, .bg-animate');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const splitNodes = document.querySelectorAll('.split');
splitNodes.forEach((node) => {
  const original = node.textContent;
  node.textContent = '';

  // agrupa as letras por palavra para o t\u00EDtulo nunca quebrar no meio de um nome
  let index = 0;
  original.split(' ').forEach((word, wordIndex, words) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'word';
    wordSpan.style.whiteSpace = 'nowrap';
    wordSpan.style.display = 'inline-block';
    [...word].forEach((char) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.style.setProperty('--i', index++);
      span.textContent = char;
      wordSpan.appendChild(span);
    });
    node.appendChild(wordSpan);
    if (wordIndex < words.length - 1) {
      node.appendChild(document.createTextNode(' '));
      index++;
    }
  });
});

/* =========================
   PARALLAX (AJUSTADO)
   ========================= */
const parallaxNodes = [...document.querySelectorAll('.parallax')];

// guarda transform base (caso algum tenha)
const parallaxBase = new Map();
parallaxNodes.forEach((node) => {
  const current = getComputedStyle(node).transform;
  parallaxBase.set(node, current && current !== 'none' ? current : '');
});

let ticking = false;

function applyParallax() {
  const y = window.scrollY;

  parallaxNodes.forEach((node) => {
    const speed = parseFloat(node.dataset.speed ?? '0.08');
    // aplica somente o translateY do parallax
    node.style.transform = `translateY(${y * speed}px)`;
  });

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(applyParallax);
    ticking = true;
  }
}, { passive: true });

// aplica logo no início
applyParallax();

/* =========================
   CARROSSEL
   ========================= */
const track = document.getElementById('project-track');
const prevButton = document.querySelector('.nav.prev');
const nextButton = document.querySelector('.nav.next');
let currentSlide = 0;

function cardPerView() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 980) return 2;
  return 4;
}

function maxSlideIndex() {
  const cards = [...track.children];
  return Math.max(0, cards.length - cardPerView());
}

function updateCarousel() {
  const card = track.querySelector('.project-card');
  if (!card) return;

  const gap = parseFloat(getComputedStyle(track).gap || '16');
  const step = card.getBoundingClientRect().width + gap;
  track.style.transform = `translateX(-${currentSlide * step}px)`;

  prevButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide >= maxSlideIndex();
}

prevButton.addEventListener('click', () => {
  currentSlide = Math.max(0, currentSlide - 1);
  updateCarousel();
});

nextButton.addEventListener('click', () => {
  currentSlide = Math.min(maxSlideIndex(), currentSlide + 1);
  updateCarousel();
});

window.addEventListener('resize', () => {
  currentSlide = Math.min(currentSlide, maxSlideIndex());
  updateCarousel();
});

updateCarousel();
