/* ============================================================
   NeuroBalance — NeuroGames Core Engine
   ============================================================ */
'use strict';

/* ─── State ────────────────────────────────────────────────── */
const NG = {
  scores: { memory:0, focus:0, attention:0, reaction:0, math:0 },
  battery: 0,
  xp: 0,
  level: 1,
  streak: 0,
  badges: [],
  totalGames: 0,
  history: {},
  weeklyData: []
};

/* ─── Constants ────────────────────────────────────────────── */
const GAME_DEFS = [
  { id:'memory',    title:'Memory Match',        icon:'🃏', color:'#6366F1', desc:'Flip cards and find matching pairs to train short-term memory.',   gradient:'linear-gradient(135deg,#6366F1,#8B5CF6)', isNew:false },
  { id:'focus',     title:'Focus Challenge',     icon:'🎯', color:'#10B981', desc:'Click targets while ignoring distractors. Sharpen concentration.', gradient:'linear-gradient(135deg,#10B981,#059669)', isNew:false },
  { id:'sequence',  title:'Sequence Memory',     icon:'🔢', color:'#06B6D4', desc:'Memorize and reproduce growing number and color sequences.',        gradient:'linear-gradient(135deg,#06B6D4,#0284C7)', isNew:false },
  { id:'reaction',  title:'Reaction Time',       icon:'⚡', color:'#F59E0B', desc:'Test how fast your brain responds. Click when the screen turns!',   gradient:'linear-gradient(135deg,#F59E0B,#D97706)', isNew:false },
  { id:'attention', title:'Attention Challenge', icon:'👁️', color:'#8B5CF6', desc:'Find the correct target among distractors. Build focus precision.',  gradient:'linear-gradient(135deg,#8B5CF6,#7C3AED)', isNew:false },
  { id:'math',      title:'Quick Math',          icon:'🧮', color:'#F43F5E', desc:'Solve timed arithmetic problems. Boost cognitive processing speed.', gradient:'linear-gradient(135deg,#F43F5E,#E11D48)', isNew:true }
];

const BADGES_DEF = [
  { id:'memory_master',    name:'Memory Master',     icon:'🧠', condition: s => s.memory >= 80 },
  { id:'focus_champ',      name:'Focus Champion',    icon:'🎯', condition: s => s.focus >= 80 },
  { id:'brain_trainer',    name:'Brain Trainer',     icon:'💪', condition: () => NG.totalGames >= 10 },
  { id:'attention_expert', name:'Attention Expert',  icon:'👁️', condition: s => s.attention >= 80 },
  { id:'cognitive_warrior',name:'Cognitive Warrior', icon:'⚗️', condition: () => NG.streak >= 7 },
  { id:'mind_guardian',    name:'Mind Guardian',     icon:'🛡️', condition: () => NG.totalGames >= 25 }
];

const DAILY_CHALLENGES = [
  { id:'dc1', text:'Complete 3 memory games', xp:60,  done:false },
  { id:'dc2', text:'Achieve 80% focus accuracy', xp:80,  done:false },
  { id:'dc3', text:'Play for 15 minutes total', xp:50,  done:false },
  { id:'dc4', text:'Improve reaction speed', xp:70,  done:false },
  { id:'dc5', text:'Win a Quick Math challenge', xp:60,  done:false }
];

const AI_INSIGHTS = [
  { icon:'📈', color:'rgba(16,185,129,0.15)', iconColor:'#10B981', title:'Memory improving!', text:'Your memory score increased 15% this week. Keep practicing the Memory Match game.' },
  { icon:'⚠️', color:'rgba(245,158,11,0.15)', iconColor:'#F59E0B', title:'Focus needs work', text:'Your attention score dipped slightly. Try a 10-min Focus Challenge session today.' },
  { icon:'⚡', color:'rgba(99,102,241,0.15)', iconColor:'#818CF8', title:'Reaction streak!', text:'3 consecutive days of reaction training — your speed is improving by 8ms/day.' },
  { icon:'🎯', color:'rgba(6,182,212,0.15)', iconColor:'#06B6D4', title:'Daily goal almost done', text:'Complete 2 more games to hit today\'s brain training target!' }
];

/* ─── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  loadNGState();
  renderScoreCards();
  renderDailyChallenge();
  renderLeaderboard();
  renderGamesPreview();
  renderAllGames();
  renderBadges();
  renderAIInsights();
  renderWeeklyChart();
  renderRadarChart();
  updateBattery();
  updateSidebarUser();
  showView('view-dashboard');
});

/* ─── State Persistence ────────────────────────────────────── */
function loadNGState() {
  const saved = Store.get('ng_state', null);
  if (saved) Object.assign(NG, saved);
  else {
    // Seed with some demo data for first-time users
    NG.scores = { memory:62, focus:58, attention:55, reaction:70, math:60 };
    NG.xp = Store.get('gamification', {xp:0}).xp || 0;
    NG.streak = Store.get('gamification', {streak:0}).streak || 0;
    NG.weeklyData = Array.from({length:7}, () => Math.floor(40+Math.random()*40));
  }
  NG.level = Math.floor(NG.xp / 500) + 1;
}

function saveNGState() {
  Store.set('ng_state', NG);
  // Also sync to global gamification
  const g = Gamification.getProfile();
  g.xp = Math.max(g.xp, NG.xp);
  Store.set('gamification', g);
}

/* ─── Battery Score ────────────────────────────────────────── */
function calcBattery() {
  const { memory, focus, attention, reaction, math } = NG.scores;
  return Math.round((memory + focus + attention + (100 - Math.min(reaction/10, 100)) + math) / 5);
}

function updateBattery() {
  const pct = calcBattery();
  NG.battery = pct;
  document.getElementById('battery-pct').textContent = pct + '%';
  document.getElementById('battery-val-mini').textContent = pct + '%';
  // Update ring
  const circle = document.querySelector('#battery-ring-main circle:last-child');
  if (circle) {
    const circumference = 2 * Math.PI * 52;
    const offset = circumference * (1 - pct / 100);
    circle.style.strokeDashoffset = offset;
  }
}

