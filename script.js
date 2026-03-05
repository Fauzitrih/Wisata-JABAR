const WisataApp = {
  currentSlide: 1,
  totalSlides: 6,
  autoPlayInterval: null,

  // Inisialisasi aplikasi
  init() {
    this.startAutoPlay();
  },

  // Tampilkan slide tertentu
  showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    // Loop slide
    if (n > this.totalSlides) this.currentSlide = 1;
    if (n < 1) this.currentSlide = this.totalSlides;

    // Sembunyikan semua slide
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Tampilkan slide aktif
    slides[this.currentSlide - 1].classList.add('active');
    dots[this.currentSlide - 1].classList.add('active');
  },

  // Slide sebelumnya
  prevSlide() {
    this.currentSlide--;
    this.showSlide(this.currentSlide);
    this.resetAutoPlay();
  },

  // Slide berikutnya
  nextSlide() {
    this.currentSlide++;
    this.showSlide(this.currentSlide);
    this.resetAutoPlay();
  },

  // Ke slide tertentu (dari dot indicator)
  goToSlide(n) {
    this.currentSlide = n;
    this.showSlide(this.currentSlide);
    this.resetAutoPlay();
  },

  // Auto play slider setiap 5 detik
  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.currentSlide++;
      this.showSlide(this.currentSlide);
    }, 5000);
  },

  // Reset auto play
  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  },

  // Putar video
  playVideo(cardNum, videoUrl) {
    const videoBox = document.getElementById(`vw${cardNum}`);
    if (!videoBox.querySelector('iframe')) {
      const iframe = document.createElement('iframe');
      iframe.src = videoUrl;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoBox.innerHTML = '';
      videoBox.appendChild(iframe);
    }
  }
};

// Jalankan aplikasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  WisataApp.init();
});
