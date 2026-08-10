/* ============================================================
   NeuroBalance — Mood Tracker Logic
   ============================================================ */
let selectedMood = null;

document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  renderMoodHistory();
  renderMoodChart();
  renderMoodPie();
  renderWeekSummary();

  document.getElementById('energy-level').addEventListener('input', function() {
    document.getElementById('energy-val').textContent = this.value;
  });

  // Restore today's mood
  const todayMood = Store.get('today_mood');
  if (todayMood) {
    document.querySelector(`.mood-option[data-mood="${todayMood}"]`)?.classList.add('selected');
    selectedMood = todayMood;
  }
});

function selectMood(btn) {
  document.querySelectorAll('.mood-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedMood = btn.dataset.mood;
}

const moodInsights = {
  happy: "You're feeling great today! 🌟 This is a perfect time for deep work and tackling challenging tasks. Harness this positive energy for your recovery goals.",
  calm: "A calm mindset is ideal for mindful activities 🧘 Consider journaling or meditating. Your parasympathetic system is active — great for learning and reflection.",
  motivated: "Motivation is high! ⚡ Channel this energy into your longest focus session today. Set an ambitious goal and track your progress.",
  tired: "Feeling tired suggests your body needs rest 😴 Consider reducing screen time, taking a 20-minute nap, or going to bed earlier tonight. Avoid coffee after 2 PM.",
  stressed: "Stress detected 😤 Try 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s. A short walk without your phone can reduce cortisol by up to 20% in minutes.",
  anxious: "Anxiety often peaks with heavy screen use 😰 Try grounding: name 5 things you see, 4 you hear, 3 you feel. Consider visiting our Emergency Wellness Center."
};

function logMood() {
  if (!selectedMood) { Toast.warning('Please select a mood first!'); return; }
  const note = document.getElementById('mood-note').value;
  const energy = document.getElementById('energy-level').value;
  const entry = {
    mood: selectedMood,
    note,
    energy: parseInt(energy),
    date: new Date().toISOString(),
    dateStr: new Date().toDateString()
  };

  const history = Store.get('mood_history', []);
  const todayIdx = history.findIndex(m => m.dateStr === entry.dateStr);
  if (todayIdx >= 0) history[todayIdx] = entry;
  else history.unshift(entry);
  Store.set('mood_history', history);
  Store.set('today_mood', selectedMood);

  // Show insight
  document.getElementById('mood-insight').innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:10px;">
      <i class="fas fa-robot" style="color:var(--primary);margin-top:2px;font-size:1.1rem;"></i>
      <p style="font-size:0.875rem;line-height:1.7;margin:0;">${moodInsights[selectedMood] || moodInsights.calm}</p>
    </div>
  `;

  Toast.success('Mood logged! +10 XP 😊');
  Gamification.addXP(10);
  document.getElementById('mood-note').value = '';
  renderMoodHistory();
  renderMoodChart();
  renderMoodPie();
  renderWeekSummary();
}

const moodEmojis = { happy: '😊', calm: '😌', motivated: '💪', tired: '😴', stressed: '😤', anxious: '😰' };
const moodColors = { happy: '#F59E0B', calm: '#06B6D4', motivated: '#10B981', tired: '#818CF8', stressed: '#EF4444', anxious: '#F97316' };

function renderMoodHistory() {
  const history = Store.get('mood_history', []).slice(0, 10);
  const container = document.getElementById('mood-history-list');
  if (!history.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem;text-align:center;padding:20px;">No mood entries yet. Log your first mood!</p>';
    return;
  }
  container.innerHTML = history.map(entry => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);">
      <span style="font-size:1.4rem;">${moodEmojis[entry.mood] || '😐'}</span>
      <div style="flex:1;">
        <div style="font-size:0.85rem;font-weight:600;color:var(--text);text-transform:capitalize;">${entry.mood}</div>
        <div style="font-size:0.75rem;color:var(--text-faint);">${new Date(entry.date).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</div>
        ${entry.note ? `<div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;font-style:italic;">"${entry.note.substring(0,60)}${entry.note.length > 60 ? '...' : ''}"</div>` : ''}
      </div>
      <div style="text-align:right;">
        <div style="font-size:0.75rem;color:var(--text-muted);">Energy</div>
        <div style="font-size:0.9rem;font-weight:700;color:var(--warning);">${entry.energy || 5}/10</div>
      </div>
    </div>
  `).join('');
}

function renderMoodChart() {
  const ctx = document.getElementById('mood-chart').getContext('2d');
  const history = Store.get('mood_history', []);
  const moodValues = { happy: 5, calm: 4, motivated: 5, tired: 2, stressed: 2, anxious: 1 };

  const last14 = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toDateString();
    const entry = history.find(h => h.dateStr === d);
    last14.push({ date: d, value: entry ? (moodValues[entry.mood] || 3) : null, energy: entry ? entry.energy : null });
  }

  if (window.moodChart instanceof Chart) window.moodChart.destroy();
  window.moodChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: last14.map((_, i) => { const d = new Date(Date.now() - (13-i)*86400000); return d.toLocaleDateString('en-US',{month:'short',day:'numeric'}); }),
      datasets: [
        {
          label: 'Mood Score',
          data: last14.map(d => d.value),
          borderColor: '#6366F1',
          backgroundColor: 'rgba(99,102,241,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: last14.map(d => d.value ? (d.value >= 4 ? '#10B981' : d.value >= 3 ? '#F59E0B' : '#EF4444') : 'transparent'),
          spanGaps: true
        },
        {
          label: 'Energy Level',
          data: last14.map(d => d.energy),
          borderColor: '#F59E0B',
          backgroundColor: 'rgba(245,158,11,0.05)',
          fill: false,
          tension: 0.4,
          pointRadius: 4,
          spanGaps: true,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#94A3B8' } } },
      scales: {
        x: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { min: 0, max: 6, ticks: { color: '#94A3B8', callback: v => ['','😰','😤','😐','😌','😊'][v] || '' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y2: { position: 'right', min: 0, max: 10, ticks: { color: '#94A3B8' }, grid: { display: false } }
      }
    }
  });
}

function renderMoodPie() {
  const history = Store.get('mood_history', []);
  const counts = { happy: 0, calm: 0, motivated: 0, tired: 0, stressed: 0, anxious: 0 };
  history.forEach(h => { if (counts[h.mood] !== undefined) counts[h.mood]++; });
  const labels = Object.keys(counts).filter(k => counts[k] > 0);
  const data = labels.map(k => counts[k]);

  if (!labels.length) {
    document.getElementById('mood-pie').parentElement.innerHTML = `<div class="chart-card-header"><h3><i class="fas fa-chart-pie" style="color:var(--secondary)"></i> Mood Distribution</h3></div><p style="text-align:center;color:var(--text-muted);padding:20px;">No data yet.</p>`;
    return;
  }

  const ctx = document.getElementById('mood-pie').getContext('2d');
  if (window.moodPie instanceof Chart) window.moodPie.destroy();
  window.moodPie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)),
      datasets: [{ data, backgroundColor: labels.map(l => moodColors[l]), borderWidth: 0 }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom', labels: { color: '#94A3B8', padding: 12, font: { size: 11 } } } },
      cutout: '65%'
    }
  });
}

function renderWeekSummary() {
  const history = Store.get('mood_history', []);
  const container = document.getElementById('week-mood-summary');
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const today = new Date();

  container.innerHTML = Array.from({length: 7}, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    const entry = history.find(h => h.dateStr === d.toDateString());
    const isToday = i === 6;
    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
        <span style="font-size:1.4rem;">${entry ? moodEmojis[entry.mood] : '⬜'}</span>
        <span style="font-size:0.7rem;color:${isToday ? 'var(--primary-light)' : 'var(--text-faint)'};">${days[d.getDay()]}</span>
      </div>`;
  }).join('');
}
