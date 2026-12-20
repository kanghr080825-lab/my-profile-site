(() => {
  const root = document.documentElement;
  const header = document.getElementById('header');
  const mobileMenu = document.getElementById('mobileMenu');

  // Dark mode toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    localStorage.theme = dark ? 'dark' : 'light';
  });

  // Mobile menu
  document.getElementById('menuBtn').addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

  // Header background on scroll
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal on scroll + skill bars
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-bar').forEach(b => { b.style.width = b.dataset.level + '%'; });
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Active nav link
  const links = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));

  // Copy to clipboard + toast
  const toast = document.getElementById('toast');
  let timer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.remove('opacity-0');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.add('opacity-0'), 1800);
  };
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast('복사되었습니다');
      } catch {
        showToast('복사에 실패했습니다');
      }
    });
  });
})();
