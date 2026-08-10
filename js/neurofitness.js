/* ============================================================
   NeuroFitness — Desk Wellness & Guided Exercises
   ============================================================ */
const EXERCISES = [
  // Eyes
  { id:'e1', name:'20-20-20 Rule', cat:'eyes', area:'eyes', emoji:'👁️', duration:20, cues:['Look at something 20 feet away...','Keep looking...','Blink slowly...','Return to screen'], desc:'Look 20 feet away for 20 seconds every 20 minutes', xp:5 },
  { id:'e2', name:'Eye Circles', cat:'eyes', area:'eyes', emoji:'🌀', duration:30, cues:['Slowly roll your eyes clockwise...','Keep rolling...','Now counter-clockwise...','Blink and relax'], desc:'Rotate eyes slowly to reduce strain', xp:5 },
  { id:'e3', name:'Focus Shift', cat:'eyes', area:'eyes', emoji:'🎯', duration:30, cues:['Hold finger 10cm from face...','Focus on finger...','Now focus on distant object...','Alternate back and forth'], desc:'Alternate focus between near and far objects', xp:5 },
  { id:'e4', name:'Palming', cat:'eyes', area:'eyes', emoji:'🙌', duration:30, cues:['Rub palms together to warm them...','Cup palms over closed eyes...','Feel the warmth...','Open eyes slowly'], desc:'Warm your palms and rest eyes in darkness', xp:5 },
  // Stretch
  { id:'s1', name:'Neck Roll', cat:'stretch', area:'neck', emoji:'🦢', duration:45, cues:['Drop chin to chest...','Slowly roll right...','Roll to the back...','Roll left and return'], desc:'Gentle full neck rotation to release tension', xp:8 },
  { id:'s2', name:'Shoulder Shrug', cat:'stretch', area:'neck', emoji:'🤷', duration:30, cues:['Raise shoulders to ears...','Hold for 3 seconds...','Drop suddenly...','Repeat 5 times'], desc:'Release upper body tension instantly', xp:6 },
  { id:'s3', name:'Chest Opener', cat:'stretch', area:'back', emoji:'💪', duration:40, cues:['Clasp hands behind back...','Squeeze shoulder blades...','Open chest wide...','Hold and breathe'], desc:'Counter the forward-slumping desk posture', xp:8 },
  { id:'s4', name:'Wrist Flex', cat:'stretch', area:'wrists', emoji:'🤝', duration:30, cues:['Extend arm forward...','Bend wrist back with other hand...','Hold 15 seconds...','Switch side'], desc:'Prevent repetitive strain injuries', xp:5 },
  { id:'s5', name:'Seated Twist', cat:'stretch', area:'back', emoji:'🌀', duration:40, cues:['Sit tall...','Twist right, hand on armrest...','Hold 15 seconds...','Switch to left'], desc:'Release spinal compression from sitting', xp:8 },
  // Breathing
  { id:'b1', name:'Box Breathing', cat:'breathing', area:'breathing', emoji:'📦', duration:64, cues:['Inhale for 4 counts...','Hold for 4 counts...','Exhale for 4 counts...','Hold for 4 counts...'], desc:'4-4-4-4 box breathing for instant calm', xp:10 },
  { id:'b2', name:'4-7-8 Breathing', cat:'breathing', area:'breathing', emoji:'🌬️', duration:57, cues:['Inhale through nose for 4...','Hold for 7 counts...','Exhale through mouth for 8...','Feel the calm...'], desc:'Proven technique to reduce anxiety', xp:12 },
  { id:'b3', name:'Belly Breathing', cat:'breathing', area:'breathing', emoji:'🫁', duration:45, cues:['Place hand on belly...','Breathe deep so belly rises...','Exhale fully...','Repeat slowly'], desc:'Diaphragmatic breathing for relaxation', xp:8 },
  // Desk workout
  { id:'d1', name:'Desk Push-Ups', cat:'desk', area:'back', emoji:'🏋️', duration:30, cues:['Hands on desk, feet back...','Lower chest to desk...','Push back up...','10 reps!'], desc:'Upper body strength without leaving your desk', xp:12 },
  { id:'d2', name:'Chair Squats', cat:'desk', area:'back', emoji:'🪑', duration:30, cues:['Stand in front of chair...','Squat down slowly...','Almost touch the seat...','Rise and repeat 10x'], desc:'Leg strengthening you can do right now', xp:12 },
  { id:'d3', name:'Calf Raises', cat:'desk', area:'back', emoji:'🦵', duration:30, cues:['Stand behind chair, hold back...','Rise up on tiptoes...','Hold 2 seconds...','Lower slowly, 15 reps'], desc:'Improve circulation and calf strength', xp:8 },
  { id:'d4', name:'Seated Leg Raise', cat:'desk', area:'back', emoji:'🦵', duration:30, cues:['Sit upright...','Extend one leg parallel to floor...','Hold 5 seconds...','Switch sides, 8 reps each'], desc:'Core and leg activation while seated', xp:8 },
  // Posture
  { id:'p1', name:'Posture Reset', cat:'posture', area:'back', emoji:'🏛️', duration:30, cues:['Sit tall from crown of head...','Shoulders back and down...','Feet flat on floor...','Hold this position'], desc:'Full posture alignment check and reset', xp:8 },
  { id:'p2', name:'Chin Tuck', cat:'posture', area:'neck', emoji:'🫙', duration:30, cues:['Look straight ahead...','Pull chin back (not down)...','Feel the stretch...','Repeat 10 times'], desc:'Combat forward head posture', xp:6 },
  { id:'p3', name:'Wall Angel', cat:'posture', area:'back', emoji:'👼', duration:45, cues:['Stand against wall...','Arms in goalpost position...','Slide arms up wall...','Slide down slowly, 8 reps'], desc:'Shoulder mobility and posture correction', xp:10 },
];
const AREA_TIPS = {
  eyes:'Eyes strained from screens? Try the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Blink frequently!',
  neck:'Neck tension from looking down? Keep screen at eye level. Roll your neck gently and take micro-breaks every 30 minutes.',
  back:'Lower back pain from sitting? Adjust your chair height so knees are at 90°. Use a lumbar support cushion. Stand every hour.',
  wrists:'Wrist strain from typing? Keep wrists neutral (not bent up/down). Stretch and rotate your wrists every hour.',
  breathing:'Breathing deeply is the fastest way to reduce stress. Try box breathing: 4 seconds in, 4 hold, 4 out, 4 hold.',
};
const FITNESS_BADGES = [
  { id:'first_ex', name:'First Rep', icon:'💪', desc:'Complete first exercise', condition: d=>d.totalExercises>=1 },
  { id:'ten_ex', name:'Getting Warmed Up', icon:'🔥', desc:'Complete 10 exercises', condition: d=>d.totalExercises>=10 },
  { id:'fifty_ex', name:'Desk Athlete', icon:'🏅', desc:'Complete 50 exercises', condition: d=>d.totalExercises>=50 },
  { id:'streak7', name:'Week Warrior', icon:'📅', desc:'7-day exercise streak', condition: d=>d.streak>=7 },
  { id:'breather', name:'Zen Master', icon:'🧘', desc:'Complete 5 breathing exercises', condition: d=>(d.catCounts?.breathing||0)>=5 },
  { id:'eye_care', name:'Eye Guardian', icon:'👁️', desc:'Complete 10 eye exercises', condition: d=>(d.catCounts?.eyes||0)>=10 },
  { id:'posture_pro', name:'Posture Pro', icon:'🏛️', desc:'Complete 5 posture checks', condition: d=>(d.catCounts?.posture||0)>=5 },
  { id:'emergency5', name:'Quick Breaker', icon:'⚡', desc:'Do 5 emergency breaks', condition: d=>(d.emergencyBreaks||0)>=5 },
];

