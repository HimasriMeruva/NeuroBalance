/* ============================================================
   NeuroBalance — Landing Page JS
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Animate hero stat numbers
  const heroStats = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        const target = parseInt(e.target.dataset.target, 10);
        animateHeroNum(e.target, target);
      }
    });
  }, { threshold: 0.3 });
  heroStats.forEach(el => observer.observe(el));

  function animateHeroNum(el, target) {
    let current = 0;
    const duration = 1800;
    const step = 20;
    const inc = target / (duration / step);
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, step);
  }

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
