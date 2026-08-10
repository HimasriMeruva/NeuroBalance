/* ============================================================
   NeuroBalance — Premium Animations Engine
   All features are additive — zero existing logic modified
   ============================================================ */
'use strict';

const NB_Anim = (() => {

  /* ── Config ───────────────────────────────────────────── */
  const CFG = {
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    soundEnabled:  (localStorage.getItem('nb_sound') ?? 'true') === 'true',
    particlesEnabled: true,
    staggerBase: 80,    // ms between staggered items
  };

  /* ── Audio Context ─────────────────────────────────────── */
  let _audioCtx = null;
  function _ctx() {
    if (!_audioCtx && CFG.soundEnabled) {
      try { _audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }
    return _audioCtx;
  }

  function playTone(freq, type = 'sine', duration = 0.15, vol = 0.18) {
    if (!CFG.soundEnabled || CFG.reducedMotion) return;
    const ctx = _ctx(); if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start(); osc.stop(ctx.currentTime + duration);
    } catch(e) {}
  }

  const Sounds = {
    click()       { playTone(440, 'sine', 0.08, 0.12); },
    success()     { [523,659,784].forEach((f,i) => setTimeout(() => playTone(f,'sine',0.18), i*120)); },
    error()       { playTone(220, 'sawtooth', 0.25, 0.15); },
    levelUp()     { [392,523,659,784,1047].forEach((f,i) => setTimeout(() => playTone(f,'sine',0.22), i*100)); },
    achievement() { [659,784,1047].forEach((f,i) => setTimeout(() => playTone(f,'triangle',0.2), i*100)); },
    coinCollect() { playTone(880, 'sine', 0.12, 0.2); setTimeout(() => playTone(1100,'sine',0.1,0.18), 80); },
    cardFlip()    { playTone(330, 'triangle', 0.1, 0.14); },
    cardMatch()   { playTone(523, 'sine', 0.2, 0.2); setTimeout(() => playTone(784,'sine',0.18,0.18), 120); },
    combo()       { playTone(880, 'square', 0.12, 0.22); },
    streak()      { [523,659,784,880].forEach((f,i) => setTimeout(() => playTone(f,'sine',0.14), i*80)); },
    breakTimer()  { playTone(440,'sine',0.3,0.15); },
  };

  /* ── Particle Canvas ─────────────────────────────────────── */
  let _canvas, _ctx2, _particles = [], _rafPart;

  function initParticles() {
    if (CFG.reducedMotion) return;
    _canvas = document.createElement('canvas');
    _canvas.id = 'nb-particles-canvas';
    _canvas.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:0.45;';
    document.body.appendChild(_canvas);
    _ctx2 = _canvas.getContext('2d');
    _resize();
    window.addEventListener('resize', _resize);
    _spawnParticles();
    _animParticles();
  }

  function _resize() {
    if (!_canvas) return;
    _canvas.width  = window.innerWidth;
    _canvas.height = window.innerHeight;
  }

  const PARTICLE_ICONS = ['🧠','⚡','✨','💡','🎯','🌟','💎','🔮'];

  function _spawnParticles() {
    _particles = [];
    const count = Math.min(18, Math.floor(window.innerWidth / 80));
    for (let i = 0; i < count; i++) {
      _particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.3 - Math.random() * 0.5,
        size: 10 + Math.random() * 10,
        opacity: 0.1 + Math.random() * 0.25,
        icon: PARTICLE_ICONS[Math.floor(Math.random() * PARTICLE_ICONS.length)],
        life: Math.random() * 200,
        maxLife: 200 + Math.random() * 300,
      });
    }
  }

  function _animParticles() {
    _rafPart = requestAnimationFrame(_animParticles);
    if (!_ctx2 || !_canvas) return;
    _ctx2.clearRect(0, 0, _canvas.width, _canvas.height);
    _particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.life++;
      const t = p.life / p.maxLife;
      const opacity = t < 0.1 ? t * 10 * p.opacity : t > 0.8 ? (1-t) * 5 * p.opacity : p.opacity;
      _ctx2.globalAlpha = Math.max(0, opacity);
      _ctx2.font = p.size + 'px serif';
      _ctx2.fillText(p.icon, p.x, p.y);
      if (p.life >= p.maxLife || p.y < -30) {
        _particles[i] = {
          x: Math.random() * _canvas.width,
          y: _canvas.height + 20,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -0.3 - Math.random() * 0.6,
          size: 10 + Math.random() * 10,
          opacity: 0.1 + Math.random() * 0.25,
          icon: PARTICLE_ICONS[Math.floor(Math.random() * PARTICLE_ICONS.length)],
          life: 0,
          maxLife: 200 + Math.random() * 300,
        };
      }
    });
    _ctx2.globalAlpha = 1;
  }

  /* ── Stagger entrance observer ──────────────────────────── */
  function initStagger() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.nbSeen) {
          entry.target.dataset.nbSeen = '1';
          const idx = parseInt(entry.target.dataset.nbStagger || '0');
          entry.target.style.animationDelay = (idx * CFG.staggerBase) + 'ms';
          entry.target.classList.add('nb-visible');
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('[data-nb-stagger]').forEach((el, i) => {
      el.dataset.nbStagger = i;
      observer.observe(el);
    });
  }

  /* ── Ripple Effect ──────────────────────────────────────── */
  function addRipples(selector = '.btn') {
    document.querySelectorAll(selector).forEach(btn => {
      if (btn.dataset.nbRipple) return;
      btn.dataset.nbRipple = '1';
      btn.classList.add('nb-ripple-wrap');
      btn.addEventListener('click', e => {
        if (CFG.reducedMotion) return;
        const r = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        r.className = 'nb-ripple-effect';
        r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
        btn.appendChild(r);
        setTimeout(() => r.remove(), 700);
        Sounds.click();
      });
    });
  }

  /* ── Mouse Tilt on game cards ───────────────────────────── */
  function addTiltEffect(selector = '.ng-game-card') {
    if (CFG.reducedMotion || window.innerWidth < 768) return;
    document.querySelectorAll(selector).forEach(card => {
      if (card.dataset.nbTilt) return;
      card.dataset.nbTilt = '1';
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const xPct = ((e.clientX - r.left) / r.width  - 0.5) * 14;
        const yPct = ((e.clientY - r.top)  / r.height - 0.5) * -14;
        card.style.transform = `perspective(900px) rotateX(${yPct}deg) rotateY(${xPct}deg) translateY(-6px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
        setTimeout(() => card.style.transition = '', 400);
      });
    });
  }

  /* ── Hover Particles on game cards ─────────────────────── */
  function addHoverParticles(selector = '.ng-game-card') {
    if (CFG.reducedMotion) return;
    document.querySelectorAll(selector).forEach(card => {
      if (card.dataset.nbHoverPart) return;
      card.dataset.nbHoverPart = '1';
      let pInterval;
      card.addEventListener('mouseenter', () => {
        pInterval = setInterval(() => {
          const dot = document.createElement('span');
          const x = Math.random() * 100, y = Math.random() * 100;
          dot.style.cssText = `position:absolute;width:4px;height:4px;border-radius:50%;
            background:${['#6366F1','#06B6D4','#10B981','#F59E0B'][Math.floor(Math.random()*4)]};
            left:${x}%;top:${y}%;pointer-events:none;z-index:5;
            animation:nb-particleDrift 1.2s ease forwards;`;
          card.appendChild(dot);
          setTimeout(() => dot.remove(), 1300);
        }, 120);
      });
      card.addEventListener('mouseleave', () => { clearInterval(pInterval); });
    });
  }

  /* ── XP Fly-Up ──────────────────────────────────────────── */
  function showXPFly(amount, x, y) {
    if (CFG.reducedMotion) return;
    const el = document.createElement('div');
    el.className = 'nb-xp-toast';
    el.textContent = '+' + amount + ' XP';
    el.style.left = (x || window.innerWidth * 0.5) + 'px';
    el.style.top  = (y || window.innerHeight * 0.5) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
    Sounds.coinCollect();
  }

  /* ── Coin Fly to wallet ─────────────────────────────────── */
  function showCoinFly(fromEl, count = 3) {
    if (CFG.reducedMotion) return;
    const wallet = document.querySelector('.ng-brain-battery') || document.querySelector('.vf2-cam-pill');
    const wr = wallet ? wallet.getBoundingClientRect() : { left: window.innerWidth - 60, top: 20 };
    const fr = fromEl ? fromEl.getBoundingClientRect() : { left: window.innerWidth/2, top: window.innerHeight/2 };
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const coin = document.createElement('div');
        coin.className = 'nb-coin-fly';
        coin.textContent = '🪙';
        const cx = wr.left - fr.left + (Math.random()-0.5)*40;
        const cy = wr.top  - fr.top  - 20;
        coin.style.setProperty('--cx', cx + 'px');
        coin.style.setProperty('--cy', cy + 'px');
        coin.style.left = fr.left + 'px';
        coin.style.top  = fr.top  + 'px';
        document.body.appendChild(coin);
        setTimeout(() => coin.remove(), 1000);
        Sounds.coinCollect();
      }, i * 120);
    }
  }

  /* ── Achievement Toast ──────────────────────────────────── */
  let _achQueue = [], _achShowing = false;
  function showAchievement(icon, name, sub = '') {
    _achQueue.push({ icon, name, sub });
    if (!_achShowing) _nextAch();
    Sounds.achievement();
  }

  function _nextAch() {
    if (!_achQueue.length) { _achShowing = false; return; }
    _achShowing = true;
    const { icon, name, sub } = _achQueue.shift();
    const el = document.createElement('div');
    el.className = 'nb-achievement-toast';
    el.innerHTML = `<span class="nb-ach-icon">${icon}</span><div><div class="nb-ach-title">Achievement Unlocked</div><div class="nb-ach-name">${name}</div>${sub ? `<div class="nb-ach-sub">${sub}</div>` : ''}</div>`;
    document.body.appendChild(el);
    setTimeout(() => { el.classList.add('removing'); setTimeout(() => { el.remove(); _nextAch(); }, 400); }, 3500);
  }

  /* ── Level Up Sequence ──────────────────────────────────── */
  function showLevelUp(newLevel, rewards = []) {
    if (CFG.reducedMotion) { showAchievement('⭐', 'Level ' + newLevel); return; }
    Sounds.levelUp();
    confettiBurst(80);
    const ov = document.createElement('div');
    ov.className = 'nb-levelup-overlay';
    ov.innerHTML = `
      <div class="nb-levelup-card">
        <div class="nb-lu-label">✨ Level Up!</div>
        <div class="nb-lu-title">LEVEL</div>
        <div class="nb-lu-level">${newLevel}</div>
        <p style="color:var(--text-muted);font-size:0.9rem;">You've leveled up! New rewards unlocked.</p>
        ${rewards.length ? `<div class="nb-lu-rewards">${rewards.map(r=>`<span class="nb-lu-reward">${r}</span>`).join('')}</div>` : ''}
        <button class="btn btn-primary" style="margin-top:24px;width:100%;" onclick="this.closest('.nb-levelup-overlay').remove()">
          <i class="fas fa-star"></i> Awesome!
        </button>
      </div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  }

  /* ── Game Launch Countdown ──────────────────────────────── */
  function gameLaunchCountdown(cb, gameTitle = 'Game') {
    if (CFG.reducedMotion) { cb(); return; }
    const ov = document.createElement('div');
    ov.className = 'nb-game-launch-overlay';
    ov.innerHTML = `<div class="nb-launch-label">${gameTitle}</div><div class="nb-launch-countdown" id="nb-cd">3</div>`;
    document.body.appendChild(ov);
    let n = 3;
    Sounds.breakTimer();
    const tick = setInterval(() => {
      n--;
      if (n > 0) {
        const cd = document.getElementById('nb-cd');
        if (cd) { cd.style.animation = 'none'; cd.textContent = n; void cd.offsetWidth; cd.style.animation = ''; }
        Sounds.breakTimer();
      } else {
        clearInterval(tick);
        const cd = document.getElementById('nb-cd');
        if (cd) { cd.className = 'nb-launch-start'; cd.textContent = '🚀 START!'; }
        Sounds.success();
        setTimeout(() => { ov.remove(); cb(); }, 600);
      }
    }, 900);
  }

  /* ── Combo Display ──────────────────────────────────────── */
  function showCombo(multiplier) {
    if (CFG.reducedMotion) return;
    const old = document.querySelector('.nb-combo-display');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'nb-combo-display';
    const labels = { 2:'COMBO ×2!', 5:'COMBO ×5!', 10:'MEGA ×10!', 20:'GODLIKE ×20!' };
    const label  = labels[multiplier] || `COMBO ×${multiplier}!`;
    const colors = multiplier >= 10 ? 'linear-gradient(135deg,#F43F5E,#F59E0B)' : multiplier >= 5 ? 'linear-gradient(135deg,#8B5CF6,#F43F5E)' : 'linear-gradient(135deg,#F59E0B,#F43F5E)';
    el.innerHTML = `<div class="nb-combo-text" style="background:${colors};-webkit-background-clip:text;background-clip:text;">${label}</div>`;
    document.body.appendChild(el);
    Sounds.combo();
    if (multiplier >= 5) confettiBurst(multiplier >= 10 ? 60 : 30);
    setTimeout(() => el.remove(), 1900);
  }

  /* ── Confetti ────────────────────────────────────────────── */
  function confettiBurst(count = 50, cx = null, cy = null) {
    if (CFG.reducedMotion) return;
    const colors = ['#6366F1','#06B6D4','#10B981','#F59E0B','#F43F5E','#8B5CF6','#F472B6'];
    const ox = cx ?? window.innerWidth  * 0.5;
    const oy = cy ?? window.innerHeight * 0.3;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      const vx = (Math.random() - 0.5) * 300;
      const vy = -200 - Math.random() * 300;
      p.style.cssText = `
        position:fixed;left:${ox}px;top:${oy}px;
        width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        border-radius:${Math.random()>0.5?'50%':'3px'};
        pointer-events:none;z-index:99999;
        animation:nb-confettiFall ${1.5+Math.random()*2}s cubic-bezier(0.4,0,0.2,1) forwards;
        animation-delay:${Math.random()*0.4}s;
        --vx:${vx}px;--vy:${vy}px;
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4000);
    }
  }

  /* ── Streak Flame Badge ─────────────────────────────────── */
  function updateStreakBadge(streak) {
    document.querySelectorAll('.streak-num, #ng-streak, #streak-badge').forEach(el => {
      if (el.dataset.nbStreakDone) return;
      el.dataset.nbStreakDone = '1';
      const icon = streak >= 30 ? '🔥' : streak >= 7 ? '🔥' : '🔥';
      const spanClass = streak >= 30 ? 'nb-streak-flame gold' : 'nb-streak-flame';
      const existing = el.querySelector('.nb-streak-flame');
      if (!existing) {
        const flame = document.createElement('span');
        flame.className = spanClass;
        flame.textContent = icon;
        el.insertAdjacentElement('beforebegin', flame);
      }
    });
  }

  /* ── Animated number count-up ────────────────────────────── */
  function countUp(el, from, to, duration = 1200, suffix = '') {
    if (CFG.reducedMotion) { el.textContent = to + suffix; return; }
    const start = performance.now();
    function update(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
      el.textContent = Math.round(from + (to - from) * ease) + suffix;
      el.classList.add('nb-score-updated');
      if (t < 1) requestAnimationFrame(update);
      else setTimeout(() => el.classList.remove('nb-score-updated'), 300);
    }
    requestAnimationFrame(update);
  }

  /* ── Animate SVG progress ring ──────────────────────────── */
  function animateRing(circleEl, fromPct, toPct, totalDash = 314) {
    if (!circleEl || CFG.reducedMotion) return;
    const fromOffset = totalDash - (fromPct / 100) * totalDash;
    const toOffset   = totalDash - (toPct   / 100) * totalDash;
    circleEl.style.strokeDashoffset = fromOffset;
    circleEl.classList.add('nb-battery-fill');
    requestAnimationFrame(() => {
      circleEl.style.strokeDashoffset = toOffset;
    });
  }

  /* ── Memory card enhancements ────────────────────────────── */
  function enhanceMemoryCards() {
    const orig_flip = window.memFlip;
    if (!orig_flip || window._nb_mem_patched) return;
    window._nb_mem_patched = true;
    window.memFlip = (i) => {
      Sounds.cardFlip();
      orig_flip(i);
    };
    // Watch for matches via MutationObserver
    const grid = document.getElementById('mem-grid');
    if (!grid) return;
    const obs = new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(n => {
          if (n.nodeType !== 1) return;
          if (n.classList?.contains('matched') || n.querySelector?.('.matched')) {
            Sounds.cardMatch();
            confettiBurst(20, n.getBoundingClientRect().left + 30, n.getBoundingClientRect().top + 30);
            const xpEl = n.getBoundingClientRect();
            showXPFly(15, xpEl.left + 30, xpEl.top + 30);
          }
        });
        m.target.classList?.contains?.('matched') && (() => {
          Sounds.cardMatch();
        })();
      });
    });
    obs.observe(grid, { attributes: true, subtree: true, attributeFilter: ['class'] });
  }

  /* ── Watch for XP awards (Gamification.addXP hook) ──────── */
  function hookGamification() {
    if (!window.Gamification || window._nb_gam_patched) return;
    window._nb_gam_patched = true;
    const origAddXP = Gamification.addXP.bind(Gamification);
    Gamification.addXP = (amount) => {
      origAddXP(amount);
      showXPFly(amount, window.innerWidth * 0.5, window.innerHeight * 0.4);
      // Check for level up
      const g = Gamification.getProfile();
      const oldLevel = Math.floor((g.xp - amount) / 500) + 1;
      const newLevel = g.level;
      if (newLevel > oldLevel) {
        setTimeout(() => showLevelUp(newLevel, [`+${amount} XP Bonus`, 'New Badge Available', 'Brain Battery +5%']), 600);
      }
    };
  }

  /* ── Hook Toast for sounds ──────────────────────────────── */
  function hookToast() {
    if (!window.Toast || window._nb_toast_patched) return;
    window._nb_toast_patched = true;
    const origSuccess = Toast.success.bind(Toast);
    const origError   = Toast.error.bind(Toast);
    Toast.success = (msg) => { origSuccess(msg); Sounds.success(); };
    Toast.error   = (msg) => { origError(msg);   Sounds.error(); };
  }

  /* ── Page entrance animation ─────────────────────────────── */
  function pageEntrance() {
    if (CFG.reducedMotion) return;
    const content = document.querySelector('.page-content') || document.querySelector('.main-content');
    if (content && !content.dataset.nbAnimated) {
      content.dataset.nbAnimated = '1';
      content.classList.add('nb-page-enter');
    }
  }

  /* ── NeuroPet watcher ───────────────────────────────────── */
  function watchNeuroPet() {
    const petEl = document.getElementById('pet-display');
    if (!petEl || petEl._nb_watched) return;
    petEl._nb_watched = true;
    const observer = new MutationObserver(() => {
      petEl.classList.add('nb-pet-jump');
      setTimeout(() => petEl.classList.remove('nb-pet-jump'), 700);
    });
    observer.observe(petEl, { characterData: true, childList: true, subtree: true });
  }

  /* ── MindGarden plant watcher ────────────────────────────── */
  function watchMindGarden() {
    const grid = document.getElementById('garden-grid');
    if (!grid || grid._nb_watched) return;
    grid._nb_watched = true;
    const observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(n => {
          if (n.nodeType !== 1) return;
          const plants = n.querySelectorAll?.('.plant-display');
          plants?.forEach(p => {
            p.classList.add('grow-anim');
            setTimeout(() => p.classList.remove('grow-anim'), 700);
          });
        });
      });
    });
    observer.observe(grid, { childList: true, subtree: true });
  }

  /* ── Dashboard chart entrance ─────────────────────────────── */
  function animateCharts() {
    document.querySelectorAll('canvas').forEach(c => {
      if (c._nb_animated) return;
      c._nb_animated = true;
      c.style.opacity = '0';
      c.style.transform = 'translateY(16px)';
      c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          requestAnimationFrame(() => { c.style.opacity = '1'; c.style.transform = 'translateY(0)'; });
          obs.disconnect();
        }
      }, { threshold: 0.1 });
      obs.observe(c);
    });
  }

  /* ── Sound settings toggle ──────────────────────────────── */
  function toggleSound() {
    CFG.soundEnabled = !CFG.soundEnabled;
    localStorage.setItem('nb_sound', CFG.soundEnabled);
    if (CFG.soundEnabled) Sounds.success();
    return CFG.soundEnabled;
  }

  /* ── Auto-run all enhancements ──────────────────────────── */
  function run() {
    pageEntrance();
    if (!CFG.reducedMotion) initParticles();
    initStagger();
    setTimeout(() => {
      addRipples('.btn');
      addRipples('.ng-play-btn');
      addRipples('.wc-card-start-btn');
      addRipples('.feat-tab');
      addTiltEffect('.ng-game-card');
      addTiltEffect('.ng-game-card.compact');
      addHoverParticles('.ng-game-card');
      addHoverParticles('.feat-card');
      hookGamification();
      hookToast();
      enhanceMemoryCards();
      watchNeuroPet();
      watchMindGarden();
      animateCharts();
      updateStreakBadge(parseInt(Store?.get?.('gamification',{}).streak || 0));
    }, 600);

    // Re-run on DOM changes (for dynamically added elements)
    const rerunObs = new MutationObserver(() => {
      clearTimeout(rerunObs._t);
      rerunObs._t = setTimeout(() => {
        addRipples('.btn:not([data-nb-ripple])');
        addTiltEffect('.ng-game-card:not([data-nb-tilt])');
        addHoverParticles('.ng-game-card:not([data-nb-hover-part])');
        initStagger();
        animateCharts();
      }, 400);
    });
    rerunObs.observe(document.body, { childList: true, subtree: true });
  }

  /* ── Public API ──────────────────────────────────────────── */
  return {
    run,
    showXPFly, showCoinFly, showAchievement, showLevelUp,
    gameLaunchCountdown, showCombo, confettiBurst, countUp,
    animateRing, updateStreakBadge, toggleSound,
    Sounds,
    get soundEnabled() { return CFG.soundEnabled; }
  };

})();

/* ── Boot ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => NB_Anim.run());
window.NB_Anim = NB_Anim;
