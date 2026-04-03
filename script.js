// ── INIT AOS ANIMATION ──
AOS.init({ duration: 700, once: true, offset: 60 });

// ── INIT SWIPER ──
new Swiper('.mySwiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true },
  breakpoints: {
    640:  { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  }
});

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', function(e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .feature-card, .price-card').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cursor.style.background = 'rgba(255,92,0,0.2)';
  });
  el.addEventListener('mouseleave', function() {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'transparent';
  });
});

// ── MOBILE MENU ──
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

// ── PROGRESS BARS ANIMATION ON SCROLL ──
const bars = document.querySelectorAll('.spec-bar-fill');
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.getAttribute('data-width');
    }
  });
}, { threshold: 0.3 });

bars.forEach(function(bar) {
  bar.setAttribute('data-width', bar.style.width);
  bar.style.width = '0%';
  observer.observe(bar);
});
