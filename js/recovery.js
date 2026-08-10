/* ============================================================
   NeuroBalance — Recovery Plan Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  renderProgressCards();
  renderDailyMissions();
  renderWeeklyChallenges();
  renderDetoxPlans();
  renderActivities();
  render21DayProgram();
  loadBedtime();
});

function renderProgressCards() {
  const g = Gamification.getProfile();
  const completedDays = Store.get('recovery_days', 0);
  const missionsToday = Store.get('completed_missions_' + new Date().toDateString(), []).length;
  const container = document.getElementById('recovery-progress-cards');
  container.innerHTML = `
    <div class="stat-card-dash c-primary"><div class="sc-header"><div class="sc-icon c-primary"><i class="fas fa-calendar-check"></i></div></div><div class="sc-value">${completedDays}</div><div class="sc-label">Days Completed</div></div>
    <div class="stat-card-dash c-secondary"><div class="sc-header"><div class="sc-icon c-secondary"><i class="fas fa-fire"></i></div></div><div class="sc-value">${g.streak}</div><div class="sc-label">Current Streak</div></div>
    <div class="stat-card-dash c-accent"><div class="sc-header"><div class="sc-icon c-accent"><i class="fas fa-tasks"></i></div></div><div class="sc-value">${missionsToday}/5</div><div class="sc-label">Today's Missions</div></div>
    <div class="stat-card-dash c-warning"><div class="sc-header"><div class="sc-icon c-warning"><i class="fas fa-star"></i></div></div><div class="sc-value">${g.xp}</div><div class="sc-label">Total XP</div></div>
  `;
}

const allDailyMissions = [
  { id: 'm1', text: '🌅 No phone for the first hour after waking up', xp: 50, category: 'morning' },
  { id: 'm2', text: '📵 Phone-free meals (all 3 meals)', xp: 30, category: 'mindful' },
  { id: 'm3', text: '📚 Read a physical book for 20 minutes', xp: 25, category: 'habit' },
  { id: 'm4', text: '🧘 5-minute mindfulness meditation', xp: 20, category: 'wellness' },
  { id: 'm5', text: '🚶 15-minute outdoor walk without earphones', xp: 35, category: 'physical' },
  { id: 'm6', text: '✍️ Write in your journal today', xp: 15, category: 'reflection' },
  { id: 'm7', text: '🌙 No screens after 10 PM', xp: 50, category: 'evening' },
  { id: 'm8', text: '💧 Drink 8 glasses of water', xp: 15, category: 'health' },
  { id: 'm9', text: '📵 1-hour social media detox during lunch', xp: 30, category: 'detox' },
  { id: 'm10', text: '🎯 Complete a 25-min Pomodoro focus session', xp: 40, category: 'focus' }
];

function renderDailyMissions() {
  const completedKey = 'completed_missions_v2_' + new Date().toDateString();
  const completed = Store.get(completedKey, []);
  const todaysMissions = allDailyMissions.slice(0, 5);
  const container = document.getElementById('daily-missions');
  let doneCount = completed.length;

  document.getElementById('daily-progress-text').textContent = `${doneCount}/5 completed`;

  container.innerHTML = todaysMissions.map(m => `
    <div class="mission-item" style="display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border);">
      <div class="mission-check ${completed.includes(m.id) ? 'done' : ''}" data-id="${m.id}" style="cursor:pointer;width:26px;height:26px;border:2px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:var(--transition);">
        ${completed.includes(m.id) ? '<i class="fas fa-check" style="color:#fff;font-size:0.7rem;"></i>' : ''}
      </div>
      <div style="flex:1;">
        <div style="font-size:0.9rem;color:var(--text-muted);${completed.includes(m.id) ? 'text-decoration:line-through;opacity:0.5;' : ''}">${m.text}</div>
        <div style="font-size:0.72rem;color:var(--text-faint);margin-top:2px;text-transform:capitalize;">${m.category}</div>
      </div>
      <span style="font-size:0.75rem;font-weight:700;color:var(--warning);background:rgba(245,158,11,0.1);padding:3px 8px;border-radius:50px;">+${m.xp} XP</span>
    </div>
  `).join('');

  // Progress bar
  const pct = (doneCount / 5) * 100;
  container.insertAdjacentHTML('beforebegin', `
    <div style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">
        <span>Today's Progress</span><span>${Math.round(pct)}%</span>
      </div>
      <div style="background:var(--bg-3);border-radius:50px;height:8px;overflow:hidden;">
        <div style="width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--secondary));height:100%;border-radius:50px;transition:width 0.5s ease;"></div>
      </div>
    </div>
  `);

  container.querySelectorAll('.mission-check:not(.done)').forEach(check => {
    check.style.cssText += 'cursor:pointer;';
    check.addEventListener('click', () => {
      const id = check.dataset.id;
      const mission = allDailyMissions.find(m => m.id === id);
      check.classList.add('done');
      check.style.background = 'var(--accent)';
      check.style.borderColor = 'var(--accent)';
      check.innerHTML = '<i class="fas fa-check" style="color:#fff;font-size:0.7rem;"></i>';
      const textEl = check.nextElementSibling?.querySelector('div');
      if (textEl) { textEl.style.textDecoration = 'line-through'; textEl.style.opacity = '0.5'; }
      const completedArr = Store.get(completedKey, []);
      completedArr.push(id);
      Store.set(completedKey, completedArr);
      doneCount++;
      document.getElementById('daily-progress-text').textContent = `${doneCount}/5 completed`;
      if (mission) Gamification.addXP(mission.xp);
      if (doneCount === 5) {
        Toast.success('🎉 All missions complete! +100 bonus XP!');
        Gamification.addXP(100);
        const days = Store.get('recovery_days', 0) + 1;
        Store.set('recovery_days', days);
      }
    });
  });
}

const weeklyChallenges = [
  { icon: '📵', title: '24-Hour Phone Fast', desc: 'Go one full day without social media apps', difficulty: 'Hard', points: 500 },
  { icon: '📚', title: '7-Day Reading Streak', desc: 'Read physical books for 7 consecutive days', difficulty: 'Medium', points: 300 },
  { icon: '🌅', title: 'Morning Ritual Week', desc: 'Start every day phone-free for 7 days', difficulty: 'Medium', points: 350 },
  { icon: '🏃', title: 'Move Every Day', desc: 'Exercise for 20 min daily for a week', difficulty: 'Easy', points: 200 }
];

function renderWeeklyChallenges() {
  const container = document.getElementById('weekly-challenges');
  const diffColors = { Easy: '#10B981', Medium: '#F59E0B', Hard: '#EF4444' };
  container.innerHTML = weeklyChallenges.map(c => `
    <div class="glass" style="padding:20px;border-radius:var(--radius);transition:var(--transition);" onmouseenter="this.style.borderColor='var(--primary)'" onmouseleave="this.style.borderColor='var(--glass-border)'">
      <div style="font-size:2rem;margin-bottom:10px;">${c.icon}</div>
      <h4 style="color:var(--text);margin-bottom:6px;">${c.title}</h4>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">${c.desc}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:0.75rem;color:${diffColors[c.difficulty]};font-weight:700;">${c.difficulty}</span>
        <span style="font-size:0.8rem;color:var(--warning);font-weight:700;">${c.points} XP</span>
      </div>
      <button class="btn btn-primary btn-sm w-full" style="margin-top:12px;" onclick="startChallenge('${c.title}')">Accept Challenge</button>
    </div>
  `).join('');
}

function startChallenge(name) {
  Toast.success(`Challenge accepted: ${name}! 🚀`);
  Gamification.addXP(25);
}

const detoxPlans = [
  { icon: '📱', title: '1-Day Social Media Detox', desc: 'Remove all social apps for 24 hours', duration: '1 Day', color: '#6366F1' },
  { icon: '🌙', title: 'Evening Digital Sunset', desc: 'No screens after 9 PM for 7 days', duration: '7 Days', color: '#06B6D4' },
  { icon: '🗓️', title: 'Weekend Digital Detox', desc: 'Phone-free weekends for 2 weeks', duration: '14 Days', color: '#10B981' },
  { icon: '🚫', title: 'App Delete Challenge', desc: 'Delete your most-used app for 30 days', duration: '30 Days', color: '#EF4444' }
];

function renderDetoxPlans() {
  const container = document.getElementById('detox-plans');
  container.innerHTML = detoxPlans.map(p => `
    <div style="display:flex;align-items:center;gap:14px;padding:16px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);">
      <div style="font-size:1.8rem;">${p.icon}</div>
      <div style="flex:1;">
        <div style="font-size:0.9rem;font-weight:600;color:var(--text);">${p.title}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);">${p.desc}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:0.75rem;color:${p.color};font-weight:700;">${p.duration}</div>
        <button class="btn btn-sm" style="background:rgba(99,102,241,0.1);color:var(--primary-light);border:1px solid rgba(99,102,241,0.2);margin-top:6px;" onclick="Toast.info('${p.title} started! Stay strong 💪')">Start</button>
      </div>
    </div>
  `).join('');
}

const activities = [
  { emoji: '📚', name: 'Reading', desc: 'Physical books' },
  { emoji: '🎨', name: 'Drawing', desc: 'Creative outlet' },
  { emoji: '🏃', name: 'Running', desc: 'Cardio exercise' },
  { emoji: '🧘', name: 'Yoga', desc: 'Mind & body' },
  { emoji: '🍳', name: 'Cooking', desc: 'Mindful eating' },
  { emoji: '🌱', name: 'Gardening', desc: 'Nature therapy' },
  { emoji: '🎵', name: 'Music', desc: 'Instrument play' },
  { emoji: '✍️', name: 'Journaling', desc: 'Self-reflection' }
];

function renderActivities() {
  const container = document.getElementById('activities-grid');
  container.innerHTML = activities.map(a => `
    <div style="padding:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);text-align:center;cursor:pointer;transition:var(--transition);"
      onmouseenter="this.style.borderColor='var(--accent)'" onmouseleave="this.style.borderColor='var(--border)'"
      onclick="Toast.success('${a.name} activity started! 🌿')">
      <div style="font-size:1.6rem;margin-bottom:4px;">${a.emoji}</div>
      <div style="font-size:0.8rem;font-weight:600;color:var(--text);">${a.name}</div>
      <div style="font-size:0.7rem;color:var(--text-faint);">${a.desc}</div>
    </div>
  `).join('');
}

function render21DayProgram() {
  const container = document.getElementById('program-grid');
  const completedDays = Store.get('recovery_days', 0);
  const phases = [
    { days: [1,2,3], label: 'Assess', color: '#6366F1' },
    { days: [4,5,6,7], label: 'Aware', color: '#06B6D4' },
    { days: [8,9,10,11,12,13,14], label: 'Restructure', color: '#F59E0B' },
    { days: [15,16,17,18,19,20,21], label: 'Master', color: '#10B981' }
  ];
  const phaseForDay = (day) => phases.find(p => p.days.includes(day));

  container.innerHTML = Array.from({length: 21}, (_, i) => {
    const day = i + 1;
    const phase = phaseForDay(day);
    const done = day <= completedDays;
    const today = day === completedDays + 1;
    return `
      <div style="padding:10px 6px;border-radius:10px;text-align:center;border:1px solid ${today ? phase.color : done ? 'rgba(16,185,129,0.4)' : 'var(--border)'};background:${today ? `${phase.color}20` : done ? 'rgba(16,185,129,0.1)' : 'var(--surface)'};cursor:default;transition:var(--transition);"
        title="Day ${day} — ${phase.label}">
        <div style="font-size:0.7rem;color:var(--text-faint);">Day</div>
        <div style="font-size:1.1rem;font-weight:800;color:${today ? phase.color : done ? '#10B981' : 'var(--text-muted)'};">${day}</div>
        <div style="font-size:0.65rem;color:${phase.color};font-weight:700;">${done ? '✓' : today ? '→' : ''}</div>
      </div>`;
  }).join('');
}

function loadBedtime() {
  const saved = Store.get('bedtime', '22:30');
  document.getElementById('bedtime-input').value = saved;
  updateBedtime(saved);
}

function updateBedtime(value) {
  Store.set('bedtime', value);
  const [h, m] = value.split(':').map(Number);
  const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  const ampm = h >= 12 ? 'PM' : 'AM';
  document.getElementById('bedtime-display').textContent = `${hour12}:${String(m).padStart(2,'0')} ${ampm}`;
  const pfH = h > 0 ? h - 1 : 23;
  const pfHour12 = pfH > 12 ? pfH - 12 : pfH === 0 ? 12 : pfH;
  const pfAmpm = pfH >= 12 ? 'PM' : 'AM';
  document.getElementById('phone-free-time').textContent = `${pfHour12}:${String(m).padStart(2,'0')} ${pfAmpm}`;
}
