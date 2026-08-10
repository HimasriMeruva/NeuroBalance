/* ============================================================
   NeuroBalance — Core JavaScript
   ============================================================ */

// ─── Theme ───────────────────────────────────────────────────
const Theme = {
  key: 'nb_theme',
  get() { return localStorage.getItem(this.key) || 'dark'; },
  set(theme) {
    localStorage.setItem(this.key, theme);
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
  },
  toggle() {
    this.set(this.get() === 'dark' ? 'light' : 'dark');
  },
  init() {
    this.set(this.get());
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', () => this.toggle());
  }
};

// ─── Storage ─────────────────────────────────────────────────
const Store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem('nb_' + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('nb_' + key, JSON.stringify(value)); }
    catch(e) { console.warn('Storage error', e); }
  },
  remove(key) { localStorage.removeItem('nb_' + key); }
};

// ─── Auth ─────────────────────────────────────────────────────
const Auth = {
  getUser() { return Store.get('user'); },
  isLoggedIn() { return !!this.getUser(); },
  login(user, remember = false) {
    Store.set('user', user);
    Store.set('session', { ts: Date.now(), remember });
    Store.set('logged_in', true);
  },
  logout() {
    Store.remove('user');
    Store.remove('session');
    Store.remove('logged_in');
    window.location.href = '/index.html';
  },
  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = '../pages/login.html';
      return false;
    }
    return true;
  }
};

// ─── Toast ───────────────────────────────────────────────────
const Toast = {
  container: null,
  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'info', duration = 3500) {
    this.init();
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `
      <i class="fas ${icons[type]} toast-icon"></i>
      <span class="toast-msg">${message}</span>
      <button class="toast-close" aria-label="Close"><i class="fas fa-times"></i></button>
    `;
    this.container.appendChild(t);
    t.querySelector('.toast-close').addEventListener('click', () => this.remove(t));
    setTimeout(() => this.remove(t), duration);
  },
  remove(el) {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 300);
  },
  success(msg) { this.show(msg, 'success'); },
  error(msg) { this.show(msg, 'error'); },
  info(msg) { this.show(msg, 'info'); },
  warning(msg) { this.show(msg, 'warning'); }
};

// ─── Loading Screen ───────────────────────────────────────────
function hideLoader() {
  const loader = document.getElementById('loading-screen');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 1800);
  }
}

// ─── Navbar ───────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }
}

// ─── AOS Init ─────────────────────────────────────────────────
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  }
}

// ─── FAQ Accordion ────────────────────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Close others
      document.querySelectorAll('.faq-q').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });
}

// ─── Counter Animation ────────────────────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimal = parseInt(el.dataset.decimal || 0);
  const duration = 2000;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = decimal > 0 ? current.toFixed(decimal) : Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, step);
}

function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = true;
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter, .stat-num').forEach(el => observer.observe(el));
}

