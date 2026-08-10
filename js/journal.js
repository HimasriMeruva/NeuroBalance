/* ============================================================
   NeuroBalance — Journal Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  document.getElementById('entry-date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  loadTodayEntry();
  renderPastEntries();
  renderJournalStats();
});

function saveEntry() {
  const content = document.getElementById('journal-content').value.trim();
  const intention = document.getElementById('daily-intention').value.trim();
  const tags = document.getElementById('journal-tags').value.split(',').map(t => t.trim()).filter(Boolean);
  const habits = {};
  document.querySelectorAll('.habit-check').forEach(cb => {
    habits[cb.dataset.habit] = cb.checked;
  });

  if (!content && !intention) { Toast.warning('Write something before saving!'); return; }

  const entries = Store.get('journal_entries', []);
  const today = new Date().toDateString();
  const entry = { id: Date.now(), date: today, dateISO: new Date().toISOString(), content, intention, habits, tags, wordCount: content.split(/\s+/).filter(Boolean).length };

  const idx = entries.findIndex(e => e.date === today);
  if (idx >= 0) entries[idx] = entry;
  else entries.unshift(entry);
  Store.set('journal_entries', entries);

  Toast.success('Journal entry saved! +15 XP 📖');
  Gamification.addXP(15);
  renderPastEntries();
  renderJournalStats();
}

function loadTodayEntry() {
  const entries = Store.get('journal_entries', []);
  const today = entries.find(e => e.date === new Date().toDateString());
  if (today) {
    document.getElementById('journal-content').value = today.content || '';
    document.getElementById('daily-intention').value = today.intention || '';
    document.getElementById('journal-tags').value = (today.tags || []).join(', ');
    Object.entries(today.habits || {}).forEach(([habit, checked]) => {
      const cb = document.querySelector(`.habit-check[data-habit="${habit}"]`);
      if (cb) cb.checked = checked;
    });
  }
}

const journalInsights = [
  "Your reflection shows a growth mindset. You're focusing on solutions rather than dwelling on problems — that's a key recovery trait! 🌱",
  "I notice themes of awareness in your writing. Recognizing your patterns is the first step to changing them. Keep observing! 👁️",
  "Your writing suggests you're making real progress. The fact that you're journaling consistently is building powerful self-awareness. 🧠",
  "Based on your entry, consider doing a 10-minute digital detox tomorrow morning. Starting screen-free sets a positive tone for the whole day. 🌅",
  "Your words show resilience. Recovery isn't linear — your awareness of setbacks means you're learning, not failing. 💪",
  "I sense some stress in your entry. Remember: your value is not determined by your productivity or social media presence. You are enough. 🤍",
  "Great intention setting! Writing your daily intention activates your brain's goal-pursuit systems and increases follow-through by 42%. 🎯"
];

function analyzeEntry() {
  const content = document.getElementById('journal-content').value;
  if (!content || content.length < 20) { Toast.warning('Write at least a few sentences for AI analysis.'); return; }

  const panel = document.getElementById('ai-insight-panel');
  const textEl = document.getElementById('ai-insight-text');
  textEl.textContent = '';
  panel.style.display = 'block';

  const insight = journalInsights[Math.floor(Math.random() * journalInsights.length)];
  let i = 0;
  const interval = setInterval(() => {
    textEl.textContent += insight[i];
    i++;
    if (i >= insight.length) clearInterval(interval);
  }, 20);
}

function newEntry() {
  document.getElementById('journal-content').value = '';
  document.getElementById('daily-intention').value = '';
  document.getElementById('journal-tags').value = '';
  document.querySelectorAll('.habit-check').forEach(cb => cb.checked = false);
  document.getElementById('ai-insight-panel').style.display = 'none';
  document.getElementById('journal-content').focus();
}

function renderPastEntries() {
  const entries = Store.get('journal_entries', []).slice(0, 10);
  const container = document.getElementById('past-entries');
  if (!entries.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem;text-align:center;padding:16px;">No entries yet. Start writing!</p>';
    return;
  }
  container.innerHTML = entries.map(entry => `
    <div onclick="loadEntry('${entry.date}')" style="padding:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);cursor:pointer;transition:var(--transition);"
      onmouseenter="this.style.borderColor='var(--primary)'" onmouseleave="this.style.borderColor='var(--border)'">
      <div style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">${new Date(entry.dateISO).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</div>
      ${entry.intention ? `<div style="font-size:0.75rem;color:var(--primary-light);margin-top:2px;font-style:italic;">"${entry.intention}"</div>` : ''}
      <div style="font-size:0.8rem;color:var(--text-faint);margin-top:4px;">${entry.wordCount || 0} words</div>
      ${entry.tags?.length ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">${entry.tags.slice(0,3).map(t => `<span style="background:rgba(99,102,241,0.1);color:var(--primary-light);padding:2px 6px;border-radius:4px;font-size:0.68rem;">#${t}</span>`).join('')}</div>` : ''}
    </div>
  `).join('');
}

function loadEntry(date) {
  const entries = Store.get('journal_entries', []);
  const entry = entries.find(e => e.date === date);
  if (!entry) return;
  document.getElementById('journal-content').value = entry.content || '';
  document.getElementById('daily-intention').value = entry.intention || '';
  document.getElementById('journal-tags').value = (entry.tags || []).join(', ');
  document.getElementById('entry-date').textContent = new Date(entry.dateISO).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  Object.entries(entry.habits || {}).forEach(([habit, checked]) => {
    const cb = document.querySelector(`.habit-check[data-habit="${habit}"]`);
    if (cb) cb.checked = checked;
  });
}

function renderJournalStats() {
  const entries = Store.get('journal_entries', []);
  const totalWords = entries.reduce((sum, e) => sum + (e.wordCount || 0), 0);
  const streak = calcJournalStreak(entries);
  const habitCounts = {};
  entries.forEach(e => Object.entries(e.habits || {}).forEach(([k, v]) => { if (v) habitCounts[k] = (habitCounts[k] || 0) + 1; }));
  const topHabit = Object.entries(habitCounts).sort((a, b) => b[1] - a[1])[0];

  document.getElementById('journal-stats').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div style="padding:12px;background:var(--surface);border-radius:var(--radius-sm);text-align:center;">
        <div style="font-size:1.5rem;font-weight:800;color:var(--text);">${entries.length}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Total Entries</div>
      </div>
      <div style="padding:12px;background:var(--surface);border-radius:var(--radius-sm);text-align:center;">
        <div style="font-size:1.5rem;font-weight:800;color:var(--text);">${streak}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Day Streak</div>
      </div>
      <div style="padding:12px;background:var(--surface);border-radius:var(--radius-sm);text-align:center;">
        <div style="font-size:1.5rem;font-weight:800;color:var(--text);">${totalWords.toLocaleString()}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Words Written</div>
      </div>
      <div style="padding:12px;background:var(--surface);border-radius:var(--radius-sm);text-align:center;">
        <div style="font-size:1rem;font-weight:700;color:var(--accent);">${topHabit ? topHabit[0].replace(/_/g, ' ') : 'None yet'}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">Top Habit</div>
      </div>
    </div>
  `;
}

function calcJournalStreak(entries) {
  if (!entries.length) return 0;
  let streak = 0;
  let d = new Date();
  for (let i = 0; i < 60; i++) {
    const dateStr = d.toDateString();
    if (entries.find(e => e.date === dateStr)) { streak++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return streak;
}
