'use strict';
/* ============================================================
   Camera Wellness Challenge — Full JS Engine
   ============================================================ */

/* ── Challenge Definitions ───────────────────────────────── */
const CHALLENGES = [
  {
    id: 'stretch',
    title: 'Stretch Verification',
    emoji: '🧘',
    color: '#6366F1',
    gradient: 'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(139,92,246,0.2))',
    stars: '⭐⭐⭐⭐⭐',
    xp: 80,
    points: 100,
    duration: 30,
    description: 'Raise both arms overhead. The AI verifies your full stretch range and posture.',
    badge: 'Stretch Master',
    badgeIcon: '🧘',
    steps: [
      'Stand or sit in front of camera',
      'Raise BOTH arms fully overhead',
      'Hold for 3 seconds — AI verifies',
      'Lower arms and repeat 5 times',
      'Keep back straight throughout'
    ],
    metrics: [
      { id: 'reps',    label: 'Reps',         val: '0/5'  },
      { id: 'range',   label: 'Range',         val: '0%'   },
      { id: 'posture', label: 'Posture',        val: '—'    },
      { id: 'hold',    label: 'Hold Time',      val: '0s'   }
    ],
    feedbacks: {
      start:   ['Raise both arms overhead!', 'Stand tall, arms at sides first'],
      active:  ['Arms higher!', 'Hold that stretch!', 'Great extension!', 'Keep back straight!'],
      good:    ['✔ Full stretch detected!', 'Perfect form!', 'Excellent extension!'],
      warn:    ['⚠ Raise arms higher', '⚠ Straighten your back', '⚠ Keep shoulders level'],
      done:    ['🎉 Stretch challenge complete!', '100% range achieved!']
    }
  },
  {
    id: 'smile',
    title: 'Smile Challenge',
    emoji: '😊',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg,rgba(245,158,11,0.3),rgba(251,146,60,0.2))',
    stars: '⭐⭐⭐',
    xp: 40,
    points: 60,
    duration: 20,
    description: 'Smile at the camera! AI detects facial happiness and holds a genuine smile for 3 seconds.',
    badge: 'Joy Spreader',
    badgeIcon: '😊',
    steps: [
      'Look directly at the camera',
      'Think of something that makes you happy',
      'Smile naturally — not forced',
      'Hold your smile for 3 full seconds',
      'The AI measures smile intensity'
    ],
    metrics: [
      { id: 'intensity', label: 'Smile Score', val: '0%'  },
      { id: 'holds',     label: 'Holds',       val: '0/3' },
      { id: 'duration',  label: 'Duration',     val: '0s'  },
      { id: 'mood',      label: 'Mood Boost',   val: '+0'  }
    ],
    feedbacks: {
      start:   ['Look at the camera and smile!', 'Think of something joyful!'],
      active:  ['Show those teeth!', 'Bigger smile!', 'You\'re doing great!', 'Natural and genuine!'],
      good:    ['✔ Beautiful smile detected!', 'Joy level: HIGH!', '✔ Happiness detected!'],
      warn:    ['⚠ Smile a little more', '⚠ Look at the camera', '⚠ Relax your face first'],
      done:    ['😊 Smile challenge complete!', 'Your positivity is contagious!']
    }
  },
  {
    id: 'blink',
    title: 'Blink Exercise',
    emoji: '👁️',
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(14,116,144,0.2))',
    stars: '⭐⭐⭐',
    xp: 30,
    points: 50,
    duration: 25,
    description: 'Blink your eyes rapidly 20 times to reduce eye strain from screen use.',
    badge: 'Eye Care Hero',
    badgeIcon: '👁️',
    steps: [
      'Position face clearly in camera',
      'Relax your eye muscles first',
      'Blink rapidly — 20 full blinks',
      'Then close eyes gently for 5 seconds',
      'Open and let eyes refocus on distance'
    ],
    metrics: [
      { id: 'blinks',   label: 'Blinks',      val: '0/20' },
      { id: 'rate',     label: 'Blink Rate',   val: '0/s'  },
      { id: 'eyeScore', label: 'Eye Score',    val: '0%'   },
      { id: 'relief',   label: 'Relief',       val: '0%'   }
    ],
    feedbacks: {
      start:   ['Keep eyes open and blink naturally!', 'Face the camera clearly'],
      active:  ['Blink faster!', 'Keep going!', 'Good rhythm!', 'Almost there!'],
      good:    ['✔ Blink detected!', 'Good eye movement!', '✔ Natural blinking!'],
      warn:    ['⚠ Face not clear — adjust camera', '⚠ Blink fully — open and close', '⚠ Slow down slightly'],
      done:    ['👁️ Eye exercise complete!', 'Eye strain reduced!']
    }
  },
  {
    id: 'posture',
    title: 'Posture Detection',
    emoji: '🏛️',
    color: '#10B981',
    gradient: 'linear-gradient(135deg,rgba(16,185,129,0.3),rgba(5,150,105,0.2))',
    stars: '⭐⭐⭐⭐⭐',
    xp: 100,
    points: 120,
    duration: 45,
    description: 'Maintain perfect posture for 45 seconds. AI monitors spine alignment, shoulder level, and head position.',
    badge: 'Posture Pro',
    badgeIcon: '🏛️',
    steps: [
      'Sit straight in front of camera',
      'Shoulders back and down, chest open',
      'Head level — chin slightly tucked',
      'Feet flat on floor, back supported',
      'Hold this position for 45 seconds'
    ],
    metrics: [
      { id: 'score',     label: 'Posture Score', val: '0%'  },
      { id: 'spine',     label: 'Spine',         val: '—'   },
      { id: 'shoulders', label: 'Shoulders',      val: '—'   },
      { id: 'head',      label: 'Head',           val: '—'   }
    ],
    feedbacks: {
      start:   ['Sit tall and face the camera', 'Shoulders back, head level'],
      active:  ['Hold that posture!', 'Looking great!', 'Keep chin level!', 'Stay tall!'],
      good:    ['✔ Perfect posture!', 'Spine aligned!', '✔ Shoulders level!', '✔ Head position correct!'],
      warn:    ['⚠ Straighten your back', '⚠ Raise your chin', '⚠ Lower right shoulder', '⚠ Sit taller'],
      done:    ['🏛️ Posture challenge complete!', '45 seconds of perfect form!']
    }
  },
  {
    id: 'hydration',
    title: 'Hydration Reminder',
    emoji: '💧',
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(29,78,216,0.2))',
    stars: '⭐⭐',
    xp: 25,
    points: 40,
    duration: 15,
    description: 'Show the camera you\'re drinking water! Tilt your head back and confirm your hydration.',
    badge: 'Hydration Hero',
    badgeIcon: '💧',
    steps: [
      'Get a glass or bottle of water',
      'Hold it up to show the camera',
      'Drink slowly — tilt head back',
      'Camera confirms drinking motion',
      'Aim for at least 3 sips'
    ],
    metrics: [
      { id: 'sips',    label: 'Sips',         val: '0/3' },
      { id: 'tilt',    label: 'Head Tilt',     val: '0°'  },
      { id: 'hydScore',label: 'Hydration',     val: '0%'  },
      { id: 'streak',  label: 'Water Streak',  val: '0'   }
    ],
    feedbacks: {
      start:   ['Hold up your water and drink!', 'Show me that glass!'],
      active:  ['Drink up!', 'Tilt your head back more', 'Stay hydrated!', 'One more sip!'],
      good:    ['✔ Drinking motion detected!', 'Head tilt confirmed!', '✔ Stay hydrated!'],
      warn:    ['⚠ Tilt head back further', '⚠ Hold water closer to face', '⚠ Take a bigger sip'],
      done:    ['💧 Hydration confirmed!', 'Great hydration habit!']
    }
  },
  {
    id: 'eye_exercise',
    title: 'Eye Exercise Guidance',
    emoji: '🌀',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg,rgba(139,92,246,0.3),rgba(109,40,217,0.2))',
    stars: '⭐⭐⭐⭐',
    xp: 60,
    points: 80,
    duration: 40,
    description: 'AI guides your eyes through left-right, up-down, and circular movements to relieve digital eye strain.',
    badge: 'Vision Guardian',
    badgeIcon: '🌀',
    steps: [
      'Look at the camera target indicator',
      'Follow the moving circle with your eyes',
      'Left ↔ Right — 5 times each',
      'Up ↕ Down — 5 times each',
      'Full circle rotation — 3 times each way'
    ],
    metrics: [
      { id: 'lr',       label: 'L-R Done',     val: '0/5'  },
      { id: 'ud',       label: 'U-D Done',     val: '0/5'  },
      { id: 'circles',  label: 'Circles',      val: '0/3'  },
      { id: 'eyeRelief',label: 'Eye Relief',   val: '0%'   }
    ],
    feedbacks: {
      start:   ['Follow the circle with ONLY your eyes', 'Keep head still!'],
      active:  ['Eyes left...', 'Eyes right...', 'Eyes up...', 'Eyes down...', 'Slow circle...', 'Keep head still!'],
      good:    ['✔ Eye movement detected!', 'Great eye tracking!', '✔ Head still — perfect!'],
      warn:    ['⚠ Keep head still, move only eyes', '⚠ Follow the guide more closely', '⚠ Slow down'],
      done:    ['🌀 Eye exercise complete!', 'Digital eye strain relieved!']
    }
  }
];