/* ─── View Router ──────────────────────────────────────────── */
function showView(id) {
  ['view-dashboard','view-games','view-game'].forEach(v => {
    document.getElementById(v).classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo(0, 0);
}

/* ─── Score Cards ──────────────────────────────────────────── */
function renderScoreCards() {
  const s = NG.scores;
  const cards = [
    { label:'Brain Health', value: calcBattery()+'%', icon:'🧠', color:'#6366F1', top:'linear-gradient(90deg,#6366F1,#8B5CF6)', change:'+5%', up:true },
    { label:'Memory Score', value: s.memory+'%',   icon:'💾', color:'#10B981', top:'linear-gradient(90deg,#10B981,#34D399)', change:'+12%', up:true },
    { label:'Focus Score',  value: s.focus+'%',    icon:'🎯', color:'#06B6D4', top:'linear-gradient(90deg,#06B6D4,#38BDF8)', change:'+7%',  up:true },
    { label:'Attention',    value: s.attention+'%',icon:'👁️', color:'#8B5CF6', top:'linear-gradient(90deg,#8B5CF6,#A78BFA)', change:'-3%',  up:false },
    { label:'Reaction',     value: (s.reaction||350)+'ms',  icon:'⚡', color:'#F59E0B', top:'linear-gradient(90deg,#F59E0B,#FCD34D)', change:'-8ms', up:true }
  ];
  document.getElementById('ng-score-grid').innerHTML = cards.map(c => `
    <div class="ng-score-card" style="border-top:2px solid ${c.color};box-shadow:0 0 20px ${c.color}18;">
      <span class="ng-sc-icon">${c.icon}</span>
      <div class="ng-sc-value" style="color:${c.color}">${c.value}</div>
      <div class="ng-sc-label">${c.label}</div>
      <div class="ng-sc-change ${c.up ? 'up' : 'down'}">${c.up ? '↑' : '↓'} ${c.change}</div>
    </div>
  `).join('');

  // XP and level
  const g = Gamification.getProfile();
  document.getElementById('ng-streak').textContent = g.streak || NG.streak;
}

/* ─── Daily Challenges ─────────────────────────────────────── */
function renderDailyChallenge() {
  const savedDC = Store.get('ng_daily_' + new Date().toDateString(), []);
  const container = document.getElementById('daily-challenges-list');
  container.innerHTML = DAILY_CHALLENGES.map(c => {
    const done = savedDC.includes(c.id);
    return `
      <div class="ng-daily-item">
        <div class="ng-daily-check ${done ? 'done' : ''}" data-id="${c.id}" onclick="toggleDailyChallenge(this)">
          ${done ? '<i class="fas fa-check" style="font-size:0.6rem;"></i>' : ''}
        </div>
        <span class="ng-daily-text ${done ? 'done' : ''}">${c.text}</span>
        <span class="ng-daily-xp">+${c.xp} XP</span>
      </div>`;
  }).join('');
}

function toggleDailyChallenge(el) {
  if (el.classList.contains('done')) return;
  const id = el.dataset.id;
  const ch = DAILY_CHALLENGES.find(c => c.id === id);
  el.classList.add('done');
  el.innerHTML = '<i class="fas fa-check" style="font-size:0.6rem;"></i>';
  el.nextElementSibling?.classList.add('done');
  const saved = Store.get('ng_daily_' + new Date().toDateString(), []);
  saved.push(id);
  Store.set('ng_daily_' + new Date().toDateString(), saved);
  if (ch) { awardXP(ch.xp, 'Daily Challenge Complete!'); }
}

/* ─── Leaderboard ──────────────────────────────────────────── */
function renderLeaderboard() {
  const user = Auth.getUser();
  const entries = [
    { name: user?.name || 'You', score: calcBattery(), rank:1, self:true },
    { name:'Alex K.',  score:91, rank:2 },
    { name:'Maria S.', score:88, rank:3 },
    { name:'James R.', score:85, rank:4 },
    { name:'Aisha P.', score:82, rank:5 }
  ].sort((a,b) => b.score - a.score).map((e,i) => ({...e, rank:i+1}));

  document.getElementById('leaderboard-list').innerHTML = entries.map(e => {
    const rankClass = e.rank===1 ? 'gold' : e.rank===2 ? 'silver' : e.rank===3 ? 'bronze' : '';
    return `
      <div class="ng-lb-item" style="${e.self ? 'background:rgba(99,102,241,0.06);border-radius:8px;padding:8px;margin:-2px -2px;' : ''}">
        <div class="ng-lb-rank ${rankClass}">${e.rank===1 ? '🥇' : e.rank===2 ? '🥈' : e.rank===3 ? '🥉' : e.rank}</div>
        <div class="ng-lb-avatar">${(e.name||'?')[0]}</div>
        <div class="ng-lb-name">${e.name}${e.self ? ' (You)' : ''}</div>
        <div class="ng-lb-score">${e.score}%</div>
      </div>`;
  }).join('');
}

/* ─── Weekly Chart ─────────────────────────────────────────── */
function renderWeeklyChart() {
  if (!NG.weeklyData.length) NG.weeklyData = Array.from({length:7}, () => Math.floor(40+Math.random()*40));
  const ctx = document.getElementById('weekly-chart').getContext('2d');
  new Chart(ctx, {
    type:'line',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [{
        label:'Brain Score',
        data: NG.weeklyData,
        borderColor:'#6366F1',
        backgroundColor:'rgba(99,102,241,0.08)',
        fill:true, tension:0.45,
        pointBackgroundColor:'#6366F1', pointRadius:4, pointHoverRadius:6
      }]
    },
    options: {
      responsive:true,
      plugins:{ legend:{display:false} },
      scales: {
        x:{ ticks:{color:'#8892A4',font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'} },
        y:{ min:0, max:100, ticks:{color:'#8892A4',font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'} }
      }
    }
  });
}

/* ─── Radar Chart ──────────────────────────────────────────── */
function renderRadarChart() {
  const s = NG.scores;
  const ctx = document.getElementById('radar-chart').getContext('2d');
  new Chart(ctx, {
    type:'radar',
    data: {
      labels:['Memory','Focus','Attention','Reaction','Math','Sequence'],
      datasets: [{
        label:'Your Profile',
        data:[s.memory, s.focus, s.attention, Math.max(0,100-s.reaction/5), s.math, Math.round((s.memory+s.focus)/2)],
        borderColor:'#6366F1', backgroundColor:'rgba(99,102,241,0.15)',
        pointBackgroundColor:'#6366F1', pointRadius:5, borderWidth:2
      }]
    },
    options: {
      responsive:true,
      plugins:{ legend:{display:false} },
      scales:{ r:{ ticks:{color:'#8892A4',backdropColor:'transparent',font:{size:10}}, grid:{color:'rgba(255,255,255,0.08)'}, pointLabels:{color:'#8892A4',font:{size:11}}, min:0, max:100 } }
    }
  });
}

/* ─── AI Insights ──────────────────────────────────────────── */
function renderAIInsights() {
  document.getElementById('ai-insights-list').innerHTML = AI_INSIGHTS.map(i => `
    <div class="ng-insight-item">
      <div class="ng-insight-icon" style="background:${i.color};color:${i.iconColor};">${i.icon}</div>
      <div class="ng-insight-text"><strong>${i.title}</strong>${i.text}</div>
    </div>`).join('');
}

/* ─── Badges ───────────────────────────────────────────────── */
function renderBadges() {
  checkBadges();
  document.getElementById('ng-badges-grid').innerHTML = BADGES_DEF.map(b => `
    <div class="ng-badge ${NG.badges.includes(b.id) ? 'earned' : ''}">
      <div class="ng-badge-icon">${b.icon}</div>
      <div class="ng-badge-name">${b.name}</div>
    </div>`).join('');
}

function checkBadges() {
  BADGES_DEF.forEach(b => {
    if (!NG.badges.includes(b.id) && b.condition(NG.scores)) {
      NG.badges.push(b.id);
      Toast.success(`🏆 Badge unlocked: ${b.name}!`);
    }
  });
  saveNGState();
}

/* ─── Update Sidebar user ──────────────────────────────────── */
function updateSidebarUser() {
  const user = Auth.getUser();
  if (!user) return;
  document.querySelectorAll('.sidebar-username').forEach(el => el.textContent = user.name || user.email);
  document.querySelectorAll('.sidebar-email').forEach(el => el.textContent = user.email);
  const g = Gamification.getProfile();
  document.querySelectorAll('.sidebar-level').forEach(el => el.textContent = `Level ${g.level}`);
  ['sb-avatar','topbar-avatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = (user.name || user.email || 'U')[0].toUpperCase();
  });
}

/* ─── Games Grid ───────────────────────────────────────────── */
function renderGamesPreview() {
  document.getElementById('games-preview-grid').innerHTML = GAME_DEFS.map(g => `
    <div class="ng-game-card compact" onclick="launchGame('${g.id}')">
      <div class="ng-game-thumb"><div class="ng-game-icon-bg" style="background:${g.gradient};opacity:0.15;"></div><div class="ng-game-thumb-icon">${g.icon}</div></div>
      <div class="ng-game-info">
        <div class="ng-game-title">${g.title}</div>
        <div class="ng-game-score">Best: <span>${getBestScore(g.id)}</span></div>
      </div>
    </div>`).join('');
}

function renderAllGames() {
  document.getElementById('all-games-grid').innerHTML = GAME_DEFS.map(g => `
    <div class="ng-game-card" onclick="launchGame('${g.id}')">
      ${g.isNew ? '<div class="ng-new-badge">New</div>' : ''}
      <div class="ng-game-thumb">
        <div class="ng-game-icon-bg" style="background:${g.gradient};opacity:0.18;"></div>
        <div class="ng-game-thumb-icon" style="font-size:4rem;">${g.icon}</div>
      </div>
      <div class="ng-game-info">
        <div class="ng-game-title">${g.title}</div>
        <div class="ng-game-desc">${g.desc}</div>
        <div class="ng-game-meta">
          <div class="ng-game-score">Best: <span style="color:${g.color}">${getBestScore(g.id)}</span></div>
          <button class="ng-play-btn">▶ Play</button>
        </div>
      </div>
    </div>`).join('');
}

function getBestScore(gameId) {
  const hist = Store.get('ng_history', {});
  if (!hist[gameId] || !hist[gameId].length) return '—';
  return Math.max(...hist[gameId].map(h => h.score)) + '%';
}

/* ─── XP Award ─────────────────────────────────────────────── */
function awardXP(amount, title = 'Great job!') {
  NG.xp += amount;
  NG.level = Math.floor(NG.xp / 500) + 1;
  Gamification.addXP(amount);
  saveNGState();
  showXPOverlay(amount, title);
}

function showXPOverlay(xp, title) {
  const overlay = document.getElementById('xp-overlay');
  overlay.innerHTML = `
    <div class="ng-xp-card">
      <div class="ng-xp-emoji">🎉</div>
      <div class="ng-xp-title">${title}</div>
      <div class="ng-xp-sub">Experience earned</div>
      <div class="ng-xp-earned">+${xp} XP</div>
    </div>`;
  overlay.classList.remove('hidden');
  overlay.style.pointerEvents = 'all';
  overlay.onclick = () => { overlay.classList.add('hidden'); overlay.style.pointerEvents = 'none'; };
  setTimeout(() => { overlay.classList.add('hidden'); overlay.style.pointerEvents = 'none'; }, 2800);
}

/* ─── Launch Game ──────────────────────────────────────────── */
function launchGame(id) {
  showView('view-game');
  const container = document.getElementById('game-container');
  container.innerHTML = '';
  const builders = { memory:buildMemoryGame, focus:buildFocusGame, sequence:buildSequenceGame, reaction:buildReactionGame, attention:buildAttentionGame, math:buildMathGame };
  if (builders[id]) builders[id](container);
}

function startDailyChallenge() { launchGame('memory'); }

/* ─── Save game result ─────────────────────────────────────── */
function saveGameResult(gameId, score, extra = {}) {
  const hist = Store.get('ng_history', {});
  if (!hist[gameId]) hist[gameId] = [];
  hist[gameId].push({ score, date: new Date().toISOString(), ...extra });
  hist[gameId] = hist[gameId].slice(-20);
  Store.set('ng_history', hist);
  NG.scores[gameId] = Math.max(NG.scores[gameId] || 0, score);
  NG.totalGames++;
  NG.weeklyData[new Date().getDay()] = Math.max(NG.weeklyData[new Date().getDay()] || 0, score);
  renderBadges();
  updateBattery();
  saveNGState();
  renderGamesPreview();
}

/* ─── Shared back button ───────────────────────────────────── */
function backBtn(label) {
  return `<button class="ng-btn-back" onclick="showView('view-games')"><i class="fas fa-arrow-left"></i> ${label || 'All Games'}</button>`;
}

/* ══════════════════════════════════════════════════════════════
   GAME 1 — MEMORY MATCH
══════════════════════════════════════════════════════════════ */
const EMOJIS = ['🧠','⚡','🎯','💎','🔥','🌊','🎪','🦋','🌙','🎵','🎨','🏆','🦄','🌈','💫','🎭','🍀','🦊','🎲','🎸','🌺','🦁','🚀','🔮'];

function buildMemoryGame(container) {
  let difficulty = 'medium', pairs = 8, moves = 0, matched = 0, timer = 0, timerInterval = null;
  let flipped = [], board = [], canFlip = true;
  const bestKey = d => 'ng_mem_best_' + d;

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
      ${backBtn('Memory Match')}
      <div class="ng-diff-btns">
        <button class="ng-diff-btn" data-d="easy" onclick="setMemDiff('easy',this)">Easy (4 pairs)</button>
        <button class="ng-diff-btn active" data-d="medium" onclick="setMemDiff('medium',this)">Medium (8 pairs)</button>
        <button class="ng-diff-btn" data-d="hard" onclick="setMemDiff('hard',this)">Hard (12 pairs)</button>
      </div>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-clock"></i> <span id="mem-timer">00:00</span></div>
      <div class="ng-stat-pill"><i class="fas fa-hand-pointer"></i> <span id="mem-moves">0</span> moves</div>
      <div class="ng-stat-pill"><i class="fas fa-th"></i> <span id="mem-matched">0</span>/<span id="mem-total">${pairs}</span> matched</div>
      <div class="ng-stat-pill" style="margin-left:auto;"><i class="fas fa-trophy"></i> Best: <span id="mem-best">${Store.get(bestKey('medium')) || '—'}</span></div>
      <button class="ng-play-btn" onclick="memStartGame()">▶ Start Game</button>
    </div>
    <div class="memory-grid medium" id="mem-grid"></div>
  `;

  function buildBoard() {
    document.getElementById('mem-total').textContent = pairs;
    const pairCnt = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 8 : 12;
    const emojis = EMOJIS.slice(0, pairCnt);
    board = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    moves = 0; matched = 0; flipped = []; canFlip = true;
    document.getElementById('mem-moves').textContent = 0;
    document.getElementById('mem-matched').textContent = 0;
    const grid = document.getElementById('mem-grid');
    if (!grid) return;
    grid.className = 'memory-grid ' + difficulty;
    grid.innerHTML = board.map((emoji, i) => `
      <div class="mem-card" id="mc-${i}" data-index="${i}" data-emoji="${emoji}" onclick="memFlip(${i})">
        <div class="mem-card-face mem-card-back"></div>
        <div class="mem-card-face mem-card-front">${emoji}</div>
      </div>`).join('');
  }
  buildBoard();

  window.setMemDiff = (d, btn) => {
    difficulty = d; pairs = d==='easy' ? 4 : d==='medium' ? 8 : 12;
    document.querySelectorAll('.ng-diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('mem-best').textContent = Store.get(bestKey(d)) || '—';
    clearInterval(timerInterval); timer = 0;
    document.getElementById('mem-timer').textContent = '00:00';
    document.getElementById('mem-total').textContent = pairs;
    buildBoard();
  };

  window.memStartGame = () => {
    clearInterval(timerInterval); timer = 0;
    document.getElementById('mem-timer').textContent = '00:00';
    buildBoard();
    timerInterval = setInterval(() => {
      timer++;
      const m = String(Math.floor(timer/60)).padStart(2,'0'), s = String(timer%60).padStart(2,'0');
      document.getElementById('mem-timer').textContent = m+':'+s;
    }, 1000);
  };

  window.memFlip = (i) => {
    if (!timerInterval) return Toast.info('Click ▶ Start Game first!');
    if (!canFlip) return;
    const card = document.getElementById('mc-'+i);
    if (!card || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    card.classList.add('flipped'); flipped.push(i);
    if (flipped.length === 2) {
      canFlip = false; moves++;
      document.getElementById('mem-moves').textContent = moves;
      const [a, b] = flipped;
      if (board[a] === board[b]) {
        document.getElementById('mc-'+a).classList.add('matched');
        document.getElementById('mc-'+b).classList.add('matched');
        matched++; document.getElementById('mem-matched').textContent = matched;
        flipped = []; canFlip = true;
        if (matched === pairs) {
          clearInterval(timerInterval);
          const score = Math.max(10, Math.round(100 - moves + pairs*3 - timer/5));
          const best = Store.get(bestKey(difficulty));
          if (!best || score > parseInt(best)) Store.set(bestKey(difficulty), score+'%');
          saveGameResult('memory', score, { moves, time:timer });
          setTimeout(() => showMemResult(score, moves, timer), 400);
        }
      } else {
        setTimeout(() => {
          document.getElementById('mc-'+a)?.classList.remove('flipped');
          document.getElementById('mc-'+b)?.classList.remove('flipped');
          flipped = []; canFlip = true;
        }, 900);
      }
    }
  };
}

function showMemResult(score, moves, time) {
  document.getElementById('game-container').innerHTML = `
    <div style="padding:40px 0;">
      <div class="ng-result-panel">
        <div class="ng-result-emoji">${score >= 80 ? '🏆' : score >= 60 ? '🎉' : '💪'}</div>
        <div class="ng-result-title">Memory Complete!</div>
        <div class="ng-result-sub">Your memory score has been updated</div>
        <div class="ng-result-scores">
          <div class="ng-rs"><div class="ng-rs-val" style="color:#6366F1">${score}%</div><div class="ng-rs-label">Score</div></div>
          <div class="ng-rs"><div class="ng-rs-val">${moves}</div><div class="ng-rs-label">Moves</div></div>
          <div class="ng-rs"><div class="ng-rs-val">${Math.floor(time/60)}:${String(time%60).padStart(2,'0')}</div><div class="ng-rs-label">Time</div></div>
        </div>
        <div class="ng-result-actions">
          <button class="btn btn-primary" onclick="launchGame('memory')"><i class="fas fa-redo"></i> Play Again</button>
          <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
        </div>
      </div>
    </div>`;
  awardXP(Math.round(score/10)*5, 'Memory Challenge Complete!');
}

/* ══════════════════════════════════════════════════════════════
   GAME 2 — FOCUS CHALLENGE
══════════════════════════════════════════════════════════════ */
function buildFocusGame(container) {
  let score = 0, misses = 0, hits = 0, total = 0, round = 0, maxRounds = 20;
  let gameActive = false, spawnInterval = null, moveInterval = null;
  let objects = [];

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
      ${backBtn('Focus Challenge')}
      <h2 style="font-size:1.1rem;color:var(--text);">🎯 Focus Challenge</h2>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-crosshairs" style="color:#10B981"></i> Hits: <span id="fc-hits">0</span></div>
      <div class="ng-stat-pill"><i class="fas fa-times-circle" style="color:#F43F5E"></i> Misses: <span id="fc-misses">0</span></div>
      <div class="ng-stat-pill"><i class="fas fa-percent"></i> Accuracy: <span id="fc-accuracy">—</span></div>
      <div class="ng-stat-pill" style="margin-left:auto;"><i class="fas fa-tasks"></i> Round: <span id="fc-round">0</span>/${maxRounds}</div>
      <button class="ng-play-btn" id="fc-start-btn" onclick="fcStartGame()">▶ Start</button>
    </div>
    <div style="background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.15);border-radius:var(--radius-sm);padding:10px 16px;margin-bottom:14px;font-size:0.82rem;color:var(--text-muted);">
      <i class="fas fa-info-circle" style="color:var(--primary-light);"></i>
      Click the <strong style="color:#10B981">🟢 green targets</strong> — ignore the <strong style="color:#F43F5E">🔴 red distractors</strong>
    </div>
    <div class="focus-arena" id="focus-arena" onclick="fcArenaClick(event)"></div>
    <div id="fc-progress-bar" style="height:4px;background:var(--bg-3);border-radius:100px;margin-top:10px;overflow:hidden;">
      <div id="fc-progress-fill" style="height:100%;background:linear-gradient(90deg,#10B981,#06B6D4);border-radius:100px;width:0%;transition:width 0.3s;"></div>
    </div>
  `;

  window.fcStartGame = () => {
    score = 0; misses = 0; hits = 0; total = 0; round = 0; objects = [];
    document.getElementById('fc-hits').textContent = 0;
    document.getElementById('fc-misses').textContent = 0;
    document.getElementById('fc-accuracy').textContent = '—';
    document.getElementById('fc-round').textContent = 0;
    document.getElementById('fc-progress-fill').style.width = '0%';
    document.getElementById('focus-arena').innerHTML = '';
    document.getElementById('fc-start-btn').disabled = true;
    document.getElementById('fc-start-btn').textContent = 'Running…';
    gameActive = true;
    clearInterval(spawnInterval);
    spawnInterval = setInterval(spawnObject, 700);
  };

  function spawnObject() {
    if (!gameActive) return;
    if (round >= maxRounds) { endFocusGame(); return; }
    round++;
    document.getElementById('fc-round').textContent = round;
    document.getElementById('fc-progress-fill').style.width = (round / maxRounds * 100) + '%';
    const arena = document.getElementById('focus-arena');
    if (!arena) { endFocusGame(); return; }
    const w = arena.offsetWidth - 70, h = arena.offsetHeight - 70;
    const isTarget = Math.random() > 0.4;
    const el = document.createElement('div');
    const x = 20 + Math.random() * w, y = 20 + Math.random() * h;
    el.className = isTarget ? 'focus-target' : 'focus-distractor';
    el.style.cssText = `left:${x}px;top:${y}px;`;
    el.textContent = isTarget ? '🎯' : ['💀','👾','🤖','🚫','⛔'][Math.floor(Math.random()*5)];
    el.dataset.isTarget = isTarget;
    const id = Date.now() + Math.random();
    el.id = 'fo-' + id;
    objects.push(id);
    el.addEventListener('click', e => { e.stopPropagation(); fcHitObject(el, isTarget, id); });
    arena.appendChild(el);
    total++;
    // Auto-remove after 2s
    setTimeout(() => { el.remove(); }, 2000);
  }

  window.fcArenaClick = (e) => {
    if (!gameActive) return;
    if (e.target.classList.contains('focus-arena') || e.target.classList.contains('focus-arena')?.before) {
      // Clicked empty space — count as miss only if there are active targets
      if (document.querySelectorAll('.focus-target').length > 0) {
        misses++;
        document.getElementById('fc-misses').textContent = misses;
        updateFcAccuracy();
        showClickFeedback(e.clientX, e.clientY, false);
      }
    }
  };

  function fcHitObject(el, isTarget, id) {
    if (!gameActive) return;
    el.remove();
    if (isTarget) {
      hits++;
      score += 10;
      document.getElementById('fc-hits').textContent = hits;
      const rect = el.getBoundingClientRect();
      showClickFeedback(rect.left + 28, rect.top + 28, true);
    } else {
      misses++;
      score = Math.max(0, score - 5);
      document.getElementById('fc-misses').textContent = misses;
    }
    updateFcAccuracy();
  }

  function updateFcAccuracy() {
    const attempted = hits + misses;
    if (!attempted) return;
    document.getElementById('fc-accuracy').textContent = Math.round(hits / attempted * 100) + '%';
  }

  function showClickFeedback(x, y, good) {
    const fb = document.createElement('div');
    fb.textContent = good ? '+10' : '-5';
    fb.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:1rem;font-weight:900;color:${good ? '#10B981' : '#F43F5E'};pointer-events:none;z-index:9999;animation:fadeInUp 0.6s ease forwards;`;
    document.body.appendChild(fb);
    setTimeout(() => fb.remove(), 700);
  }

  function endFocusGame() {
    gameActive = false;
    clearInterval(spawnInterval);
    document.getElementById('focus-arena').innerHTML = '';
    const attempted = hits + misses;
    const accuracy = attempted ? Math.round(hits / attempted * 100) : 0;
    saveGameResult('focus', accuracy, { hits, misses, score });
    document.getElementById('fc-start-btn').disabled = false;
    document.getElementById('fc-start-btn').textContent = '▶ Start';
    showFocusResult(accuracy, hits, misses, score);
  }
}

function showFocusResult(accuracy, hits, misses, score) {
  document.getElementById('game-container').innerHTML = `
    <div style="padding:40px 0;">
      <div class="ng-result-panel">
        <div class="ng-result-emoji">${accuracy >= 80 ? '🎯' : accuracy >= 60 ? '👍' : '💪'}</div>
        <div class="ng-result-title">Focus Session Done!</div>
        <div class="ng-result-sub">Your concentration data has been recorded</div>
        <div class="ng-result-scores">
          <div class="ng-rs"><div class="ng-rs-val" style="color:#10B981">${accuracy}%</div><div class="ng-rs-label">Accuracy</div></div>
          <div class="ng-rs"><div class="ng-rs-val">${hits}</div><div class="ng-rs-label">Targets Hit</div></div>
          <div class="ng-rs"><div class="ng-rs-val">${misses}</div><div class="ng-rs-label">Misses</div></div>
        </div>
        <div class="ng-result-actions">
          <button class="btn btn-primary" onclick="launchGame('focus')"><i class="fas fa-redo"></i> Play Again</button>
          <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
        </div>
      </div>
    </div>`;
  awardXP(Math.round(accuracy / 10) * 5, 'Focus Challenge Complete!');
}

/* ══════════════════════════════════════════════════════════════
   GAME 3 — SEQUENCE MEMORY
══════════════════════════════════════════════════════════════ */
function buildSequenceGame(container) {
  let sequence = [], playerInput = [], level = 1, maxLevel = 15;
  let gamePhase = 'idle'; // idle | showing | input | result
  const COLORS = [
    { val:'red',    label:'🔴', bg:'linear-gradient(135deg,#F43F5E,#BE123C)' },
    { val:'blue',   label:'🔵', bg:'linear-gradient(135deg,#3B82F6,#1D4ED8)' },
    { val:'green',  label:'🟢', bg:'linear-gradient(135deg,#10B981,#059669)' },
    { val:'yellow', label:'🟡', bg:'linear-gradient(135deg,#F59E0B,#B45309)' },
    { val:'purple', label:'🟣', bg:'linear-gradient(135deg,#8B5CF6,#6D28D9)' },
    { val:'cyan',   label:'🩵', bg:'linear-gradient(135deg,#06B6D4,#0E7490)' }
  ];
  const NUMBERS = ['1','2','3','4','5','6','7','8','9'];
  let useColors = true;

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
      ${backBtn('Sequence Memory')}
      <h2 style="font-size:1.1rem;color:var(--text);">🔢 Sequence Memory</h2>
      <div style="margin-left:auto;display:flex;gap:8px;">
        <button class="ng-diff-btn active" id="seq-mode-color" onclick="seqSetMode('color',this)">🎨 Colors</button>
        <button class="ng-diff-btn" id="seq-mode-num" onclick="seqSetMode('number',this)">🔢 Numbers</button>
      </div>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-layer-group" style="color:var(--primary)"></i> Level: <span id="seq-level">1</span></div>
      <div class="ng-stat-pill"><i class="fas fa-list-ol"></i> Sequence: <span id="seq-length">0</span> items</div>
      <div class="ng-stat-pill" style="margin-left:auto;" id="seq-status-pill">Press Start to begin</div>
      <button class="ng-play-btn" onclick="seqStart()">▶ Start</button>
    </div>
    <div style="background:var(--bg-2);border:1px solid var(--border);border-radius:var(--radius-lg);padding:28px;margin-bottom:14px;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;">
      <div id="seq-instruction" style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;text-align:center;">Watch the sequence, then repeat it in order</div>
      <div class="sequence-display" id="seq-display"></div>
      <div id="seq-player-input" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;min-height:32px;"></div>
    </div>
    <div class="seq-input-grid" id="seq-buttons"></div>
  `;

  function buildButtons() {
    const items = useColors ? COLORS : NUMBERS.slice(0, 6);
    document.getElementById('seq-buttons').innerHTML = items.map((item, i) => {
      const val = typeof item === 'object' ? item.val : item;
      const label = typeof item === 'object' ? item.label : item;
      const bg = typeof item === 'object' ? item.bg : `linear-gradient(135deg, var(--bg-3), var(--bg-4))`;
      return `<button class="seq-input-btn" style="background:${bg};color:#fff;border:none;" onclick="seqPlayerInput('${val}','${label}')">${label}</button>`;
    }).join('');
  }
  buildButtons();

  window.seqSetMode = (mode, btn) => {
    useColors = mode === 'color';
    document.querySelectorAll('[id^="seq-mode-"]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildButtons();
    sequence = []; playerInput = []; level = 1;
    document.getElementById('seq-display').innerHTML = '';
    document.getElementById('seq-player-input').innerHTML = '';
  };

  window.seqStart = () => {
    sequence = []; playerInput = []; level = 1;
    document.getElementById('seq-level').textContent = 1;
    nextRound();
  };

  function nextRound() {
    playerInput = [];
    const items = useColors ? COLORS : NUMBERS.slice(0, 6);
    const pick = items[Math.floor(Math.random() * items.length)];
    sequence.push(typeof pick === 'object' ? pick.val : pick);
    document.getElementById('seq-level').textContent = level;
    document.getElementById('seq-length').textContent = sequence.length;
    document.getElementById('seq-player-input').innerHTML = '';
    showSequence();
  }

  function showSequence() {
    gamePhase = 'showing';
    document.getElementById('seq-instruction').textContent = '👁 Watch the sequence carefully…';
    document.getElementById('seq-status-pill').textContent = 'Memorize…';
    document.getElementById('seq-display').innerHTML = '';
    // Disable input buttons
    document.querySelectorAll('.seq-input-btn').forEach(b => b.disabled = true);

    sequence.forEach((val, i) => {
      setTimeout(() => {
        const items = useColors ? COLORS : NUMBERS.slice(0, 9);
        const item = items.find(it => (typeof it === 'object' ? it.val : it) === val);
        const bg = item && typeof item === 'object' ? item.bg : 'linear-gradient(135deg,var(--bg-3),var(--bg-4))';
        const label = item && typeof item === 'object' ? item.label : val;
        const el = document.createElement('div');
        el.className = 'seq-item'; el.textContent = label;
        el.style.background = bg; el.style.padding = '0 16px';
        document.getElementById('seq-display').appendChild(el);
      }, i * 700);
    });

    setTimeout(() => {
      document.getElementById('seq-display').innerHTML = '';
      document.getElementById('seq-instruction').textContent = '🖐 Now repeat the sequence in order!';
      document.getElementById('seq-status-pill').textContent = 'Your turn';
      document.querySelectorAll('.seq-input-btn').forEach(b => b.disabled = false);
      gamePhase = 'input';
    }, sequence.length * 700 + 600);
  }

  window.seqPlayerInput = (val, label) => {
    if (gamePhase !== 'input') return;
    playerInput.push(val);
    const pi = document.getElementById('seq-player-input');
    const dot = document.createElement('div');
    dot.style.cssText = 'width:28px;height:28px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:0.75rem;animation:seqPop 0.3s ease;';
    dot.textContent = label;
    pi.appendChild(dot);

    // Check current input position
    const pos = playerInput.length - 1;
    if (playerInput[pos] !== sequence[pos]) {
      // Wrong!
      dot.style.background = '#F43F5E';
      gamePhase = 'result';
      setTimeout(() => seqGameOver(), 600);
      return;
    }
    if (playerInput.length === sequence.length) {
      // Correct full sequence!
      level++;
      if (level > maxLevel) { seqWin(); return; }
      setTimeout(() => {
        document.getElementById('seq-player-input').innerHTML = '';
        nextRound();
      }, 600);
    }
  };

  function seqGameOver() {
    const score = Math.round(((level - 1) / maxLevel) * 100);
    saveGameResult('sequence', score, { level: level - 1, seqLen: sequence.length });
    document.getElementById('game-container').innerHTML = `
      <div style="padding:40px 0;">
        <div class="ng-result-panel">
          <div class="ng-result-emoji">${score >= 70 ? '🧠' : '💡'}</div>
          <div class="ng-result-title">Sequence Complete!</div>
          <div class="ng-result-sub">You reached level ${level-1} of ${maxLevel}</div>
          <div class="ng-result-scores">
            <div class="ng-rs"><div class="ng-rs-val" style="color:#06B6D4">${score}%</div><div class="ng-rs-label">Score</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${level-1}</div><div class="ng-rs-label">Level</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${sequence.length}</div><div class="ng-rs-label">Seq Length</div></div>
          </div>
          <div class="ng-result-actions">
            <button class="btn btn-primary" onclick="launchGame('sequence')"><i class="fas fa-redo"></i> Try Again</button>
            <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
          </div>
        </div>
      </div>`;
    awardXP(score / 2, 'Sequence Memory Complete!');
  }

  function seqWin() {
    saveGameResult('sequence', 100, { level: maxLevel });
    document.getElementById('game-container').innerHTML = `
      <div style="padding:40px 0;">
        <div class="ng-result-panel">
          <div class="ng-result-emoji">🏆</div>
          <div class="ng-result-title">Perfect Memory!</div>
          <div class="ng-result-sub">You completed all ${maxLevel} levels flawlessly!</div>
          <div class="ng-result-scores">
            <div class="ng-rs"><div class="ng-rs-val" style="color:#10B981">100%</div><div class="ng-rs-label">Score</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${maxLevel}</div><div class="ng-rs-label">Levels</div></div>
            <div class="ng-rs"><div class="ng-rs-val">🎖️</div><div class="ng-rs-label">Perfect</div></div>
          </div>
          <div class="ng-result-actions">
            <button class="btn btn-primary" onclick="launchGame('sequence')"><i class="fas fa-redo"></i> Play Again</button>
            <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
          </div>
        </div>
      </div>`;
    awardXP(150, 'PERFECT Sequence Memory! 🏆');
  }
}

/* ══════════════════════════════════════════════════════════════
   GAME 4 — REACTION TIME TEST
══════════════════════════════════════════════════════════════ */
function buildReactionGame(container) {
  let state = 'idle'; // idle | waiting | ready | done | toosoon
  let startTime = 0, waitTimeout = null;
  let attempts = [], maxAttempts = 5, currentAttempt = 0;

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
      ${backBtn('Reaction Time')}
      <h2 style="font-size:1.1rem;color:var(--text);">⚡ Reaction Time Test</h2>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-bolt" style="color:#F59E0B"></i> Attempt: <span id="rt-attempt">0</span>/${maxAttempts}</div>
      <div class="ng-stat-pill"><i class="fas fa-tachometer-alt"></i> Last: <span id="rt-last">—</span></div>
      <div class="ng-stat-pill"><i class="fas fa-chart-line" style="color:var(--accent)"></i> Best: <span id="rt-best">—</span></div>
      <div class="ng-stat-pill" style="margin-left:auto;"><i class="fas fa-calculator"></i> Avg: <span id="rt-avg">—</span></div>
    </div>
    <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:var(--radius-sm);padding:10px 16px;margin-bottom:14px;font-size:0.82rem;color:var(--text-muted);">
      <i class="fas fa-info-circle" style="color:#F59E0B;"></i>
      Click the box immediately when it turns <strong style="color:#10B981">green</strong>. Don't click too early!
    </div>
    <div class="reaction-box waiting" id="reaction-box" onclick="rtClick()">
      <div class="reaction-msg" id="rt-msg">Click to Start</div>
      <div class="reaction-sub" id="rt-sub">Get ready to test your reaction speed</div>
    </div>
    <div style="margin-top:16px;" id="rt-history-wrap"></div>
  `;

  function renderHistory() {
    if (!attempts.length) return;
    document.getElementById('rt-history-wrap').innerHTML = `
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
        ${attempts.map((t,i) => `
          <div style="padding:8px 14px;background:var(--bg-3);border:1px solid var(--border);border-radius:var(--radius-sm);text-align:center;">
            <div style="font-size:0.7rem;color:var(--text-faint);">Try ${i+1}</div>
            <div style="font-size:1rem;font-weight:800;color:${t <= 250 ? '#10B981' : t <= 350 ? '#F59E0B' : '#F43F5E'}">${t}<small style="font-size:0.65rem;">ms</small></div>
          </div>`).join('')}
      </div>`;
  }

  window.rtClick = () => {
    const box = document.getElementById('reaction-box');
    if (!box) return;

    if (state === 'idle') {
      // Start game
      currentAttempt = 0; attempts = [];
      document.getElementById('rt-attempt').textContent = 0;
      document.getElementById('rt-best').textContent = '—';
      document.getElementById('rt-avg').textContent = '—';
      document.getElementById('rt-last').textContent = '—';
      document.getElementById('rt-history-wrap').innerHTML = '';
      startWaiting();

    } else if (state === 'waiting') {
      // Too soon!
      clearTimeout(waitTimeout);
      state = 'toosoon';
      box.className = 'reaction-box too-soon';
      document.getElementById('rt-msg').textContent = '😬 Too Early!';
      document.getElementById('rt-sub').textContent = 'Wait for the green screen…';
      setTimeout(() => startWaiting(), 1500);

    } else if (state === 'ready') {
      // Record reaction time
      const elapsed = Date.now() - startTime;
      attempts.push(elapsed);
      currentAttempt++;
      document.getElementById('rt-attempt').textContent = currentAttempt;
      document.getElementById('rt-last').textContent = elapsed + 'ms';
      const best = Math.min(...attempts);
      const avg = Math.round(attempts.reduce((a,b) => a+b, 0) / attempts.length);
      document.getElementById('rt-best').textContent = best + 'ms';
      document.getElementById('rt-avg').textContent = avg + 'ms';

      box.className = 'reaction-box done';
      document.getElementById('rt-msg').innerHTML = `<span class="reaction-time">${elapsed}<span class="reaction-unit">ms</span></span>`;
      document.getElementById('rt-sub').textContent = elapsed <= 200 ? '🚀 Superhuman!' : elapsed <= 250 ? '⚡ Excellent!' : elapsed <= 300 ? '✅ Good!' : elapsed <= 400 ? '👍 Average' : '🐢 Slow — keep training!';
      renderHistory();
      state = 'done';

      if (currentAttempt >= maxAttempts) {
        setTimeout(endReactionGame, 1200);
      } else {
        setTimeout(startWaiting, 1400);
      }
    }
  };

  function startWaiting() {
    const box = document.getElementById('reaction-box');
    if (!box) return;
    state = 'waiting';
    box.className = 'reaction-box waiting';
    document.getElementById('rt-msg').textContent = '⏳ Wait for green…';
    document.getElementById('rt-sub').textContent = 'Don\'t click yet!';
    const delay = 1500 + Math.random() * 3000;
    waitTimeout = setTimeout(() => {
      if (state !== 'waiting') return;
      box.className = 'reaction-box ready';
      document.getElementById('rt-msg').textContent = '🟢 CLICK NOW!';
      document.getElementById('rt-sub').textContent = 'React as fast as you can!';
      startTime = Date.now();
      state = 'ready';
    }, delay);
  }

  function endReactionGame() {
    const avg = Math.round(attempts.reduce((a,b) => a+b, 0) / attempts.length);
    const best = Math.min(...attempts);
    const score = Math.max(0, Math.round(100 - (avg - 150) / 5));
    NG.scores.reaction = avg;
    saveGameResult('reaction', Math.min(100, score), { avg, best, attempts });
    document.getElementById('game-container').innerHTML = `
      <div style="padding:40px 0;">
        <div class="ng-result-panel">
          <div class="ng-result-emoji">${avg <= 250 ? '⚡' : avg <= 350 ? '🎯' : '💪'}</div>
          <div class="ng-result-title">Reaction Test Done!</div>
          <div class="ng-result-sub">${avg <= 200 ? 'Elite reflexes! Top 5% globally.' : avg <= 280 ? 'Above average reaction speed.' : avg <= 350 ? 'Average human reaction time.' : 'Keep training to improve!'}</div>
          <div class="ng-result-scores">
            <div class="ng-rs"><div class="ng-rs-val" style="color:#F59E0B">${best}<small style="font-size:0.7rem;">ms</small></div><div class="ng-rs-label">Best</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${avg}<small style="font-size:0.7rem;">ms</small></div><div class="ng-rs-label">Average</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${maxAttempts}</div><div class="ng-rs-label">Attempts</div></div>
          </div>
          <div style="margin-bottom:20px;padding:12px;background:var(--bg-3);border-radius:var(--radius-sm);">
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              ${attempts.map((t,i) => `<span style="font-size:0.82rem;font-weight:700;color:${t<=250?'#10B981':t<=350?'#F59E0B':'#F43F5E'}">${t}ms</span>`).join('<span style="color:var(--text-faint)">·</span>')}
            </div>
          </div>
          <div class="ng-result-actions">
            <button class="btn btn-primary" onclick="launchGame('reaction')"><i class="fas fa-redo"></i> Test Again</button>
            <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
          </div>
        </div>
      </div>`;
    awardXP(Math.min(60, Math.round(score / 2)), 'Reaction Test Complete!');
  }
}

/* ══════════════════════════════════════════════════════════════
   GAME 5 — ATTENTION CHALLENGE
══════════════════════════════════════════════════════════════ */
function buildAttentionGame(container) {
  let round = 0, maxRounds = 10, score = 0, correct = 0, total = 0;
  let targetColor = '', targetSymbol = '', gameActive = false;
  const SYMBOLS = ['⭐','🔷','🔺','🟥','⬟','♦','▲','●','■','✦'];
  const COLORS  = ['red','blue','green','yellow','purple','orange'];
  const COLORMAP = { red:'#F43F5E', blue:'#3B82F6', green:'#10B981', yellow:'#F59E0B', purple:'#8B5CF6', orange:'#F97316' };

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
      ${backBtn('Attention Challenge')}
      <h2 style="font-size:1.1rem;color:var(--text);">👁️ Attention Challenge</h2>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-tasks" style="color:var(--secondary)"></i> Round: <span id="ac-round">0</span>/${maxRounds}</div>
      <div class="ng-stat-pill"><i class="fas fa-check" style="color:var(--accent)"></i> Correct: <span id="ac-correct">0</span></div>
      <div class="ng-stat-pill"><i class="fas fa-percent"></i> Accuracy: <span id="ac-acc">—</span></div>
      <button class="ng-play-btn" style="margin-left:auto;" onclick="acStart()">▶ Start</button>
    </div>
    <div id="ac-target-info" style="background:var(--bg-2);border:1px solid var(--border);border-radius:var(--radius);padding:16px 20px;margin-bottom:14px;display:none;">
      <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Find the target:</div>
      <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:0.8rem;color:var(--text-muted);">Color:</span>
          <div id="ac-target-color" style="width:28px;height:28px;border-radius:50%;border:2px solid var(--border);"></div>
          <span id="ac-color-name" style="font-size:0.85rem;font-weight:700;color:var(--text);text-transform:capitalize;"></span>
        </div>
        <div style="width:1px;height:24px;background:var(--border);"></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:0.8rem;color:var(--text-muted);">Symbol:</span>
          <span id="ac-target-symbol" style="font-size:1.6rem;"></span>
        </div>
      </div>
    </div>
    <div class="attention-grid" id="ac-grid"></div>
    <div id="ac-feedback" style="text-align:center;min-height:28px;margin-top:10px;font-size:0.9rem;font-weight:700;"></div>
  `;

  window.acStart = () => {
    round = 0; score = 0; correct = 0; total = 0; gameActive = true;
    document.getElementById('ac-round').textContent = 0;
    document.getElementById('ac-correct').textContent = 0;
    document.getElementById('ac-acc').textContent = '—';
    document.getElementById('ac-target-info').style.display = 'block';
    nextAcRound();
  };

  function nextAcRound() {
    if (round >= maxRounds) { endAttentionGame(); return; }
    round++;
    document.getElementById('ac-round').textContent = round;
    document.getElementById('ac-feedback').textContent = '';

    // Pick target
    targetColor  = COLORS[Math.floor(Math.random() * COLORS.length)];
    targetSymbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    document.getElementById('ac-target-color').style.background = COLORMAP[targetColor];
    document.getElementById('ac-color-name').textContent = targetColor;
    document.getElementById('ac-target-symbol').textContent = targetSymbol;

    // Build 20-cell grid — place 1–3 targets
    const numTargets = 1 + Math.floor(Math.random() * 2); // 1 or 2
    const cells = [];
    for (let i = 0; i < 20; i++) cells.push({ isTarget: false, color: COLORS[Math.floor(Math.random() * COLORS.length)], symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)] });
    // Place targets at random positions
    let placed = 0;
    while (placed < numTargets) {
      const idx = Math.floor(Math.random() * 20);
      if (!cells[idx].isTarget) { cells[idx] = { isTarget: true, color: targetColor, symbol: targetSymbol }; placed++; }
    }

    total += numTargets;
    const grid = document.getElementById('ac-grid');
    if (!grid) return;
    grid.innerHTML = cells.map((cell, i) => `
      <div class="attention-cell" data-target="${cell.isTarget}" data-idx="${i}" onclick="acCellClick(this)">
        <span class="cell-symbol" style="color:${COLORMAP[cell.color]}">${cell.symbol}</span>
        <span class="cell-label" style="color:${COLORMAP[cell.color]}">${cell.color}</span>
      </div>`).join('');
  }

  window.acCellClick = (el) => {
    if (!gameActive) return;
    const isTarget = el.dataset.target === 'true';
    // Disable all cells temporarily
    document.querySelectorAll('.attention-cell').forEach(c => c.onclick = null);

    if (isTarget) {
      el.classList.add('selected', 'correct');
      correct++;
      score += 10;
      document.getElementById('ac-correct').textContent = correct;
      document.getElementById('ac-feedback').innerHTML = '<span style="color:var(--accent)">✓ Correct! Well spotted!</span>';
    } else {
      el.classList.add('selected', 'wrong');
      score = Math.max(0, score - 5);
      document.getElementById('ac-feedback').innerHTML = '<span style="color:var(--danger)">✗ Wrong target!</span>';
      // Highlight the actual targets
      document.querySelectorAll('.attention-cell[data-target="true"]').forEach(c => c.classList.add('target'));
    }

    const acc = Math.round((correct / round) * 100);
    document.getElementById('ac-acc').textContent = acc + '%';
    setTimeout(nextAcRound, 900);
  };

  function endAttentionGame() {
    gameActive = false;
    const accuracy = Math.round((correct / round) * 100);
    saveGameResult('attention', accuracy, { correct, total: round, score });
    document.getElementById('game-container').innerHTML = `
      <div style="padding:40px 0;">
        <div class="ng-result-panel">
          <div class="ng-result-emoji">${accuracy >= 80 ? '👁️' : accuracy >= 60 ? '🎯' : '💡'}</div>
          <div class="ng-result-title">Attention Test Done!</div>
          <div class="ng-result-sub">${accuracy >= 80 ? 'Exceptional attention span!' : accuracy >= 60 ? 'Good concentration.' : 'Keep training your focus.'}</div>
          <div class="ng-result-scores">
            <div class="ng-rs"><div class="ng-rs-val" style="color:#8B5CF6">${accuracy}%</div><div class="ng-rs-label">Accuracy</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${correct}</div><div class="ng-rs-label">Correct</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${maxRounds}</div><div class="ng-rs-label">Rounds</div></div>
          </div>
          <div class="ng-result-actions">
            <button class="btn btn-primary" onclick="launchGame('attention')"><i class="fas fa-redo"></i> Play Again</button>
            <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
          </div>
        </div>
      </div>`;
    awardXP(Math.round(accuracy / 10) * 5, 'Attention Challenge Complete!');
  }
}

/* ══════════════════════════════════════════════════════════════
   GAME 6 — QUICK MATH CHALLENGE
══════════════════════════════════════════════════════════════ */
function buildMathGame(container) {
  let qNum = 0, maxQ = 15, correct = 0, score = 0;
  let currentAnswer = 0, questionTimer = null, timeLeft = 0;
  let difficulty = 1; // increases as game progresses

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
      ${backBtn('Quick Math')}
      <h2 style="font-size:1.1rem;color:var(--text);">🧮 Quick Math Challenge</h2>
    </div>
    <div class="ng-game-topbar">
      <div class="ng-stat-pill"><i class="fas fa-question-circle" style="color:var(--primary)"></i> Q: <span id="math-q">0</span>/${maxQ}</div>
      <div class="ng-stat-pill"><i class="fas fa-check" style="color:var(--accent)"></i> Correct: <span id="math-correct">0</span></div>
      <div class="ng-stat-pill"><i class="fas fa-star" style="color:var(--warning)"></i> Score: <span id="math-score">0</span></div>
      <div class="ng-stat-pill" style="margin-left:auto;" id="math-diff-pill">Difficulty: 1</div>
      <button class="ng-play-btn" onclick="mathStart()">▶ Start</button>
    </div>
    <div class="math-question" id="math-q-box" style="display:none;">
      <div id="math-q-text" class="math-q-text"></div>
      <div class="math-timer-bar"><div class="math-timer-fill" id="math-timer-fill" style="width:100%;"></div></div>
    </div>
    <div class="math-answers" id="math-answers" style="display:none;"></div>
    <div id="math-feedback" style="text-align:center;min-height:30px;margin-top:14px;font-size:1rem;font-weight:700;"></div>
    <div id="math-start-placeholder" style="text-align:center;padding:60px 20px;">
      <div style="font-size:3rem;margin-bottom:12px;">🧮</div>
      <div style="font-size:1rem;color:var(--text-muted);">Solve arithmetic problems as fast as possible.<br>Difficulty increases every 5 questions!</div>
    </div>
  `;

  function genQuestion() {
    const ops = difficulty <= 2 ? ['+','-'] : difficulty <= 4 ? ['+','-','×'] : ['+','-','×','÷'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, answer, display;
    const max = difficulty <= 2 ? 20 : difficulty <= 4 ? 50 : 99;

    if (op === '+') { a = rnd(1, max); b = rnd(1, max); answer = a + b; display = `${a} + ${b}`; }
    else if (op === '-') { a = rnd(5, max); b = rnd(1, a); answer = a - b; display = `${a} − ${b}`; }
    else if (op === '×') { a = rnd(2, 12); b = rnd(2, 12); answer = a * b; display = `${a} × ${b}`; }
    else { a = rnd(2, 9); b = rnd(2, 9); answer = a * b; display = `${a * b} ÷ ${a}`; }

    // Generate 3 wrong answers
    const wrongs = new Set();
    while (wrongs.size < 3) {
      const w = answer + (Math.random() > 0.5 ? 1 : -1) * rnd(1, Math.max(2, Math.round(answer * 0.25)));
      if (w !== answer && w > 0) wrongs.add(w);
    }
    const choices = [answer, ...wrongs].sort(() => Math.random() - 0.5);
    return { display, answer, choices };
  }

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  window.mathStart = () => {
    qNum = 0; correct = 0; score = 0; difficulty = 1;
    document.getElementById('math-q').textContent = 0;
    document.getElementById('math-correct').textContent = 0;
    document.getElementById('math-score').textContent = 0;
    document.getElementById('math-start-placeholder').style.display = 'none';
    document.getElementById('math-feedback').textContent = '';
    nextMathQ();
  };

  function nextMathQ() {
    clearInterval(questionTimer);
    if (qNum >= maxQ) { endMathGame(); return; }
    qNum++;
    difficulty = Math.ceil(qNum / 5);
    document.getElementById('math-q').textContent = qNum;
    document.getElementById('math-diff-pill').textContent = `Difficulty: ${difficulty}`;

    const { display, answer, choices } = genQuestion();
    currentAnswer = answer;
    timeLeft = Math.max(4, 8 - difficulty);

    document.getElementById('math-q-box').style.display = 'block';
    document.getElementById('math-q-text').textContent = display + ' = ?';
    document.getElementById('math-answers').style.display = 'grid';
    document.getElementById('math-feedback').textContent = '';

    // Render answer buttons
    document.getElementById('math-answers').innerHTML = choices.map(c =>
      `<button class="math-btn" onclick="mathAnswer(${c}, this)">${c}</button>`
    ).join('');

    // Start countdown bar
    const fillEl = document.getElementById('math-timer-fill');
    fillEl.style.width = '100%';
    fillEl.style.background = 'linear-gradient(90deg,var(--primary),var(--secondary))';
    let elapsed = 0;
    const interval = 100;
    questionTimer = setInterval(() => {
      elapsed += interval;
      const pct = Math.max(0, 100 - (elapsed / (timeLeft * 1000)) * 100);
      fillEl.style.width = pct + '%';
      if (pct <= 20) fillEl.style.background = 'linear-gradient(90deg,#F43F5E,#B91C1C)';
      else if (pct <= 50) fillEl.style.background = 'linear-gradient(90deg,#F59E0B,#D97706)';
      if (elapsed >= timeLeft * 1000) {
        clearInterval(questionTimer);
        // Time's up
        document.querySelectorAll('.math-btn').forEach(b => { b.disabled = true; });
        document.querySelectorAll('.math-btn').forEach(b => { if (parseInt(b.textContent) === currentAnswer) b.classList.add('correct'); });
        document.getElementById('math-feedback').innerHTML = '<span style="color:var(--danger)">⏱ Time\'s up!</span>';
        setTimeout(nextMathQ, 1000);
      }
    }, interval);
  }

  window.mathAnswer = (val, btn) => {
    clearInterval(questionTimer);
    document.querySelectorAll('.math-btn').forEach(b => b.disabled = true);
    if (val === currentAnswer) {
      btn.classList.add('correct');
      correct++;
      const bonus = Math.ceil(timeLeft * 2);
      score += 10 + bonus;
      document.getElementById('math-correct').textContent = correct;
      document.getElementById('math-score').textContent = score;
      document.getElementById('math-feedback').innerHTML = `<span style="color:var(--accent)">✓ Correct! +${10+bonus} pts</span>`;
    } else {
      btn.classList.add('wrong');
      document.querySelectorAll('.math-btn').forEach(b => { if (parseInt(b.textContent) === currentAnswer) b.classList.add('correct'); });
      document.getElementById('math-feedback').innerHTML = '<span style="color:var(--danger)">✗ Wrong answer!</span>';
    }
    setTimeout(nextMathQ, 900);
  };

  function endMathGame() {
    const accuracy = Math.round((correct / maxQ) * 100);
    saveGameResult('math', accuracy, { correct, score, maxQ });
    document.getElementById('game-container').innerHTML = `
      <div style="padding:40px 0;">
        <div class="ng-result-panel">
          <div class="ng-result-emoji">${accuracy >= 80 ? '🧮' : accuracy >= 60 ? '🎯' : '💡'}</div>
          <div class="ng-result-title">Math Challenge Done!</div>
          <div class="ng-result-sub">${accuracy >= 80 ? 'Lightning calculator brain!' : accuracy >= 60 ? 'Strong mental agility.' : 'Keep training your speed!'}</div>
          <div class="ng-result-scores">
            <div class="ng-rs"><div class="ng-rs-val" style="color:#F43F5E">${accuracy}%</div><div class="ng-rs-label">Accuracy</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${correct}/${maxQ}</div><div class="ng-rs-label">Correct</div></div>
            <div class="ng-rs"><div class="ng-rs-val">${score}</div><div class="ng-rs-label">Points</div></div>
          </div>
          <div class="ng-result-actions">
            <button class="btn btn-primary" onclick="launchGame('math')"><i class="fas fa-redo"></i> Play Again</button>
            <button class="btn btn-ghost" onclick="showView('view-dashboard')"><i class="fas fa-home"></i> Dashboard</button>
          </div>
        </div>
      </div>`;
    awardXP(Math.round(accuracy / 10) * 6, 'Quick Math Complete!');
  }
}
