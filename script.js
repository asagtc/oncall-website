// ---- Navbar scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// ---- Mobile menu ----
document.getElementById('mobileToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('navActions').classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('navActions').classList.remove('open');
  });
});

// ---- Smooth scroll ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Scroll animations ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fb-row, .achieve-card, .mod-card, .price-card, .review-card, .section-header, .faq-content, .newsletter-inner').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ---- Reviews Carousel ----
const track = document.getElementById('reviewsTrack');
const prevBtn = document.getElementById('reviewPrev');
const nextBtn = document.getElementById('reviewNext');
let carouselPos = 0;

function getCardWidth() {
  const card = track.querySelector('.review-card');
  if (!card) return 360;
  return card.offsetWidth + 20; // card width + gap
}

function getMaxScroll() {
  return Math.max(0, track.scrollWidth - track.parentElement.offsetWidth);
}

prevBtn.addEventListener('click', () => {
  carouselPos = Math.max(0, carouselPos - getCardWidth());
  track.style.transform = `translateX(-${carouselPos}px)`;
});

nextBtn.addEventListener('click', () => {
  carouselPos = Math.min(getMaxScroll(), carouselPos + getCardWidth());
  track.style.transform = `translateX(-${carouselPos}px)`;
});

// Touch drag for carousel
let isDragging = false;
let startX = 0;
let dragStart = 0;

track.addEventListener('mousedown', e => {
  isDragging = true;
  startX = e.clientX;
  dragStart = carouselPos;
  track.classList.add('dragging');
});

track.addEventListener('touchstart', e => {
  isDragging = true;
  startX = e.touches[0].clientX;
  dragStart = carouselPos;
}, { passive: true });

window.addEventListener('mousemove', e => {
  if (!isDragging) return;
  const diff = startX - e.clientX;
  carouselPos = Math.max(0, Math.min(getMaxScroll(), dragStart + diff));
  track.style.transform = `translateX(-${carouselPos}px)`;
});

window.addEventListener('touchmove', e => {
  if (!isDragging) return;
  const diff = startX - e.touches[0].clientX;
  carouselPos = Math.max(0, Math.min(getMaxScroll(), dragStart + diff));
  track.style.transform = `translateX(-${carouselPos}px)`;
}, { passive: true });

window.addEventListener('mouseup', () => {
  isDragging = false;
  track.classList.remove('dragging');
});

window.addEventListener('touchend', () => {
  isDragging = false;
});

// ---- FAQ Accordion ----
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const wasActive = item.classList.contains('active');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    // Toggle clicked
    if (!wasActive) {
      item.classList.add('active');
    }
  });
});

// Open first FAQ by default
const firstFaq = document.querySelector('.faq-item');
if (firstFaq) firstFaq.classList.add('active');
