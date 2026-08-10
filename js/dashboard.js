/* ============================================================
   NeuroBalance — Dashboard Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;

  const user = Auth.getUser();
  const g = Gamification.getProfile();

  // Topbar date
  document.getElementById('topbar-date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // Daily quote
  document.getElementById('daily-quote').textContent = '"' + getDailyQuote() + '"';

  // Avatars
  ['sb-avatar', 'topbar-avatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = (user.name || user.email || 'U')[0].toUpperCase();
  });

  // Streak
  document.getElementById('streak-num').textContent = g.streak || 0;
  const dotContainer = document.getElementById('streak-dots');
  for (let i = 0; i < 7; i++) {
    const d = document.createElement('div');
    d.style.cssText = `width:10px;height:10px;border-radius:50%;background:${i < (g.streak % 7) ? '#F97316' : 'var(--bg-3)'}`;
    dotContainer.appendChild(d);
  }

  // Stats from storage
  const analytics = Store.get('analytics', generateDefaultAnalytics());
  document.getElementById('sc-screen').textContent = analytics.todayScreen || '5.2h';
  document.getElementById('sc-wellness').textContent = analytics.wellnessScore || 72;
  document.getElementById('sc-focus').textContent = analytics.focusScore || 85;
  document.getElementById('sc-sleep').textContent = analytics.sleepHours ? analytics.sleepHours + 'h' : '7.5h';

  // Screen time chart
  initScreenChart(analytics);

  // App usage pie
  initAppChart();

  // Progress rings
  renderRings(analytics);

  // Missions
  renderMissions();

  // Badges
  renderBadges(g);

  // XP display
  renderXP(g);

  // Heatmap
  renderHeatmap();

  // Mood buttons
  const savedMood = Store.get('today_mood');
  if (savedMood) {
    document.querySelector(`.mood-btn[data-mood="${savedMood}"]`)?.classList.add('selected');
  }
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const mood = btn.dataset.mood;
      Store.set('today_mood', mood);
      // Log to mood history
      const moodHistory = Store.get('mood_history', []);
      const today = new Date().toDateString();
      const existing = moodHistory.findIndex(m => m.date === today);
      if (existing >= 0) moodHistory[existing].mood = mood;
      else moodHistory.push({ date: today, mood });
      Store.set('mood_history', moodHistory);
      Toast.success(`Mood logged: ${mood} 😊`);
      Gamification.addXP(10);
    });
  });

  // NeuroBot
  initNeuroBot();
});

function generateDefaultAnalytics() {
  return {
    todayScreen: '5.2h',
    wellnessScore: 72,
    focusScore: 85,
    sleepHours: 7.5,
    recoveryScore: 68,
    stressScore: 35,
    weeklyScreen: [7.5, 6.8, 7.2, 5.9, 5.2, 4.8, 5.2],
    weeklyWellness: [60, 62, 65, 68, 70, 72, 74]
  };
}

function initScreenChart(analytics) {
  const ctx = document.getElementById('screenChart').getContext('2d');
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = analytics.weeklyScreen || [7.5, 6.8, 7.2, 5.9, 5.2, 4.8, 5.2];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Screen Time (h)',
          data,
          borderColor: '#6366F1',
          backgroundColor: 'rgba(99,102,241,0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#6366F1',
          pointRadius: 5,
          pointHoverRadius: 7
        },
        {
          label: 'Wellness Score',
          data: analytics.weeklyWellness || [60, 62, 65, 68, 70, 72, 74],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16,185,129,0.05)',
          fill: false,
          tension: 0.4,
          pointBackgroundColor: '#10B981',
          pointRadius: 4,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { labels: { color: '#94A3B8', font: { size: 12 } } } },
      scales: {
        x: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#94A3B8', callback: v => v + 'h' }, grid: { color: 'rgba(255,255,255,0.05)' }, title: { display: true, text: 'Hours', color: '#94A3B8' } },
        y2: { position: 'right', ticks: { color: '#94A3B8' }, grid: { display: false }, title: { display: true, text: 'Score', color: '#94A3B8' } }
      }
    }
  });
}

function initAppChart() {
  const ctx = document.getElementById('appChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Social Media', 'Gaming', 'Productivity', 'Entertainment', 'Other'],
      datasets: [{
        data: [35, 20, 18, 15, 12],
        backgroundColor: ['#6366F1', '#EF4444', '#10B981', '#F59E0B', '#06B6D4'],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#94A3B8', font: { size: 11 }, padding: 12 } }
      },
      cutout: '65%'
    }
  });
}

function renderRings(analytics) {
  const container = document.getElementById('ring-group');
  const rings = [
    { label: 'Wellness', value: analytics.wellnessScore || 72, color: '#6366F1' },
    { label: 'Recovery', value: analytics.recoveryScore || 68, color: '#06B6D4' },
    { label: 'Focus', value: analytics.focusScore || 85, color: '#10B981' },
    { label: 'Low Stress', value: 100 - (analytics.stressScore || 35), color: '#F59E0B' }
  ];
  container.innerHTML = rings.map(r => `
    <div class="ring-item">
      <div class="progress-ring">
        <svg width="72" height="72" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.91" fill="none" stroke="var(--bg-3)" stroke-width="3"/>
          <circle cx="18" cy="18" r="15.91" fill="none" stroke="${r.color}" stroke-width="3"
            stroke-dasharray="${r.value} ${100 - r.value}" stroke-dashoffset="25" stroke-linecap="round"
            style="transition:stroke-dasharray 1s ease;"/>
        </svg>
        <span class="progress-ring-value" style="font-size:0.85rem;">${r.value}</span>
      </div>
      <span class="ring-label">${r.label}</span>
    </div>
  `).join('');
}

const defaultMissions = [
  { id: 1, text: 'No phone for 1 hour after waking up', xp: 50 },
  { id: 2, text: 'Complete a 25-min focus session', xp: 40 },
  { id: 3, text: 'Log your mood today', xp: 10 },
  { id: 4, text: 'Drink 8 glasses of water', xp: 20 },
  { id: 5, text: 'Read for 20 minutes (no screens)', xp: 30 }
];

function renderMissions() {
  const container = document.getElementById('missions-list');
  const completedMissions = Store.get('completed_missions_' + new Date().toDateString(), []);
  let doneCount = completedMissions.length;

  function updateProgress() {
    doneCount = document.querySelectorAll('.mission-check.done').length;
    document.getElementById('mission-progress').textContent = `${doneCount}/${defaultMissions.length} done`;
  }

  container.innerHTML = defaultMissions.map(m => `
    <div class="mission-item" id="mission-${m.id}">
      <div class="mission-check ${completedMissions.includes(m.id) ? 'done' : ''}" data-id="${m.id}">
        ${completedMissions.includes(m.id) ? '<i class="fas fa-check"></i>' : ''}
      </div>
      <span class="mission-text ${completedMissions.includes(m.id) ? 'done' : ''}">${m.text}</span>
      <span class="mission-xp">+${m.xp} XP</span>
    </div>
  `).join('');
  updateProgress();

  container.querySelectorAll('.mission-check').forEach(check => {
    check.addEventListener('click', () => {
      if (check.classList.contains('done')) return;
      const id = parseInt(check.dataset.id);
      const mission = defaultMissions.find(m => m.id === id);
      check.classList.add('done');
      check.innerHTML = '<i class="fas fa-check"></i>';
      const textEl = check.nextElementSibling;
      if (textEl) textEl.classList.add('done');
      const completed = Store.get('completed_missions_' + new Date().toDateString(), []);
      completed.push(id);
      Store.set('completed_missions_' + new Date().toDateString(), completed);
      if (mission) Gamification.addXP(mission.xp);
      updateProgress();
    });
  });
}

function renderBadges(g) {
  const container = document.getElementById('badge-grid');
  const allBadges = [
    { id: 'focus_master', name: 'Focus Master', icon: '🎯' },
    { id: 'detox_hero', name: 'Detox Hero', icon: '🦸' },
    { id: 'productivity', name: 'Productivity Champ', icon: '🏆' },
    { id: 'mind_guardian', name: 'Mind Guardian', icon: '🧠' },
    { id: 'recovery_expert', name: 'Recovery Expert', icon: '⭐' }
  ];
  container.innerHTML = allBadges.map(b => `
    <div class="badge-item ${g.badges.includes(b.id) ? 'earned' : ''}">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.name}</div>
    </div>
  `).join('');
}

function renderXP(g) {
  const container = document.getElementById('xp-level-display');
  const xpForNext = g.level * 500;
  const xpProgress = g.xp % 500;
  const pct = Math.round((xpProgress / 500) * 100);
  container.innerHTML = `
    <div style="font-size:3rem;font-weight:900;color:var(--text);">${g.level}</div>
    <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">Current Level</div>
    <div style="background:var(--bg-3);border-radius:50px;height:8px;overflow:hidden;margin-bottom:8px;">
      <div style="width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--secondary));height:100%;border-radius:50px;transition:width 1s ease;"></div>
    </div>
    <div style="font-size:0.78rem;color:var(--text-muted);">${xpProgress} / 500 XP to Level ${g.level + 1}</div>
    <div style="font-size:0.85rem;font-weight:700;color:var(--warning);margin-top:8px;">Total: ${g.xp} XP</div>
  `;
}

function renderHeatmap() {
  const container = document.getElementById('heatmap');
  for (let i = 29; i >= 0; i--) {
    const d = document.createElement('div');
    const intensity = Math.random();
    const colors = ['#1E293B', 'rgba(99,102,241,0.2)', 'rgba(99,102,241,0.5)', 'rgba(99,102,241,0.8)', '#6366F1'];
    const ci = Math.floor(intensity * colors.length);
    d.style.cssText = `width:20px;height:20px;border-radius:3px;background:${colors[ci]};transition:transform 0.2s;cursor:default;`;
    d.title = `Day -${i}: ${Math.round(intensity * 100)}% activity`;
    d.addEventListener('mouseenter', () => d.style.transform = 'scale(1.3)');
    d.addEventListener('mouseleave', () => d.style.transform = 'scale(1)');
    container.appendChild(d);
  }
}

// ─── NeuroBot ─────────────────────────────────────────────────
function initNeuroBot() {
  const fab = document.getElementById('neurobot-fab');
  const panel = document.getElementById('neurobot-panel');
  const input = document.getElementById('bot-input');
  const sendBtn = document.getElementById('bot-send');
  const messages = document.getElementById('bot-messages');

  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (panel.classList.contains('open') && messages.children.length === 0) {
      addBotMessage("Hi! I'm NeuroBot 🤖 Your AI wellness coach. How are you feeling today? I can help with recovery tips, focus techniques, or just a bit of motivation!");
    }
  });

  sendBtn.addEventListener('click', sendBotMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendBotMessage(); });

  function sendBotMessage() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    showTyping();
    setTimeout(() => {
      hideTyping();
      addBotMessage(getBotResponse(text));
    }, 1200 + Math.random() * 800);
  }
}

function addBotMessage(text) {
  const el = document.createElement('div');
  el.className = 'bot-msg';
  el.innerHTML = `<div class="bot-msg-avatar"><i class="fas fa-robot" style="font-size:0.65rem"></i></div><div class="bot-bubble">${text}</div>`;
  document.getElementById('bot-messages').appendChild(el);
  scrollBotToBottom();
}

function addUserMessage(text) {
  const el = document.createElement('div');
  el.className = 'bot-msg user';
  el.innerHTML = `<div class="bot-bubble">${text}</div>`;
  document.getElementById('bot-messages').appendChild(el);
  scrollBotToBottom();
}

let typingEl = null;
function showTyping() {
  typingEl = document.createElement('div');
  typingEl.className = 'bot-msg';
  typingEl.innerHTML = `<div class="bot-msg-avatar"><i class="fas fa-robot" style="font-size:0.65rem"></i></div><div class="bot-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  document.getElementById('bot-messages').appendChild(typingEl);
  scrollBotToBottom();
}
function hideTyping() { typingEl?.remove(); }
function scrollBotToBottom() {
  const m = document.getElementById('bot-messages');
  m.scrollTop = m.scrollHeight;
}

const botResponses = {
  focus: ["Try the Pomodoro technique: 25 min of deep work, then 5 min break. Your brain loves this rhythm! 🎯", "For deep focus, eliminate all phone notifications and work in 90-minute blocks. Use the Focus Mode page! 💪"],
  sleep: ["Put your phone in another room 1 hour before bed. The blue light disrupts melatonin production. 😴", "A consistent sleep schedule — same time every night — is the single biggest sleep improvement you can make! 🌙"],
  social: ["Try a 24-hour social media fast this weekend. You'll be amazed how much time and energy you reclaim! 📵", "Unfollow accounts that make you feel worse about yourself. Your feed should inspire you, not drain you. ✂️"],
  anxiety: ["When you feel screen anxiety, try 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s. Works instantly! 🌬️", "Anxiety without your phone is actually your brain recovering. Sit with it for 5 minutes — it passes! 🧘"],
  stress: ["Take a 5-minute walk outside without your phone. Nature + movement is the most powerful stress reset! 🌿", "Try box breathing: 4 counts in, 4 hold, 4 out, 4 hold. It activates your parasympathetic nervous system instantly. ✨"],
  motivation: ["You're doing amazing by being here. Every day you work on this is a day you're investing in your best self! 🚀", "Remember: the hardest part of any habit is starting. You've already started. Keep going! 🔥"],
  default: [
    "Great question! The key to digital wellness is awareness first, then action. What specific area would you like to work on? 🌟",
    "I'm analyzing your patterns... Based on your usage, I'd recommend starting with a morning screen-free hour. Try it tomorrow! ☀️",
    "You're making progress every day, even when it doesn't feel like it. What's your biggest challenge right now? 💬",
    "For your recovery journey, consistency beats perfection. One small step today is better than a big leap tomorrow. 👣",
    "Your brain is incredibly adaptable. Give it 21 days of new habits and it will rewire itself. You've got this! 🧠"
  ]
};

function getBotResponse(input) {
  const text = input.toLowerCase();
  if (text.includes('focus') || text.includes('work') || text.includes('study') || text.includes('concentrate')) return botResponses.focus[Math.floor(Math.random() * botResponses.focus.length)];
  if (text.includes('sleep') || text.includes('tired') || text.includes('insomnia')) return botResponses.sleep[Math.floor(Math.random() * botResponses.sleep.length)];
  if (text.includes('social') || text.includes('instagram') || text.includes('twitter') || text.includes('tiktok')) return botResponses.social[Math.floor(Math.random() * botResponses.social.length)];
  if (text.includes('anxiety') || text.includes('anxious') || text.includes('worry') || text.includes('nervous')) return botResponses.anxiety[Math.floor(Math.random() * botResponses.anxiety.length)];
  if (text.includes('stress') || text.includes('overwhelm') || text.includes('pressure')) return botResponses.stress[Math.floor(Math.random() * botResponses.stress.length)];
  if (text.includes('motivat') || text.includes('give up') || text.includes('hard') || text.includes('cant') || text.includes("can't")) return botResponses.motivation[Math.floor(Math.random() * botResponses.motivation.length)];
  return botResponses.default[Math.floor(Math.random() * botResponses.default.length)];
}