const NeuroFitness = (() => {
  let activeSession = null, exTimer = null, currentFilter = 'all';
  let activityChartInst = null;

  function loadData() {
    return Store.get('neurofitness', {
      totalExercises:0, totalMins:0, streak:0, lastDate:null,
      todayDone:[], weeklyData:[0,0,0,0,0,0,0],
      catCounts:{eyes:0,stretch:0,breathing:0,desk:0,posture:0},
      achievements:[], emergencyBreaks:0, dailyScore:0
    });
  }
  function saveData(d) { Store.set('neurofitness', d); }
  function todayStr() { return new Date().toDateString(); }

  function updateStreak(d) {
    if(!d.todayDone) d.todayDone = [];
    if(!d.lastDoneDate) { d.lastDoneDate = null; }
    const yesterday = new Date(Date.now()-86400000).toDateString();
    if(d.lastDoneDate === todayStr()) return d;
    if(d.lastDoneDate === yesterday) d.streak++; else d.streak = 1;
    d.lastDoneDate = todayStr();
    return d;
  }

  function render() {
    const d = loadData();
    document.getElementById('total-exercises').textContent = d.totalExercises||0;
    document.getElementById('total-mins').textContent = d.totalMins||0;
    document.getElementById('done-today').textContent = (d.todayDone||[]).length;
    document.getElementById('fit-streak').textContent = d.streak||0;
    document.getElementById('badges-count').textContent = (d.achievements||[]).length;
    const score = Math.min(100, Math.round(((d.todayDone||[]).length/5)*100));
    document.getElementById('daily-score').textContent = score;
    renderExerciseGrid(currentFilter, d);
    renderBadges(d);
    renderActivityChart(d);
  }

  function renderExerciseGrid(filter, d) {
    const exList = filter==='all' ? EXERCISES : EXERCISES.filter(e=>e.cat===filter);
    const grid = document.getElementById('exercise-grid');
    grid.innerHTML = exList.map(ex => {
      const done = (d.todayDone||[]).includes(ex.id);
      return `<div class="feat-card" style="${done?'border-color:var(--accent);opacity:0.7':''}" onclick="NeuroFitness.startExercise('${ex.id}')">
        <div style="text-align:center;padding:8px 0;">
          <div style="font-size:2.5rem;margin-bottom:8px;">${ex.emoji}</div>
          <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">${ex.name}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:10px;">${ex.desc}</div>
          <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
            <span class="tag">${ex.duration}s</span>
            <span class="feat-xp-pill" style="font-size:0.68rem;">+${ex.xp} XP</span>
            ${done?'<span class="tag green">✅ Done</span>':''}
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function startExercise(exId) {
    const ex = EXERCISES.find(e=>e.id===exId);
    if(!ex) return;
    activeSession = { ex, cueIdx:0, timeLeft:ex.duration, done:false };
    document.getElementById('active-exercise').style.display='block';
    document.getElementById('exercise-emoji').textContent = ex.emoji;
    document.getElementById('active-ex-name').textContent = ex.name;
    document.getElementById('active-exercise').scrollIntoView({behavior:'smooth'});
    clearInterval(exTimer);
    const total = ex.duration;
    const circumference = 314;
    let elapsed = 0;
    updateCue();
    exTimer = setInterval(()=>{
      elapsed++; activeSession.timeLeft--;
      document.getElementById('ex-timer-val').textContent = activeSession.timeLeft;
      const offset = circumference * (elapsed/total);
      document.getElementById('timer-ring-fill').style.strokeDashoffset = offset;
      const cueStep = Math.floor(elapsed/total*ex.cues.length);
      if(cueStep < ex.cues.length && cueStep !== activeSession.cueIdx) {
        activeSession.cueIdx = cueStep; updateCue();
      }
      if(activeSession.timeLeft<=0) { clearInterval(exTimer); completeExercise(); }
    }, 1000);
  }

  function updateCue() {
    if(!activeSession) return;
    const ex = activeSession.ex;
    document.getElementById('active-ex-cue').textContent = ex.cues[activeSession.cueIdx]||'';
  }

  function completeExercise() {
    if(!activeSession) return;
    const ex = activeSession.ex;
    let d = loadData();
    d = updateStreak(d);
    if(!(d.todayDone||[]).includes(ex.id)) {
      d.todayDone = d.todayDone||[];
      d.todayDone.push(ex.id);
      d.totalExercises++;
      d.totalMins = (d.totalMins||0) + Math.round(ex.duration/60*10)/10;
      d.catCounts = d.catCounts||{};
      d.catCounts[ex.cat] = (d.catCounts[ex.cat]||0)+1;
      const dayIdx = new Date().getDay();
      d.weeklyData = d.weeklyData||[0,0,0,0,0,0,0];
      d.weeklyData[dayIdx]++;
      checkBadges(d);
      saveData(d);
      Gamification.addXP(ex.xp);
      Toast.success(`${ex.name} complete! +${ex.xp} XP 💪`);
    }
    activeSession = null;
    document.getElementById('active-exercise').style.display='none';
    render();
  }

  function skipExercise() { clearInterval(exTimer); activeSession=null; document.getElementById('active-exercise').style.display='none'; }
  function stopSession() { skipExercise(); }

  function checkBadges(d) {
    FITNESS_BADGES.forEach(b => {
      if(!d.achievements.includes(b.id) && b.condition(d)) {
        d.achievements.push(b.id);
        Toast.success(`🏅 Badge: ${b.name}!`);
        Gamification.addXP(30);
      }
    });
  }

  function renderBadges(d) {
    const el = document.getElementById('fitness-badges');
    el.innerHTML = FITNESS_BADGES.map(b => {
      const unlocked = d.achievements.includes(b.id);
      return `<div class="feat-badge ${unlocked?'unlocked':'locked'}" style="flex-direction:column;padding:16px;text-align:center;">
        <div style="font-size:2rem;margin-bottom:6px;">${b.icon}</div>
        <div class="feat-badge-name">${b.name}</div>
        <div class="feat-badge-desc">${b.desc}</div>
        ${unlocked?'<span class="tag green" style="margin-top:4px;">Earned ✓</span>':''}
      </div>`;
    }).join('');
  }

  function renderActivityChart(d) {
    const ctx = document.getElementById('activity-chart').getContext('2d');
    const labels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    if(activityChartInst) activityChartInst.destroy();
    activityChartInst = new Chart(ctx, {
      type:'bar', data:{ labels, datasets:[{ data:d.weeklyData||[0,0,0,0,0,0,0], backgroundColor:'rgba(6,182,212,0.6)', borderColor:'#06B6D4', borderWidth:1, borderRadius:4 }] },
      options:{ responsive:true, plugins:{legend:{display:false}}, scales:{ y:{beginAtZero:true,ticks:{color:'#8892A4',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}}, x:{ticks:{color:'#8892A4',font:{size:10}},grid:{display:false}} } }
    });
  }

  function filterCat(cat, btn) {
    currentFilter = cat;
    document.querySelectorAll('.feat-tab').forEach(t=>t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    renderExerciseGrid(cat, loadData());
  }

  function filterArea(area) {
    const tip = AREA_TIPS[area]||'Select an area for targeted advice';
    document.getElementById('area-tip').textContent = tip;
    if(area==='all') { filterCat('all', null); return; }
    const filtered = EXERCISES.filter(e=>e.area===area);
    const d = loadData();
    const grid = document.getElementById('exercise-grid');
    grid.innerHTML = filtered.map(ex => {
      const done=(d.todayDone||[]).includes(ex.id);
      return `<div class="feat-card" onclick="NeuroFitness.startExercise('${ex.id}')">
        <div style="text-align:center;padding:8px 0;"><div style="font-size:2.5rem;margin-bottom:8px;">${ex.emoji}</div>
        <div style="font-weight:700;font-size:0.9rem;">${ex.name}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin:4px 0 10px;">${ex.desc}</div>
        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;"><span class="tag">${ex.duration}s</span><span class="feat-xp-pill" style="font-size:0.68rem;">+${ex.xp} XP</span>${done?'<span class="tag green">✅</span>':''}</div></div></div>`;
    }).join('');
    Toast.info(`Showing ${area} exercises`);
  }

  const EMERGENCY_SEQUENCE = [
    {name:'Deep Breath', emoji:'🫁', dur:15, cue:'Inhale deeply for 4... hold 4... exhale 8...'},
    {name:'Neck Roll', emoji:'🦢', dur:15, cue:'Slowly roll neck left and right...'},
    {name:'Shoulder Shrug', emoji:'🤷', dur:10, cue:'Raise shoulders to ears, hold, drop!'},
    {name:'Eye Rest', emoji:'👁️', dur:15, cue:'Close eyes and let them rest...'},
    {name:'Stand & Stretch', emoji:'🧍', dur:15, cue:'Stand up and reach your arms high!'},
  ];
  let emergIdx=0, emergTimer=null;

  function startEmergencyBreak() {
    emergIdx=0;
    let d = loadData();
    d.emergencyBreaks = (d.emergencyBreaks||0)+1;
    saveData(d);
    document.getElementById('emergency-modal').classList.add('open');
    runEmergencyStep();
  }

  function runEmergencyStep() {
    clearTimeout(emergTimer);
    if(emergIdx >= EMERGENCY_SEQUENCE.length) {
      document.getElementById('emergency-content').innerHTML = `<div style="padding:20px;text-align:center;"><div style="font-size:4rem;margin-bottom:12px;">✅</div><div style="font-size:1.1rem;font-weight:700;">Break Complete!</div><p style="color:var(--text-muted);">You're refreshed and ready to focus.</p><button class="btn btn-primary" onclick="NeuroFitness.stopEmergency();Gamification.addXP(20);" style="margin-top:16px;">Done! +20 XP</button></div>`;
      return;
    }
    const step = EMERGENCY_SEQUENCE[emergIdx];
    document.getElementById('emergency-content').innerHTML = `
      <div style="padding:12px;text-align:center;">
        <div style="font-size:4rem;margin-bottom:8px;">${step.emoji}</div>
        <div style="font-size:1.1rem;font-weight:700;margin-bottom:6px;">${step.name}</div>
        <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:16px;">${step.cue}</p>
        <div style="font-size:2rem;font-weight:800;color:var(--primary);" id="emerg-timer">${step.dur}</div>
        <div style="height:4px;background:var(--bg-4);border-radius:4px;margin:12px 0;overflow:hidden;"><div id="emerg-bar" style="height:100%;background:var(--secondary);width:100%;transition:width 1s linear;"></div></div>
        <div style="font-size:0.78rem;color:var(--text-muted);">Step ${emergIdx+1} of ${EMERGENCY_SEQUENCE.length}</div>
      </div>`;
    let t = step.dur;
    const bar = ()=>{ document.getElementById('emerg-bar').style.width=(t/step.dur*100)+'%'; };
    const tick = setInterval(()=>{
      t--; if(document.getElementById('emerg-timer')) document.getElementById('emerg-timer').textContent=t; bar();
      if(t<=0) { clearInterval(tick); emergIdx++; emergTimer=setTimeout(runEmergencyStep,300); }
    },1000);
  }

  function stopEmergency() { clearTimeout(emergTimer); document.getElementById('emergency-modal').classList.remove('open'); render(); }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      render();
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      // Posture reminders
      setTimeout(()=>Toast.info('🏛️ Posture check: Sit tall, shoulders back!'), 300000);
      setTimeout(()=>Toast.info('💧 Remember to hydrate and blink!'), 600000);
    },
    startExercise, completeExercise, skipExercise, stopSession,
    filterCat, filterArea, startEmergencyBreak, stopEmergency
  };
})();

document.addEventListener('DOMContentLoaded', () => NeuroFitness.init());
