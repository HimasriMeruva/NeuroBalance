/* ============================================================
   NeuroBalance — Reports Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  loadReport('weekly');
});

let currentReportChart = null;
let currentHabitChart = null;

function loadReport(type) {
  document.getElementById('btn-weekly').className = type === 'weekly' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
  document.getElementById('btn-monthly').className = type === 'monthly' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';

  const now = new Date();
  const days = type === 'weekly' ? 7 : 30;
  const start = new Date(now - days * 86400000);
  document.getElementById('report-period').textContent =
    `${start.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${now.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;

  renderScoreCards(type);
  renderReportChart(type);
  renderHabitChart(type);
  renderHighlights(type);
  renderAIRecommendations();
}

function renderScoreCards(type) {
  const cards = [
    { label: 'Avg Screen Time', value: type === 'weekly' ? '5.4h' : '5.8h', change: '↓ 0.8h', pos: true, icon: 'fas fa-clock', c: 'primary' },
    { label: 'Wellness Score', value: type === 'weekly' ? '72' : '69', change: '↑ 8 pts', pos: true, icon: 'fas fa-heart', c: 'secondary' },
    { label: 'Missions Done', value: type === 'weekly' ? '18/35' : '64/150', change: '51% rate', pos: true, icon: 'fas fa-tasks', c: 'accent' },
    { label: 'Sleep Quality', value: type === 'weekly' ? '78' : '75', change: '↑ 5 pts', pos: true, icon: 'fas fa-moon', c: 'warning' }
  ];
  document.getElementById('report-score-cards').innerHTML = cards.map(c => `
    <div class="stat-card-dash c-${c.c}">
      <div class="sc-header"><div class="sc-icon c-${c.c}"><i class="${c.icon}"></i></div><span class="sc-trend ${c.pos ? 'up' : 'down'}" style="font-size:0.75rem;">${c.change}</span></div>
      <div class="sc-value">${c.value}</div>
      <div class="sc-label">${c.label}</div>
    </div>
  `).join('');
}

function renderReportChart(type) {
  const days = type === 'weekly' ? 7 : 30;
  const labels = Array.from({length: days}, (_, i) => {
    const d = new Date(Date.now() - (days - 1 - i) * 86400000);
    return days <= 7 ? d.toLocaleDateString('en-US',{weekday:'short'}) : d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
  });

  const screenData = Array.from({length: days}, (_, i) => parseFloat((7 - i * 0.1 + (Math.random() - 0.5) * 1.5).toFixed(1)));
  const recoveryData = Array.from({length: days}, (_, i) => Math.round(50 + i * 0.7 + (Math.random() - 0.5) * 10));

  if (currentReportChart) currentReportChart.destroy();
  const ctx = document.getElementById('report-chart').getContext('2d');
  currentReportChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Screen Time (h)', data: screenData, borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.08)', fill: true, tension: 0.4, yAxisID: 'y' },
        { label: 'Recovery Score', data: recoveryData, borderColor: '#10B981', fill: false, tension: 0.4, yAxisID: 'y2', borderWidth: 2.5 }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { labels: { color: '#94A3B8' } } },
      scales: {
        x: { ticks: { color: '#94A3B8', maxTicksLimit: 8 }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { ticks: { color: '#94A3B8', callback: v => v + 'h' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y2: { position: 'right', ticks: { color: '#94A3B8' }, grid: { display: false } }
      }
    }
  });
}

function renderHabitChart(type) {
  const days = type === 'weekly' ? 7 : 30;
  const habits = ['No Morning Phone', 'Reading', 'Exercise', 'Meditation', 'Water', 'No Late Screen'];
  const completion = habits.map(() => Math.round(30 + Math.random() * 60));

  if (currentHabitChart) currentHabitChart.destroy();
  const ctx = document.getElementById('habit-chart').getContext('2d');
  currentHabitChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: habits,
      datasets: [{ label: '% Completion', data: completion, backgroundColor: completion.map(v => v > 70 ? 'rgba(16,185,129,0.7)' : v > 50 ? 'rgba(245,158,11,0.7)' : 'rgba(239,68,68,0.7)'), borderRadius: 6 }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#94A3B8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { min: 0, max: 100, ticks: { color: '#94A3B8', callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.04)' } }
      }
    }
  });
}

function renderHighlights(type) {
  const highlights = [
    { icon: '🔥', text: 'Best streak: 7 consecutive days', color: '#F97316' },
    { icon: '📉', text: 'Screen time reduced by 18% vs last week', color: '#10B981' },
    { icon: '🎯', text: '12 focus sessions completed this week', color: '#6366F1' },
    { icon: '😊', text: '5/7 days with positive mood logged', color: '#F59E0B' },
    { icon: '📚', text: '6 journal entries written', color: '#06B6D4' },
    { icon: '🏆', text: 'Productivity Champion badge unlocked!', color: '#FBBF24' }
  ];
  document.getElementById('report-highlights').innerHTML = highlights.map(h => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);">
      <span style="font-size:1.3rem;">${h.icon}</span>
      <span style="font-size:0.85rem;color:var(--text-muted);">${h.text}</span>
    </div>
  `).join('');
}

const aiRecs = [
  { icon: '📱', text: 'Reduce social media to under 1.5h daily. Your mood scores are 40% higher on low-usage days.' },
  { icon: '🌙', text: 'Set phone to grayscale after 8 PM. This reduces evening scrolling urges by up to 35%.' },
  { icon: '🎯', text: 'Increase focus sessions from 12 to 15 per week to hit your productivity target.' },
  { icon: '💧', text: 'Water intake tracking shows 3 missed days. Hydration directly supports cognitive performance.' },
  { icon: '🧘', text: 'Adding a 5-minute morning meditation would complement your current routine perfectly.' }
];

function renderAIRecommendations() {
  document.getElementById('ai-recommendations').innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:10px;background:rgba(99,102,241,0.08);border-radius:var(--radius-sm);">
      <i class="fas fa-robot" style="color:var(--primary);"></i>
      <small style="color:var(--text-muted);">Based on your patterns from the last 7 days</small>
    </div>
    ${aiRecs.map(r => `
      <div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);">
        <span style="font-size:1.1rem;">${r.icon}</span>
        <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.6;margin:0;">${r.text}</p>
      </div>
    `).join('')}
  `;
}

function downloadReport() {
  const user = Auth.getUser();
  const g = Gamification.getProfile();
  const content = `
NeuroBalance Wellness Report
============================
Generated: ${new Date().toLocaleString()}
User: ${user?.name || 'User'}
Level: ${g.level} | XP: ${g.xp} | Streak: ${g.streak} days

WEEKLY SUMMARY
--------------
Avg Daily Screen Time: 5.4 hours (↓ 0.8h from last week)
Wellness Score: 72/100 (↑ 8 pts)
Focus Sessions: 12 completed
Mood: Positive 5/7 days
Sleep Avg: 7.5 hours
Missions Completed: 18/35 (51%)

BADGES EARNED
-------------
${g.badges.join(', ') || 'No badges yet'}

AI RECOMMENDATIONS
------------------
1. Reduce social media to under 1.5h daily
2. Set phone to grayscale after 8 PM
3. Increase focus sessions to 15/week
4. Track water intake consistently
5. Add morning meditation routine

Keep up the great work! Your recovery journey is progressing.
  `.trim();

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `neurobalance-report-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  Toast.success('Report downloaded! 📊');
}
