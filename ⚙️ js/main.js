/* =========================================================
   Sunway — туристическое агентство
   Скрипты страницы
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Header: скрытие при скролле вниз ---------- */
  const header = document.getElementById('header');
  let lastY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);

    if (y > lastY && y > 300) {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }
    lastY = y;
  }, { passive: true });

  /* ---------- Мобильное меню ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');

  burger.addEventListener('click', () => mobileMenu.classList.add('open'));
  mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
  document.querySelectorAll('[data-close]').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  /* ---------- Появление блоков при скролле ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('in');
      io.unobserve(entry.target);

      entry.target.querySelectorAll('[data-count]').forEach(countUp);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Count-up цифр ---------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';

    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';

    if (target === 0) {
      el.innerHTML = '0<small>' + suffix + '</small>';
      return;
    }

    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      const value = Math.round(target * eased);
      el.innerHTML = value.toLocaleString('ru-RU') +
        (suffix ? '<small>' + suffix + '</small>' : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Таймер горячих предложений ---------- */
  function updateTimer() {
    const end = new Date();
    end.setDate(end.getDate() + 3);
    end.setHours(23, 59, 0, 0);

    const now = new Date();
    let diff = Math.max(0, end - now);

    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000);  diff -= h * 3600000;
    const m = Math.floor(diff / 60000);

    const pad = n => String(n).padStart(2, '0');
    document.getElementById('tDays').textContent  = pad(d);
    document.getElementById('tHours').textContent = pad(h);
    document.getElementById('tMins').textContent  = pad(m);
  }

  updateTimer();
  setInterval(updateTimer, 60000);

  /* ---------- prefers-reduced-motion ---------- */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }
})();
