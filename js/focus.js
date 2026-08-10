/* ============================================================
   NeuroBalance — Focus Mode Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  loadFocusStats();
  loadBlockedSites();
});

let focusDuration = 25 * 60;
let breakDuration = 5 * 60;
let longBreakDuration = 15 * 60;
let currentTime = focusDuration;
let isRunning = false;
let timerInterval = null;
let currentPhase = 'focus'; // focus | break | long-break
let sessionCount = 0;
let todaySessions = 0;
let todayFocusMins = 0;
let todayXP = 0;
let currentMode = 'study';

function setMode(mode) {
  currentMode = mode;
  ['study', 'work', 'meditation'].forEach(m => {
    const btn = document.getElementById('mode-' + m);
    btn.className = mode === m ? 'btn btn-primary' : 'btn btn-ghost';
  });
  if (mode === 'meditation') {
    document.getElementById('focus-duration').value = 10;
    updateDuration(10, 'focus');
    document.getElementById('timer-label').textContent = 'MEDITATION SESSION';
  } else if (mode === 'work') {
    document.getElementById('focus-duration').value = 50;
    updateDuration(50, 'focus');
    document.getElementById('timer-label').textContent = 'DEEP WORK SESSION';
  } else {
    document.getElementById('focus-duration').value = 25;
    updateDuration(25, 'focus');
    document.getElementById('timer-label').textContent = 'STUDY SESSION';
  }
  resetTimer();
}

function updateDuration(val, type) {
  if (type === 'focus') {
    focusDuration = val * 60;
    document.getElementById('focus-val').textContent = val + ' min';
    if (!isRunning && currentPhase === 'focus') { currentTime = focusDuration; updateDisplay(); }
  } else if (type === 'break') {
    breakDuration = val * 60;
    document.getElementById('break-val').textContent = val + ' min';
  } else {
    longBreakDuration = val * 60;
    document.getElementById('long-val').textContent = val + ' min';
  }
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  document.getElementById('timer-start').style.display = 'none';
  document.getElementById('timer-pause').style.display = 'inline-flex';
  document.getElementById('timer-phase').textContent = currentPhase === 'focus' ? '🎯 Stay focused!' : '☕ Take a break';

  timerInterval = setInterval(() => {
    currentTime--;
    updateDisplay();
    if (currentTime <= 0) {
      clearInterval(timerInterval);
      isRunning = false;
      onPhaseComplete();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  document.getElementById('timer-start').style.display = 'inline-flex';
  document.getElementById('timer-start').innerHTML = '<i class="fas fa-play"></i> Resume';
  document.getElementById('timer-pause').style.display = 'none';
  document.getElementById('timer-phase').textContent = '⏸️ Paused';
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  currentPhase = 'focus';
  currentTime = focusDuration;
  document.getElementById('timer-start').innerHTML = '<i class="fas fa-play"></i> Start';
  document.getElementById('timer-start').style.display = 'inline-flex';
  document.getElementById('timer-pause').style.display = 'none';
  document.getElementById('timer-phase').textContent = 'Ready to focus';
  updateDisplay();
}

function onPhaseComplete() {
  document.getElementById('timer-start').innerHTML = '<i class="fas fa-play"></i> Start';
  document.getElementById('timer-start').style.display = 'inline-flex';
  document.getElementById('timer-pause').style.display = 'none';

  if (currentPhase === 'focus') {
    sessionCount++;
    todaySessions++;
    todayFocusMins += Math.floor(focusDuration / 60);
    const earnedXP = Math.floor(focusDuration / 60) * 5;
    todayXP += earnedXP;
    Gamification.addXP(earnedXP);

    // Track focus sessions
    const totalSessions = Store.get('focus_sessions', 0) + 1;
    Store.set('focus_sessions', totalSessions);
    saveFocusStats();

    Toast.success(`🎉 Focus session complete! +${earnedXP} XP`);
    playCompletionSound();

    currentPhase = sessionCount % 4 === 0 ? 'long-break' : 'break';
    currentTime = sessionCount % 4 === 0 ? longBreakDuration : breakDuration;
    document.getElementById('timer-label').textContent = sessionCount % 4 === 0 ? 'LONG BREAK' : 'SHORT BREAK';
    document.getElementById('timer-phase').textContent = sessionCount % 4 === 0 ? '🛌 Long break time!' : '☕ Short break!';
  } else {
    currentPhase = 'focus';
    currentTime = focusDuration;
    document.getElementById('timer-label').textContent = currentMode === 'meditation' ? 'MEDITATION SESSION' : currentMode === 'work' ? 'DEEP WORK SESSION' : 'STUDY SESSION';
    document.getElementById('timer-phase').textContent = 'Ready for next session';
    Toast.info('Break over! Time to focus again 🎯');
  }
  updateDisplay();
}

function updateDisplay() {
  const mins = String(Math.floor(currentTime / 60)).padStart(2, '0');
  const secs = String(currentTime % 60).padStart(2, '0');
  const timeStr = `${mins}:${secs}`;

  document.getElementById('timer-display').textContent = timeStr;
  document.getElementById('ring-timer').textContent = timeStr;

  // Update ring
  const totalTime = currentPhase === 'focus' ? focusDuration : currentPhase === 'break' ? breakDuration : longBreakDuration;
  const pct = currentTime / totalTime;
  const circumference = 2 * Math.PI * 80;
  const offset = circumference * (1 - pct);
  const ring = document.getElementById('timer-ring');
  ring.style.strokeDashoffset = offset;
  ring.style.stroke = currentPhase === 'focus' ? '#6366F1' : currentPhase === 'break' ? '#10B981' : '#06B6D4';

  document.getElementById('ring-phase').textContent = currentPhase === 'focus' ? 'Focus' : 'Break';
  document.getElementById('session-count-badge').textContent = `Sessions today: ${todaySessions}`;

  // Update stats display
  document.getElementById('fs-sessions').textContent = todaySessions;
  document.getElementById('fs-time').textContent = todayFocusMins + ' min';
  document.getElementById('fs-xp').textContent = todayXP;
}

function playCompletionSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.4);
      osc.start(ctx.currentTime + i * 0.15);
      osc.stop(ctx.currentTime + i * 0.15 + 0.4);
    });
  } catch(e) {}
}

function toggleSound(btn) {
  btn.classList.toggle('active');
  if (btn.classList.contains('active')) {
    Toast.info(`${btn.querySelector('span:last-child').textContent} ambient sound: ON 🎵`);
  }
}

function updateVolume(val) { /* Volume control UI */ }

