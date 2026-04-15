// Cinematic Scroll Reveal via IntersectionObserver
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 120); // Staggered delay logic
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.glass-card, .massive-typography, .support-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
  observer.observe(el);
});

// Dynamic Class Injection for Reveal
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.innerHTML = `
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
});

// --- ОНОВЛЕНА ЛОГІКА НАВІГАЦІЇ В КАРУСЕЛІ ---
const track = document.querySelector('.carousel-track');
const btnLeft = document.querySelector('.nav-btn.left');
const btnRight = document.querySelector('.nav-btn.right');

if(track && btnLeft && btnRight) {
  const firstCard = track.querySelector('.carousel-card');
  const updateButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    btnLeft.style.opacity = track.scrollLeft <= 0 ? '0.2' : '1';
    btnLeft.style.pointerEvents = track.scrollLeft <= 0 ? 'none' : 'all';
    btnRight.style.opacity = track.scrollLeft >= maxScroll - 5 ? '0.2' : '1';
    btnRight.style.pointerEvents = track.scrollLeft >= maxScroll - 5 ? 'none' : 'all';
  };

  let scrollStep;
  const calculateScrollStep = () => {
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      scrollStep = cardWidth + gap;
    } else {
      scrollStep = 0; 
    }
  };

  calculateScrollStep(); 

  btnLeft.addEventListener('click', () => {
    calculateScrollStep(); 
    track.scrollBy({ left: -scrollStep, behavior: 'smooth' }); 
  });
  
  btnRight.addEventListener('click', () => {
    calculateScrollStep(); 
    track.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', () => {
    updateButtons();
    calculateScrollStep(); 
  });
  updateButtons();
}