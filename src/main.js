import Lenis from 'lenis';

// Initialize Lenis smooth scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
  smoothWheel: true,
  smoothTouch: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// FAQ Toggle Logic
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for hash links using Lenis
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return; // Skip top/empty hashes
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, {
          offset: -80, // Offset to compensate for fixed navbar
        });
      }
    });
  });

  const faqButtons = document.querySelectorAll('#faq button');
  
  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const content = button.nextElementSibling;
      const icon = button.querySelector('.material-symbols-outlined');

      const isOpen = content.classList.contains('open');

      // Close all other FAQ contents and reset icons
      document.querySelectorAll('.faq-content').forEach(c => {
        c.classList.remove('open');
        c.style.maxHeight = '0px';
        c.style.opacity = '0';
      });
      document.querySelectorAll('#faq .material-symbols-outlined').forEach(i => {
        i.style.transform = 'rotate(0deg)';
      });

      // Toggle current FAQ content
      if (!isOpen) {
        content.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.opacity = '1';
        if (icon) {
          icon.style.transform = 'rotate(180deg)';
        }
      } else {
        content.classList.remove('open');
        content.style.maxHeight = '0px';
        content.style.opacity = '0';
        if (icon) {
          icon.style.transform = 'rotate(0deg)';
        }
      }
    });
  });

  // Smooth scroll reveal logic for Navbar shadow
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add('shadow-md');
      } else {
        nav.classList.remove('shadow-md');
      }
    }
  });

  // Scroll reveal observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });
  revealElements.forEach(el => revealObserver.observe(el));

  // Benefícios carousel dot navigation
  const carousel = document.getElementById('beneficios-carousel');
  const dots = document.querySelectorAll('.beneficio-dot');
  
  if (carousel && dots.length > 0) {
    const cards = carousel.querySelectorAll(':scope > div');
    
    // Update dots on scroll
    const updateDots = () => {
      const scrollLeft = carousel.scrollLeft;
      const cardWidth = cards[0]?.offsetWidth || 0;
      const gap = 20; // gap-5 = 1.25rem = 20px
      const activeIndex = Math.round(scrollLeft / (cardWidth + gap));
      
      dots.forEach((dot, i) => {
        if (i === activeIndex) {
          dot.classList.add('active');
          dot.classList.remove('bg-on-surface/20');
          dot.classList.add('bg-primary/80');
        } else {
          dot.classList.remove('active');
          dot.classList.add('bg-on-surface/20');
          dot.classList.remove('bg-primary/80');
        }
      });
    };
    
    carousel.addEventListener('scroll', updateDots, { passive: true });
    
    // Click dot to scroll to card
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        const cardWidth = cards[0]?.offsetWidth || 0;
        const gap = 20;
        carousel.scrollTo({
          left: i * (cardWidth + gap),
          behavior: 'smooth'
        });
      });
    });
  }
});