// Blocked sites
function loadBlockedSites() {
  const sites = Store.get('blocked_sites', ['facebook.com', 'youtube.com', 'twitter.com']);
  renderBlockedSites(sites);
}

function renderBlockedSites(sites) {
  const container = document.getElementById('block-list');
  container.innerHTML = sites.map(site => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;">
      <span style="font-size:0.875rem;color:var(--text-muted);"><i class="fas fa-ban" style="color:var(--danger);margin-right:8px;"></i>${site}</span>
      <button onclick="removeBlockedSite('${site}')" style="background:none;border:none;color:var(--text-faint);cursor:pointer;font-size:0.85rem;"><i class="fas fa-times"></i></button>
    </div>
  `).join('');
}

function addBlockedSite() {
  const input = document.getElementById('block-input');
  const site = input.value.trim().toLowerCase();
  if (!site) return;
  const sites = Store.get('blocked_sites', []);
  if (!sites.includes(site)) {
    sites.push(site);
    Store.set('blocked_sites', sites);
    renderBlockedSites(sites);
    Toast.success(`${site} added to block list`);
  }
  input.value = '';
}

function removeBlockedSite(site) {
  const sites = Store.get('blocked_sites', []).filter(s => s !== site);
  Store.set('blocked_sites', sites);
  renderBlockedSites(sites);
}

function saveFocusStats() {
  const today = new Date().toDateString();
  const stats = Store.get('focus_stats', {});
  stats[today] = { sessions: todaySessions, minutes: todayFocusMins, xp: todayXP };
  Store.set('focus_stats', stats);
  document.getElementById('fs-sessions').textContent = todaySessions;
  document.getElementById('fs-time').textContent = todayFocusMins + ' min';
  document.getElementById('fs-streak').textContent = Gamification.getProfile().streak;
  document.getElementById('fs-xp').textContent = todayXP;
}

function loadFocusStats() {
  const today = new Date().toDateString();
  const stats = Store.get('focus_stats', {});
  if (stats[today]) {
    todaySessions = stats[today].sessions || 0;
    todayFocusMins = stats[today].minutes || 0;
    todayXP = stats[today].xp || 0;
    document.getElementById('fs-sessions').textContent = todaySessions;
    document.getElementById('fs-time').textContent = todayFocusMins + ' min';
    document.getElementById('fs-xp').textContent = todayXP;
  }
  document.getElementById('fs-streak').textContent = Gamification.getProfile().streak;
  updateDisplay();
}
