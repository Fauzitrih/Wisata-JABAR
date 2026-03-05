let currentSlide = 1;
const totalSlides = 6;
let autoPlayInterval;

// Tampilkan slide ke-n
function showSlide(n) {
  if (n > totalSlides) currentSlide = 1;
  if (n < 1) currentSlide = totalSlides;

  document.querySelectorAll('.slide').forEach((el, i) =>
    el.classList.toggle('active', i === currentSlide - 1)
  );
  document.querySelectorAll('.dot').forEach((el, i) =>
    el.classList.toggle('active', i === currentSlide - 1)
  );
}

function prevSlide() {
  currentSlide--;
  showSlide(currentSlide);
  resetAutoPlay();
}

function nextSlide() {
  currentSlide++;
  showSlide(currentSlide);
  resetAutoPlay();
}

function goToSlide(n) {
  currentSlide = n;
  showSlide(currentSlide);
  resetAutoPlay();
}

function startAutoPlay() {
  autoPlayInterval = setInterval(() => {
    currentSlide++;
    showSlide(currentSlide);
  }, 5000);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

// Putar video YouTube saat thumbnail diklik
function playVideo(cardNum, videoUrl) {
  const box = document.getElementById(`vw${cardNum}`);
  if (!box.querySelector('iframe')) {
    const iframe = document.createElement('iframe');
    iframe.src = videoUrl;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(iframe);
  }
}

// Buka video YouTube di tab baru
function OpenVideo(url) {
  window.open(url, '_blank');
}

// Toggle hamburger menu
function toggleMenu() {
  const navMenu = document.getElementById('navMenu');
  navMenu.classList.toggle('active');
}

function closeMenu() {
  const navMenu = document.getElementById('navMenu');
  navMenu.classList.remove('active');
}

// Tutup menu saat klik di luar
document.addEventListener('click', function(event) {
  const nav = document.querySelector('nav');
  const navMenu = document.getElementById('navMenu');
  const hamburger = document.querySelector('.hamburger');
  
  if (!nav.contains(event.target)) {
    navMenu.classList.remove('active');
  }
});

// Mulai saat halaman siap
document.addEventListener('DOMContentLoaded', startAutoPlay);