// ─── Notifications ────────────────────────────────────────────
const Notifications = {
  key: 'nb_notifications',
  get() { return Store.get('notifications', []); },
  add(msg, type = 'info') {
    const notifs = this.get();
    notifs.unshift({ id: Date.now(), msg, type, read: false, ts: new Date().toISOString() });
    Store.set('notifications', notifs.slice(0, 50));
    this.updateBadge();
  },
  markRead(id) {
    const notifs = this.get().map(n => n.id === id ? {...n, read: true} : n);
    Store.set('notifications', notifs);
    this.updateBadge();
  },
  markAllRead() {
    Store.set('notifications', this.get().map(n => ({...n, read: true})));
    this.updateBadge();
  },
  unreadCount() { return this.get().filter(n => !n.read).length; },
  updateBadge() {
    const count = this.unreadCount();
    document.querySelectorAll('.notif-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// ─── Gamification ─────────────────────────────────────────────
const Gamification = {
  getProfile() {
    return Store.get('gamification', {
      xp: 0, level: 1, streak: 0, lastLogin: null,
      badges: [], dailyReward: null
    });
  },
  addXP(amount) {
    const p = this.getProfile();
    p.xp += amount;
    p.level = Math.floor(p.xp / 500) + 1;
    Store.set('gamification', p);
    Toast.success(`+${amount} XP earned! 🎉`);
    this.checkBadges(p);
  },
  updateStreak() {
    const p = this.getProfile();
    const today = new Date().toDateString();
    if (p.lastLogin === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    p.streak = p.lastLogin === yesterday ? p.streak + 1 : 1;
    p.lastLogin = today;
    Store.set('gamification', p);
    if (p.streak > 0 && p.streak % 7 === 0) {
      Toast.success(`🔥 ${p.streak}-day streak! Amazing!`);
    }
  },
  checkBadges(p) {
    const badges = [
      { id: 'focus_master', name: 'Focus Master', condition: () => Store.get('focus_sessions', 0) >= 10 },
      { id: 'detox_hero', name: 'Digital Detox Hero', condition: () => p.streak >= 7 },
      { id: 'productivity', name: 'Productivity Champion', condition: () => p.xp >= 2000 },
      { id: 'mind_guardian', name: 'Mind Guardian', condition: () => Store.get('meditation_mins', 0) >= 60 },
      { id: 'recovery_expert', name: 'Recovery Expert', condition: () => p.streak >= 21 }
    ];
    badges.forEach(b => {
      if (b.condition() && !p.badges.includes(b.id)) {
        p.badges.push(b.id);
        Store.set('gamification', p);
        Toast.success(`🏆 Badge unlocked: ${b.name}!`);
      }
    });
  }
};

// ─── Scheduled Notifications ─────────────────────────────────
function scheduleReminders() {
  const settings = Store.get('settings', { reminders: true });
  if (!settings.reminders) return;
  const messages = [
    { msg: '💧 Time to drink some water!', type: 'info', interval: 7200000 },
    { msg: '🧘 Take a mindful break', type: 'info', interval: 3600000 },
    { msg: '👁️ Look away from the screen for 20 seconds', type: 'info', interval: 5400000 }
  ];
  messages.forEach(m => {
    setInterval(() => {
      if (document.visibilityState === 'visible') {
        Toast.info(m.msg);
        Notifications.add(m.msg, m.type);
      }
    }, m.interval);
  });
}

// ─── AI Daily Quote ───────────────────────────────────────────
const quotes = [
  "The goal is not to be perfect. The goal is to be better than yesterday.",
  "Every moment you choose presence over scrolling is a victory.",
  "Your mind is your most valuable asset. Protect it.",
  "Small steps every day lead to extraordinary change.",
  "You are not your phone. You are so much more.",
  "Recovery is not linear. Every effort counts.",
  "Boredom is the birthplace of creativity. Embrace it.",
  "Deep work creates deep life. Focus is a superpower.",
  "The quality of your attention determines the quality of your life.",
  "Disconnecting is not weakness — it's wisdom.",
  "Real connection happens in person, not on a screen.",
  "Your future self is watching. Make them proud.",
  "Stillness is where clarity lives.",
  "Build habits that serve your goals, not algorithms.",
  "Every hour of deep focus is an investment in your future."
];

function getDailyQuote() {
  const dayIndex = Math.floor(Date.now() / 86400000) % quotes.length;
  return quotes[dayIndex];
}

// ─── Sidebar (Dashboard) ──────────────────────────────────────
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const menuBtn = document.getElementById('topbar-menu-btn');
  const closeBtn = document.getElementById('sidebar-close');

  function openSidebar() {
    sidebar?.classList.add('open');
    overlay?.classList.add('show');
  }
  function closeSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('show');
  }

  menuBtn?.addEventListener('click', openSidebar);
  closeBtn?.addEventListener('click', closeSidebar);
  overlay?.addEventListener('click', closeSidebar);

  // Active nav item
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href && href.includes(currentPath)) {
      item.classList.add('active');
    }
  });
}

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  initNavbar();
  initAOS();
  initFAQ();
  initCounters();
  initSidebar();
  hideLoader();
  Gamification.updateStreak();
  Notifications.updateBadge();
  scheduleReminders();

  // Render user info in sidebar
  const user = Auth.getUser();
  if (user) {
    document.querySelectorAll('.sidebar-username').forEach(el => el.textContent = user.name || user.email);
    document.querySelectorAll('.sidebar-email').forEach(el => el.textContent = user.email);
    const g = Gamification.getProfile();
    document.querySelectorAll('.sidebar-level').forEach(el => el.textContent = `Level ${g.level}`);
    document.querySelectorAll('.sidebar-xp').forEach(el => el.textContent = `${g.xp} XP`);
  }
});

// Expose globally
window.Store = Store;
window.Auth = Auth;
window.Toast = Toast;
window.Notifications = Notifications;
window.Gamification = Gamification;
window.getDailyQuote = getDailyQuote;