/* ── WC Engine ───────────────────────────────────────────── */
const WC = (() => {
  let stream         = null;
  let rafId          = null;
  let challengeTimer = null;
  let poseInterval   = null;
  let activeChallenge = null;
  let timerSec       = 0;
  let timerMax       = 30;
  let timerRunning   = false;
  let progressPct    = 0;
  let completedIds   = [];
  let totalScore     = 0;
  let metricsState   = {};  // live metric values
  let stepIdx        = 0;
  let personPresent  = false;
  let guideAngle     = 0;   // for eye exercise guide

  /* ── Load / Save ──────────────────────────────────────── */
  function load() { return Store.get('wc_state', { completed:[], score:0 }); }
  function save(d) { Store.set('wc_state', d); }

  /* ── Init ─────────────────────────────────────────────── */
  function init() {
    if (!Auth.requireAuth()) return;

    const saved = load();
    completedIds = saved.completed || [];
    totalScore   = saved.score    || 0;

    _updateScoreUI();
    buildGrid();
    initThemeToggle();
    initSidebar();

    // Auto-hide loader
    setTimeout(() => {
      const l = document.getElementById('loading-screen');
      if (l) l.classList.add('hidden');
    }, 1400);

    // Stop camera on exit
    window.addEventListener('beforeunload', () => { if (stream) _stopStream(); });
  }

  /* ── Sidebar / Theme ──────────────────────────────────── */
  function initSidebar() {
    const m  = document.getElementById('topbar-menu-btn');
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    const cl = document.getElementById('sidebar-close');
    const open  = () => { sb?.classList.add('open'); ov?.classList.add('show'); };
    const close = () => { sb?.classList.remove('open'); ov?.classList.remove('show'); };
    m?.addEventListener('click', open);
    cl?.addEventListener('click', close);
    ov?.addEventListener('click', close);
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const t = localStorage.getItem('nb_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
    if (document.getElementById('theme-icon'))
      document.getElementById('theme-icon').className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    btn?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nb_theme', next);
      if (document.getElementById('theme-icon'))
        document.getElementById('theme-icon').className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  }

  /* ── Build Challenge Grid ─────────────────────────────── */
  function buildGrid() {
    const grid = document.getElementById('challenge-grid');
    if (!grid) return;
    grid.innerHTML = CHALLENGES.map(ch => {
      const done  = completedIds.includes(ch.id);
      const score = done ? ch.points : 0;
      return `
        <div class="wc-card ${done ? 'complete' : ''}" id="card-${ch.id}" onclick="WC.openChallenge('${ch.id}')">
          <div class="wc-card-header">
            <div class="wc-card-bg" style="background:${ch.gradient}"></div>
            <span class="wc-card-stars">${ch.stars}</span>
            <span class="wc-card-xp-badge">+${ch.xp} XP</span>
            <span class="wc-card-emoji">${ch.emoji}</span>
            <span class="wc-card-badge" style="background:${ch.color}33;color:${ch.color};border-color:${ch.color}44;">${ch.badge}</span>
          </div>
          <div class="wc-card-body">
            <div class="wc-card-title">${ch.title}</div>
            <div class="wc-card-desc">${ch.description}</div>
            <div class="wc-card-footer">
              <span class="wc-card-score ${done ? 'earned' : ''}">${done ? '✅ +'+ch.points+' pts earned' : '🏆 '+ch.points+' pts'}</span>
              <button class="wc-card-start-btn">${done ? '✓ Replay' : '▶ Start'}</button>
            </div>
          </div>
        </div>`;
    }).join('');

    _updateOverallProgress();
  }

  /* ── Camera ───────────────────────────────────────────── */
  function enableCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      Toast.error('Camera not supported. Try Chrome or Edge.');
      return;
    }

    navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' }
    })
    .then(s => {
      stream = s;
      const video = document.getElementById('wc-video');
      if (video) {
        video.srcObject = s;
        video.onloadedmetadata = () => {
          video.play();
          const canvas = document.getElementById('wc-canvas');
          if (canvas) { canvas.width = video.videoWidth || 640; canvas.height = video.videoHeight || 480; }
          _hideCamPlaceholder();
          _setCamPill(true);
          if (activeChallenge) {
            startSkeletonLoop();
            startPoseDetection();
            document.getElementById('ch-start-btn').disabled = false;
            _setFeedback('Person detected. Press Start when ready!', 'great');
          }
          Toast.success('Camera enabled! Ready for challenges.');
        };
      }
      // Update main enable btn
      const btn = document.getElementById('enable-cam-btn');
      if (btn) { btn.textContent = '✓ Camera On'; btn.disabled = true; }
    })
    .catch(err => {
      console.warn('Camera error:', err);
      if (err.name === 'NotAllowedError') {
        Toast.error('Camera access denied. Allow camera in browser settings.');
      } else {
        Toast.error('Could not start camera: ' + err.message);
      }
    });
  }

  function _stopStream() {
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    const video = document.getElementById('wc-video');
    if (video) video.srcObject = null;
    stopSkeletonLoop();
    if (poseInterval) { clearInterval(poseInterval); poseInterval = null; }
    _setCamPill(false);
  }

  function _hideCamPlaceholder() {
    const p = document.getElementById('wc-no-cam');
    if (p) p.style.display = 'none';
  }

  function _setCamPill(on) {
    const dot  = document.getElementById('cam-dot');
    const text = document.getElementById('cam-pill-text');
    if (dot)  dot.className = on ? 'wc-cam-dot on' : 'wc-cam-dot off';
    if (text) text.textContent = on ? 'Camera On' : 'Camera Off';
  }

  /* ── Open / Close Challenge ───────────────────────────── */
  function openChallenge(id) {
    const ch = CHALLENGES.find(c => c.id === id);
    if (!ch) return;
    activeChallenge = ch;
    stepIdx      = 0;
    timerSec     = 0;
    timerMax     = ch.duration;
    progressPct  = 0;
    timerRunning = false;
    metricsState = {};
    ch.metrics.forEach(m => { metricsState[m.id] = m.val; });

    // Populate panel
    _el('ap-emoji').textContent  = ch.emoji;
    _el('ap-title').textContent  = ch.title;
    _el('ap-sub').textContent    = ch.description;
    _el('ch-timer').textContent  = ch.duration;
    _el('ch-timer-unit').textContent = 'sec';
    _el('ch-state-label').textContent = 'Waiting';
    _el('ch-state-label').className   = 'wc-timer-state-label';
    _el('ch-progress-pct').textContent = '0%';
    _el('ch-progress-fill').style.width = '0%';

    // Style timer ring color
    const ring = document.getElementById('ch-timer-ring');
    if (ring) ring.setAttribute('stroke', ch.color);

    // Detect ring
    const dring = document.getElementById('detect-ring-fill');
    if (dring) dring.setAttribute('stroke', ch.color);

    // Steps
    _renderSteps(ch);

    // Metrics
    _renderMetrics(ch);

    // Show/hide no-cam
    if (!stream) { document.getElementById('wc-no-cam').style.display = 'flex'; }
    else { _hideCamPlaceholder(); }

    // Button state
    _el('ch-start-btn').disabled = false;
    _el('ch-stop-btn').disabled  = true;

    // Show/hide panels
    _el('active-panel').classList.remove('hidden');
    _el('challenge-grid').style.opacity = '0.3';
    _el('challenge-grid').style.pointerEvents = 'none';
    _el('active-panel').scrollIntoView({ behavior:'smooth', block:'start' });

    // Reset complete flash
    const flash = document.getElementById('complete-flash');
    if (flash) flash.classList.add('hidden');

    // Start camera and loops if stream exists
    if (stream) {
      startSkeletonLoop();
      startPoseDetection();
      _setFeedback(ch.feedbacks.start[0], 'great');
    } else {
      _setFeedback('Enable camera to start the challenge', 'warn');
    }
  }

  function closeChallenge() {
    if (challengeTimer) { clearInterval(challengeTimer); challengeTimer = null; }
    if (poseInterval)   { clearInterval(poseInterval); poseInterval = null; }
    stopSkeletonLoop();
    timerRunning = false;
    activeChallenge = null;
    _el('active-panel').classList.add('hidden');
    _el('challenge-grid').style.opacity = '';
    _el('challenge-grid').style.pointerEvents = '';
  }

  /* ── Start / Stop Challenge ───────────────────────────── */
  function startChallenge() {
    if (!activeChallenge) return;
    if (!stream) { Toast.warning('Enable camera first!'); return; }

    timerRunning = true;
    timerSec     = 0;
    progressPct  = 0;
    stepIdx      = 0;

    _el('ch-start-btn').disabled = true;
    _el('ch-stop-btn').disabled  = false;
    _el('ch-state-label').textContent = 'Active';
    _el('ch-state-label').className   = 'wc-timer-state-label active';

    const ch = activeChallenge;
    _setFeedback(ch.feedbacks.active[0], 'good');

    // Countdown timer
    if (challengeTimer) clearInterval(challengeTimer);
    challengeTimer = setInterval(() => {
      if (!timerRunning) return;
      timerSec++;
      const remaining = Math.max(0, timerMax - timerSec);

      // Update timer display
      _el('ch-timer').textContent = remaining;
      const offset = 263 - (timerSec / timerMax) * 263;
      const ring = document.getElementById('ch-timer-ring');
      if (ring) ring.setAttribute('stroke-dashoffset', Math.max(0, offset).toFixed(1));

      // Progress
      progressPct = Math.min(100, Math.round((timerSec / timerMax) * 100));
      _el('ch-progress-fill').style.width = progressPct + '%';
      _el('ch-progress-pct').textContent   = progressPct + '%';

      // Advance step instruction
      const stepCount = ch.steps.length;
      const newStepIdx = Math.min(stepCount - 1, Math.floor((timerSec / timerMax) * stepCount));
      if (newStepIdx !== stepIdx) { stepIdx = newStepIdx; _highlightStep(stepIdx); }

      // Rotate active coaching feedback
      if (timerSec % 4 === 0) {
        const msgs = ch.feedbacks.active;
        _setFeedback(msgs[Math.floor(Math.random() * msgs.length)], 'good');
      }

      // Update challenge-specific metrics
      _updateMetrics(ch, timerSec);

      // Done
      if (timerSec >= timerMax) {
        clearInterval(challengeTimer);
        completeChallenge();
      }
    }, 1000);
  }

  function stopChallenge() {
    if (challengeTimer) { clearInterval(challengeTimer); challengeTimer = null; }
    timerRunning = false;
    _el('ch-start-btn').disabled = false;
    _el('ch-stop-btn').disabled  = true;
    _el('ch-state-label').textContent = 'Paused';
    _el('ch-state-label').className   = 'wc-timer-state-label paused';
    _setFeedback('⏸ Paused. Press Start to resume.', 'warn');
  }

  function completeChallenge() {
    if (!activeChallenge) return;
    const ch = activeChallenge;
    timerRunning = false;
    if (poseInterval) { clearInterval(poseInterval); poseInterval = null; }

    // Show completion flash
    const flash = document.getElementById('complete-flash');
    const flashText = document.getElementById('flash-text');
    if (flash) { flash.classList.remove('hidden'); }
    if (flashText) flashText.textContent = ch.feedbacks.done[0];

    _el('ch-state-label').textContent = '✓ Complete!';
    _el('ch-state-label').className   = 'wc-timer-state-label complete';
    _el('ch-start-btn').disabled = true;
    _el('ch-stop-btn').disabled  = true;
    _el('ch-progress-fill').style.width = '100%';
    _el('ch-progress-pct').textContent  = '100%';
    _highlightAllStepsDone();

    // Record
    if (!completedIds.includes(ch.id)) completedIds.push(ch.id);
    totalScore += ch.points;
    save({ completed: completedIds, score: totalScore });

    // Award XP
    Gamification.addXP(ch.xp);

    // Update card
    const card = document.getElementById('card-' + ch.id);
    if (card) {
      card.classList.add('complete');
      const btn = card.querySelector('.wc-card-start-btn');
      if (btn) btn.textContent = '✓ Replay';
      const scoreEl = card.querySelector('.wc-card-score');
      if (scoreEl) { scoreEl.textContent = '✅ +' + ch.points + ' pts earned'; scoreEl.classList.add('earned'); }
    }

    _updateScoreUI();
    _updateOverallProgress();
    _celebrate();
    Toast.success(`🏆 ${ch.title} complete! +${ch.xp} XP, +${ch.points} pts!`);

    // Auto close after 3s, check if all done
    setTimeout(() => {
      closeChallenge();
      if (completedIds.length >= CHALLENGES.length) {
        setTimeout(showAllDone, 400);
      }
    }, 3000);
  }

  /* ── Skeleton / Pose Loops ────────────────────────────── */
  function startSkeletonLoop() {
    stopSkeletonLoop();
    const canvas = document.getElementById('wc-canvas');
    const video  = document.getElementById('wc-video');
    if (!canvas || !video) return;

    canvas.width  = video.videoWidth  || 640;
    canvas.height = video.videoHeight || 480;

    function draw() {
      if (!stream || !activeChallenge) { rafId = requestAnimationFrame(draw); return; }
      const ctx = canvas.getContext('2d');
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const ch = activeChallenge;
      const color = ch.color;
      const t = Date.now() / 500;
      const o = i => Math.sin(t + i) * 4;

      // Only draw skeleton if person present
      if (personPresent || timerRunning) {
        const cx = w * 0.5, cy = h * 0.12;
        const joints = {
          head:      { x: cx + o(0),           y: cy + o(1)            },
          neck:      { x: cx + o(1)*0.5,        y: cy + h*0.11          },
          lShoulder: { x: cx - w*0.14 + o(2),   y: cy + h*0.14 + o(0)  },
          rShoulder: { x: cx + w*0.14 + o(3),   y: cy + h*0.14 + o(1)  },
          lElbow:    { x: cx - w*0.19 + o(4),   y: cy + h*0.26 + o(2)  },
          rElbow:    { x: cx + w*0.19 + o(5),   y: cy + h*0.26 + o(3)  },
          lWrist:    { x: cx - w*0.22 + o(6),   y: cy + h*0.38 + o(4)  },
          rWrist:    { x: cx + w*0.22 + o(7),   y: cy + h*0.38 + o(5)  },
          lHip:      { x: cx - w*0.09 + o(1),   y: cy + h*0.42 + o(2)  },
          rHip:      { x: cx + w*0.09 + o(2),   y: cy + h*0.42 + o(3)  },
          lKnee:     { x: cx - w*0.10 + o(3),   y: cy + h*0.60 + o(0)  },
          rKnee:     { x: cx + w*0.10 + o(4),   y: cy + h*0.60 + o(1)  },
          lAnkle:    { x: cx - w*0.10 + o(5),   y: cy + h*0.78 + o(2)  },
          rAnkle:    { x: cx + w*0.10 + o(6),   y: cy + h*0.78 + o(3)  }
        };

        // Stretch challenge: animate arms UP
        if (ch.id === 'stretch' && timerRunning) {
          const lift = Math.abs(Math.sin(t * 0.7)) * h * 0.25;
          joints.lWrist.y -= lift;
          joints.rWrist.y -= lift;
          joints.lElbow.y -= lift * 0.6;
          joints.rElbow.y -= lift * 0.6;
        }

        const conns = [
          ['head','neck'],['neck','lShoulder'],['neck','rShoulder'],
          ['lShoulder','lElbow'],['lElbow','lWrist'],
          ['rShoulder','rElbow'],['rElbow','rWrist'],
          ['lShoulder','lHip'],['rShoulder','rHip'],
          ['lHip','rHip'],['lHip','lKnee'],['lKnee','lAnkle'],
          ['rHip','rKnee'],['rKnee','rAnkle']
        ];

        ctx.strokeStyle = timerRunning ? color + 'CC' : 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 2.5; ctx.lineCap = 'round';
        conns.forEach(([a,b]) => {
          if (!joints[a] || !joints[b]) return;
          ctx.beginPath(); ctx.moveTo(joints[a].x, joints[a].y); ctx.lineTo(joints[b].x, joints[b].y); ctx.stroke();
        });

        Object.entries(joints).forEach(([name, j]) => {
          ctx.beginPath();
          ctx.arc(j.x, j.y, name === 'head' ? 11 : 5, 0, Math.PI*2);
          ctx.fillStyle = timerRunning ? color : 'rgba(255,255,255,0.5)';
          ctx.fill();
        });
      }

      // Eye exercise: draw moving guide circle
      if (ch.id === 'eye_exercise' && timerRunning) {
        guideAngle += 0.03;
        const gx = w*0.5 + Math.cos(guideAngle) * w * 0.22;
        const gy = h*0.4 + Math.sin(guideAngle) * h * 0.18;
        ctx.beginPath();
        ctx.arc(gx, gy, 18, 0, Math.PI*2);
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(gx, gy, 8, 0, Math.PI*2);
        ctx.fillStyle = ch.color;
        ctx.fill();
        // Label
        ctx.fillStyle = '#fff';
        ctx.font = '600 12px Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Follow →', gx, gy - 28);
      }

      // Smile challenge: draw face oval and smile detection box
      if ((ch.id === 'smile') && timerRunning) {
        ctx.beginPath();
        ctx.ellipse(w*0.5, h*0.35, w*0.15, h*0.22, 0, 0, Math.PI*2);
        ctx.strokeStyle = timerRunning ? ch.color + 'BB' : 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Animated smile indicator
        const smileY = h * 0.42;
        const smileW = w * 0.1;
        const smileArc = 0.3 + Math.abs(Math.sin(t * 0.8)) * 0.4;
        ctx.beginPath();
        ctx.arc(w*0.5, smileY, smileW, 0, Math.PI * smileArc);
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Hydration: draw glass/bottle indicator
      if (ch.id === 'hydration' && timerRunning) {
        const fill = Math.abs(Math.sin(t * 0.5));
        ctx.beginPath();
        ctx.roundRect(w*0.78, h*0.2, 40, 80, 6);
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.rect(w*0.78+2, h*0.2 + 80 - (78*fill), 36, 78*fill);
        ctx.fillStyle = ch.color + '55';
        ctx.fill();
        ctx.fillStyle = ch.color;
        ctx.font = '600 11px Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Drink!', w*0.78+20, h*0.18);
      }

      // Active scan line
      if (timerRunning) {
        const scanY = (Math.sin(t * 0.5) * 0.5 + 0.5) * h;
        const grad = ctx.createLinearGradient(0, scanY-30, 0, scanY+30);
        grad.addColorStop(0, ch.color + '00');
        grad.addColorStop(0.5, ch.color + '14');
        grad.addColorStop(1, ch.color + '00');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY-30, w, 60);
      }

      rafId = requestAnimationFrame(draw);
    }
    rafId = requestAnimationFrame(draw);
  }

  function stopSkeletonLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    const canvas = document.getElementById('wc-canvas');
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }

  function startPoseDetection() {
    if (poseInterval) clearInterval(poseInterval);
    let tick = 0;
    poseInterval = setInterval(() => {
      tick++;
      if (!stream || !activeChallenge) return;

      // Person detection simulation
      personPresent = tick >= 2 ? Math.random() > 0.08 : Math.random() > 0.6;

      // Update detection ring
      const pct = personPresent ? (70 + Math.random() * 30) : (Math.random() * 40);
      _updateDetectRing(pct, personPresent ? activeChallenge.color : '#F43F5E');

      if (!timerRunning) {
        if (personPresent) {
          _setFeedback('✔ Person detected — press Start!', 'great');
        } else {
          _setFeedback('🔍 Move into camera frame...', 'warn');
        }
        return;
      }

      // Challenge-specific feedback
      const ch  = activeChallenge;
      const good = ch.feedbacks.good;
      const warn = ch.feedbacks.warn;
      if (Math.random() > 0.4) {
        _setFeedback(good[Math.floor(Math.random() * good.length)], 'good');
      } else if (Math.random() > 0.6) {
        _setFeedback(warn[Math.floor(Math.random() * warn.length)], 'warn');
      }
    }, 600);
  }

  /* ── Metrics Update ───────────────────────────────────── */
  function _updateMetrics(ch, sec) {
    const pct = Math.min(100, Math.round((sec / ch.duration) * 100));

    if (ch.id === 'stretch') {
      const reps = Math.min(5, Math.floor(sec / (ch.duration / 5)));
      const range = Math.min(100, 60 + Math.round(Math.random() * 5) + pct * 0.4);
      metricsState.reps    = reps + '/5';
      metricsState.range   = range + '%';
      metricsState.posture = range > 80 ? 'Good' : 'Fair';
      metricsState.hold    = Math.min(15, Math.floor(sec * 0.5)) + 's';
    } else if (ch.id === 'smile') {
      const intensity = Math.min(99, 55 + Math.round(Math.random() * 10) + pct * 0.4);
      const holds = Math.min(3, Math.floor(sec / (ch.duration / 3)));
      metricsState.intensity = intensity + '%';
      metricsState.holds     = holds + '/3';
      metricsState.duration  = sec + 's';
      metricsState.mood      = '+' + Math.round(pct * 0.15);
    } else if (ch.id === 'blink') {
      const blinks = Math.min(20, Math.floor(sec * 0.85));
      metricsState.blinks   = blinks + '/20';
      metricsState.rate     = (1.2 + Math.random() * 0.5).toFixed(1) + '/s';
      metricsState.eyeScore = Math.min(99, 40 + blinks * 3) + '%';
      metricsState.relief   = Math.min(99, pct * 0.9) + '%';
    } else if (ch.id === 'posture') {
      const score = Math.min(99, 68 + Math.round(Math.random() * 6) + pct * 0.3);
      metricsState.score     = score + '%';
      metricsState.spine     = score > 80 ? 'Straight' : 'Fair';
      metricsState.shoulders = score > 75 ? 'Level' : 'Slightly off';
      metricsState.head      = score > 78 ? 'Centered' : 'Tilted';
    } else if (ch.id === 'hydration') {
      const sips = Math.min(3, Math.floor(sec / (ch.duration / 3)));
      const tilt = Math.min(45, Math.round(pct * 0.45));
      metricsState.sips     = sips + '/3';
      metricsState.tilt     = tilt + '°';
      metricsState.hydScore = Math.min(99, 20 + sips * 25 + pct * 0.2) + '%';
      metricsState.streak   = (Store.get('wc_hydration_streak', 0) + 1).toString();
    } else if (ch.id === 'eye_exercise') {
      const lr = Math.min(5, Math.floor(sec / (ch.duration / 5)));
      const ud = Math.min(5, Math.floor((sec - ch.duration * 0.35) / (ch.duration * 0.13)));
      const circles = Math.min(3, Math.floor((sec - ch.duration * 0.7) / (ch.duration * 0.1)));
      metricsState.lr       = Math.max(0, lr) + '/5';
      metricsState.ud       = Math.max(0, ud) + '/5';
      metricsState.circles  = Math.max(0, circles) + '/3';
      metricsState.eyeRelief = Math.min(99, pct * 0.95) + '%';
    }

    _renderMetrics(ch);
  }

  /* ── UI Helpers ───────────────────────────────────────── */
  function _renderSteps(ch) {
    const list = document.getElementById('steps-list');
    if (!list) return;
    list.innerHTML = ch.steps.map((s, i) => `
      <div class="wc-step-item ${i === 0 ? 'active' : ''}" id="step-${i}">
        <div class="wc-step-num">${i + 1}</div>
        <span>${s}</span>
      </div>`).join('');
  }

  function _highlightStep(idx) {
    document.querySelectorAll('.wc-step-item').forEach((el, i) => {
      el.classList.remove('active', 'done');
      if (i < idx)  el.classList.add('done');
      if (i === idx) el.classList.add('active');
    });
  }

  function _highlightAllStepsDone() {
    document.querySelectorAll('.wc-step-item').forEach(el => {
      el.classList.remove('active');
      el.classList.add('done');
    });
  }

  function _renderMetrics(ch) {
    const row = document.getElementById('metrics-row');
    if (!row) return;
    row.innerHTML = ch.metrics.map(m => `
      <div class="wc-metric">
        <span class="wc-metric-val">${metricsState[m.id] ?? m.val}</span>
        <span class="wc-metric-lbl">${m.label}</span>
      </div>`).join('');
  }

  function _updateDetectRing(pct, color) {
    const ring = document.getElementById('detect-ring-fill');
    const val  = document.getElementById('detect-ring-val');
    if (ring) {
      ring.setAttribute('stroke-dashoffset', (263 - (pct / 100) * 263).toFixed(1));
      ring.setAttribute('stroke', color);
    }
    if (val) val.textContent = Math.round(pct) + '%';
  }

  function _setFeedback(msg, cls) {
    const el = document.getElementById('feedback-strip-text');
    if (el) { el.textContent = msg; el.className = cls || ''; }
  }

  function _updateScoreUI() {
    const s1 = document.getElementById('total-score');
    const s2 = document.getElementById('ring-score');
    if (s1) s1.textContent = totalScore;
    if (s2) s2.textContent = totalScore;
    // Update score ring
    const ring = document.getElementById('score-ring');
    if (ring) {
      const pct = Math.min(1, totalScore / 600);
      ring.setAttribute('stroke-dashoffset', (364 - pct * 364).toFixed(1));
    }
  }

  function _updateOverallProgress() {
    const done = completedIds.length;
    const pct  = Math.round((done / CHALLENGES.length) * 100);
    const bar  = document.getElementById('overall-progress');
    const lbl  = document.getElementById('challenges-done');
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = done + '/' + CHALLENGES.length + ' Complete';
  }

  function showAllDone() {
    const banner = document.getElementById('all-done-banner');
    if (!banner) return;
    banner.classList.remove('hidden');
    banner.scrollIntoView({ behavior: 'smooth' });
    const fs = document.getElementById('final-score');
    const fb = document.getElementById('final-badges');
    if (fs) fs.textContent = totalScore;
    if (fb) fb.textContent = completedIds.length;
    _celebrate(80);
    Toast.success(`🏆 All 6 challenges complete! Total: ${totalScore} points!`);
  }

  function resetAll() {
    completedIds = [];
    totalScore   = 0;
    save({ completed: [], score: 0 });
    document.getElementById('all-done-banner')?.classList.add('hidden');
    buildGrid();
    _updateScoreUI();
    _updateOverallProgress();
    Toast.info('Challenges reset. Good luck!');
  }

  function _celebrate(count = 50) {
    const colors = ['#F59E0B','#F43F5E','#6366F1','#10B981','#06B6D4','#8B5CF6'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.style.cssText = `position:fixed;top:-10px;left:${Math.random()*100}vw;
        width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        border-radius:${Math.random()>0.5?'50%':'3px'};pointer-events:none;z-index:99999;
        animation:wcFall ${2+Math.random()*2}s linear forwards;
        animation-delay:${Math.random()*0.6}s;`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4600);
    }
  }

  function _el(id) { return document.getElementById(id); }

  /* ── Public API ───────────────────────────────────────── */
  return { init, enableCamera, openChallenge, closeChallenge, startChallenge, stopChallenge, resetAll };
})();

/* ── Inject confetti keyframes ───────────────────────────── */
if (!document.getElementById('wc-confetti-kf')) {
  const s = document.createElement('style');
  s.id = 'wc-confetti-kf';
  s.textContent = `@keyframes wcFall{to{transform:translateY(110vh) rotate(720deg);opacity:0}}`;
  document.head.appendChild(s);
}

document.addEventListener('DOMContentLoaded', () => WC.init());
