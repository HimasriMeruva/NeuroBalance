/* ============================================================
   NeuroBalance — Emergency Wellness Logic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
  renderContacts();
});

// ─── Breathing Exercise ───────────────────────────────────────
let breatheMode = '4-7-8';
let breatheInterval = null;
let breatheCycle = null;

const breatheModes = {
  '4-7-8': { phases: [{name:'Inhale',duration:4,scale:1.4},{name:'Hold',duration:7,scale:1.4},{name:'Exhale',duration:8,scale:0.9}] },
  'box': { phases: [{name:'Inhale',duration:4,scale:1.3},{name:'Hold',duration:4,scale:1.3},{name:'Exhale',duration:4,scale:0.9},{name:'Hold',duration:4,scale:0.9}] },
  'diaphragm': { phases: [{name:'Inhale Deeply',duration:5,scale:1.5},{name:'Exhale Fully',duration:7,scale:0.8}] }
};

function setBreathingMode(mode) {
  breatheMode = mode;
  stopBreathing();
  document.getElementById('breathe-phase').textContent = mode + ' Breathing';
  document.getElementById('breathe-text').textContent = 'Ready';
}

function startBreathing() {
  stopBreathing();
  const mode = breatheModes[breatheMode];
  const circle = document.getElementById('breathe-circle');
  const textEl = document.getElementById('breathe-text');
  let phaseIdx = 0;

  function runPhase() {
    const phase = mode.phases[phaseIdx % mode.phases.length];
    textEl.textContent = phase.name;
    circle.style.transform = `scale(${phase.scale})`;
    circle.style.opacity = phase.scale > 1 ? '1' : '0.7';

    let seconds = phase.duration;
    document.getElementById('breathe-phase').textContent = `${phase.name} (${seconds}s)`;

    breatheInterval = setInterval(() => {
      seconds--;
      document.getElementById('breathe-phase').textContent = `${phase.name} (${seconds}s)`;
      if (seconds <= 0) {
        clearInterval(breatheInterval);
        phaseIdx++;
        breatheCycle = setTimeout(runPhase, 200);
      }
    }, 1000);
  }

  runPhase();
}

function stopBreathing() {
  clearInterval(breatheInterval);
  clearTimeout(breatheCycle);
  const circle = document.getElementById('breathe-circle');
  circle.style.transform = 'scale(1)';
  circle.style.opacity = '1';
  document.getElementById('breathe-text').textContent = 'Ready';
}

// ─── Technique Accordion ─────────────────────────────────────
function expandTechnique(card) {
  const body = card.querySelector('.tc-body');
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.technique-card').forEach(c => {
    c.classList.remove('open');
    c.querySelector('.tc-body').style.display = 'none';
  });
  if (!isOpen) {
    card.classList.add('open');
    body.style.display = 'block';
  }
}

// ─── Contacts ─────────────────────────────────────────────────
function renderContacts() {
  const contacts = Store.get('trusted_contacts', [
    { name: 'Mom', phone: '555-0101', relation: 'Family' },
    { name: 'Best Friend', phone: '555-0102', relation: 'Friend' }
  ]);
  const container = document.getElementById('contacts-list');
  if (!contacts.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem;">No trusted contacts added yet.</p>';
    return;
  }
  container.innerHTML = contacts.map((c, i) => `
    <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);">
      <div style="width:38px;height:38px;background:linear-gradient(135deg,var(--primary),var(--secondary));border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:0.85rem;flex-shrink:0;">
        ${c.name[0].toUpperCase()}
      </div>
      <div style="flex:1;">
        <div style="font-size:0.9rem;font-weight:600;color:var(--text);">${c.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${c.relation} • ${c.phone}</div>
      </div>
      <a href="tel:${c.phone}" class="btn btn-success btn-sm"><i class="fas fa-phone"></i></a>
      <button onclick="removeContact(${i})" class="btn btn-ghost btn-sm"><i class="fas fa-times"></i></button>
    </div>
  `).join('');
}

function addContact() {
  const name = prompt('Contact name:');
  if (!name) return;
  const phone = prompt('Phone number:');
  if (!phone) return;
  const relation = prompt('Relationship (e.g. Family, Friend, Therapist):') || 'Contact';
  const contacts = Store.get('trusted_contacts', []);
  contacts.push({ name, phone, relation });
  Store.set('trusted_contacts', contacts);
  renderContacts();
  Toast.success(`${name} added to trusted contacts 💙`);
}

function removeContact(idx) {
  const contacts = Store.get('trusted_contacts', []);
  contacts.splice(idx, 1);
  Store.set('trusted_contacts', contacts);
  renderContacts();
}

// ─── Calm Mode ────────────────────────────────────────────────
function startCalmMode() {
  const overlay = document.getElementById('calm-overlay');
  overlay.style.display = 'flex';
  document.getElementById('calm-content').innerHTML = `
    <div style="max-width:500px;margin:0 auto;">
      <div style="font-size:4rem;margin-bottom:16px;animation:breathe 4s ease-in-out infinite;">🌊</div>
      <h1 style="color:#fff;font-size:2rem;margin-bottom:12px;">You are safe. You are calm.</h1>
      <p style="color:rgba(255,255,255,0.6);font-size:1rem;margin-bottom:32px;">Take a deep breath. This moment will pass. You have everything you need inside you.</p>
      <div style="font-size:1.1rem;color:rgba(255,255,255,0.8);font-style:italic;line-height:1.8;margin-bottom:32px;" id="calm-quote">"${getDailyQuote()}"</div>
      <div style="display:flex;flex-direction:column;gap:12px;align-items:center;">
        <button class="btn btn-primary btn-lg" onclick="startBreathing();scrollTo(0,0);" style="width:240px;"><i class="fas fa-wind"></i> Start Breathing Exercise</button>
        <p style="color:rgba(255,255,255,0.5);font-size:0.8rem;">Press Escape or the × button to exit calm mode</p>
      </div>
    </div>
  `;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') exitCalmMode(); }, { once: true });
}

function exitCalmMode() {
  document.getElementById('calm-overlay').style.display = 'none';
  stopBreathing();
}

// ─── Guided PMR ───────────────────────────────────────────────
function startGuidedPMR() {
  const steps = [
    { text: '🙏 Clench your fists tightly…', action: 'Tense for 5 seconds', release: 'Now release completely. Feel the difference.' },
    { text: '💪 Tense your arms and biceps…', action: 'Hold for 5 seconds', release: 'Release. Let all tension flow out.' },
    { text: '😬 Scrunch your face muscles…', action: 'Hold for 5 seconds', release: 'Relax every muscle in your face.' },
    { text: '🫂 Shrug your shoulders to your ears…', action: 'Hold for 5 seconds', release: 'Drop them down. Feel the release.' },
    { text: '🦵 Tighten your legs and feet…', action: 'Hold for 5 seconds', release: 'Release. Your body is now relaxed.' }
  ];

  let i = 0;
  Toast.info('PMR Session starting. Follow each instruction.');
  function runStep() {
    if (i >= steps.length) { Toast.success('PMR Complete! 🧘 Your body is relaxed. +20 XP'); Gamification.addXP(20); return; }
    const s = steps[i];
    Toast.info(s.text + ' ' + s.action, 5000);
    setTimeout(() => { Toast.info(s.release, 4000); i++; setTimeout(runStep, 5000); }, 6000);
  }
  runStep();
}
