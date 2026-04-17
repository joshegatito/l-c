// ══════════════════════════════
//  TYPING EFFECT
// ══════════════════════════════
const typingTarget = document.getElementById('typedText');
const phrases = ['viaja con L&C', 'descubre la selva', 'llega a Lima', 'envía encomiendas'];
let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;

function typeLoop() {
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typingTarget.innerHTML = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingTarget.innerHTML = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

// ══════════════════════════════
//  DATOS DE LA GALERÍA
//  Para agregar más fotos: duplica un objeto y ajusta src/name/category
// ══════════════════════════════
const photos = [
  // Selva Central
  { src: 'images/merced/1.webp',        name: 'La Merced',           category: 'selva',  emoji: '🌿' },
  { src: 'images/merced/2.webp',        name: 'La Merced',           category: 'selva',  emoji: '🌿' },
  { src: 'images/merced/3.webp',        name: 'La Merced',           category: 'selva',  emoji: '🌿' },
  { src: 'images/merced/4.webp',        name: 'La Merced',           category: 'selva',  emoji: '🌿' },
  { src: 'images/pichanaqui/1.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/pichanaqui/2.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/pichanaqui/3.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/pichanaqui/4.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/pichanaqui/5.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/pichanaqui/6.webp',    name: 'Pichanaqui',          category: 'selva',  emoji: '🌴' },
  { src: 'images/satipo/1.webp',        name: 'Satipo',              category: 'selva',  emoji: '🌊' },
  { src: 'images/satipo/2.webp',        name: 'Satipo',              category: 'selva',  emoji: '🌊' },
  { src: 'images/satipo/3.webp',        name: 'Satipo',              category: 'selva',  emoji: '🌊' },
  { src: 'images/satipo/4.webp',        name: 'Satipo',              category: 'selva',  emoji: '🌊' },
  { src: 'images/satipo/5.webp',        name: 'Satipo',              category: 'selva',  emoji: '🌊' },
  { src: 'images/villarica/1.webp',     name: 'Villa Rica',          category: 'selva',  emoji: '☕' },
  { src: 'images/villarica/2.webp',     name: 'Villa Rica',          category: 'selva',  emoji: '☕' },
  { src: 'images/oxapampa/1.webp',      name: 'Oxapampa',            category: 'selva',  emoji: '🏡' },
  { src: 'images/oxapampa/2.webp',      name: 'Oxapampa',            category: 'selva',  emoji: '🏡' },
  { src: 'images/mazami/1.webp',        name: 'Mazamari',            category: 'selva',  emoji: '🌿' },
  { src: 'images/mazami/2.webp',        name: 'Mazamari',            category: 'selva',  emoji: '🌿' },
  { src: 'images/mazami/3.webp',        name: 'Mazamari',            category: 'selva',  emoji: '🌿' },
  // Sierra y Costa
  { src: 'images/huancayo/1.webp',      name: 'Huancayo',            category: 'sierra', emoji: '🏙️' },
  { src: 'images/tarma/1.webp',         name: 'Tarma',               category: 'sierra', emoji: '🌸' },
];

let currentFilter = 'all';
let currentIndex  = 0;
let visiblePhotos = [...photos];

// ── Construir galería ──
function buildGallery(filter) {
  visiblePhotos = filter === 'all'
    ? photos
    : photos.filter(p => p.category === filter);

  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  visiblePhotos.forEach((photo, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';

    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.name}" loading="lazy" />
      <div class="gallery-overlay">
        <div class="zoom-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
        <span><i class="fa-solid fa-location-dot me-1"></i>${photo.name}</span>
      </div>`;

    item.addEventListener('click', () => openLightbox(i));
    grid.appendChild(item);
  });
}

// ── Filtros ──
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    buildGallery(currentFilter);
  });
});

// ── Lightbox ──
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const photo   = visiblePhotos[currentIndex];
  const img     = document.getElementById('lbImg');
  const caption = document.getElementById('lbCaption');
  img.src = photo.src;
  img.alt = photo.name;
  caption.innerHTML = `<i class="fa-solid fa-location-dot me-2 text-warning"></i>${photo.name}`;
}

function prevPhoto() {
  currentIndex = (currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

function nextPhoto() {
  currentIndex = (currentIndex + 1) % visiblePhotos.length;
  updateLightbox();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', prevPhoto);
document.getElementById('lbNext').addEventListener('click', nextPhoto);

document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  prevPhoto();
  if (e.key === 'ArrowRight') nextPhoto();
});

// ══════════════════════════════
//  SCROLL PROGRESS BAR
// ══════════════════════════════
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight * 100) + '%';
});

// ══════════════════════════════
//  PARALLAX HERO
// ══════════════════════════════
const heroSection = document.querySelector('.hero-section');
window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    heroSection.style.backgroundPositionY = (window.scrollY * 0.4) + 'px';
  }
}, { passive: true });

// ══════════════════════════════
//  CONTADOR ANIMADO
// ══════════════════════════════
function animateCounter(el, target, duration = 1600) {
  const isPercent = el.dataset.suffix === '%';
  const isPlus    = el.dataset.suffix === '+';
  let start = 0;
  const step = target / (duration / 16);

  const tick = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + (isPercent ? '%' : isPlus ? '+' : '');
    if (start < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = true;
      animateCounter(entry.target, +entry.target.dataset.target, 1600);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// ── Smooth scroll sin # en la URL ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', window.location.pathname);
  });
});

// ── AOS Init ──
AOS.init({ once: true, offset: 60 });

// ── Init galería ──
buildGallery('all');
