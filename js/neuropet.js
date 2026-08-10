/* ============================================================
   NeuroPet — Virtual Pet with Habit Integration
   ============================================================ */
const PET_TYPES = {
  dog:    { name:'Buddy',   emoji:'🐕', stages:['🐕','🐕','🐶','🦮','🦮'], personality:'Loyal & energetic' },
  cat:    { name:'Luna',    emoji:'🐱', stages:['🐱','🐱','😺','😸','😸'], personality:'Independent & wise' },
  dragon: { name:'Ember',   emoji:'🐲', stages:['🐣','🦎','🐲','🐲','🔥'], personality:'Powerful & ancient' },
  fox:    { name:'Remy',    emoji:'🦊', stages:['🦊','🦊','🦊','🦊','🦊'], personality:'Clever & social' },
};
const STAGE_NAMES  = ['Baby','Young','Adult','Elder','Legend'];
const STAGE_THRESHOLDS = [0, 7, 21, 60, 120]; // days active
const PET_MOODS = [
  { min:80, icon:'😄', text:'Ecstatic and full of energy!', anim:'pet-excited' },
  { min:60, icon:'😊', text:'Happy and healthy!', anim:'pet-happy' },
  { min:40, icon:'😐', text:'Feeling okay, could use some love', anim:'pet-idle' },
  { min:20, icon:'😔', text:'A bit sad... spend some time with me?', anim:'pet-idle' },
  { min:0,  icon:'😢', text:'Very unhappy! Please take care of me!', anim:'pet-sleep' },
];
const PET_ACHIEVEMENTS = [
  { id:'first_feed', name:'First Meal', icon:'🍖', desc:'Feed your pet for the first time', cond: d=>d.totalFeeds>=1 },
  { id:'best_friend', name:'Best Friend', icon:'💛', desc:'Reach 90+ Friendship', cond: d=>d.stats.friendship>=90 },
  { id:'scholar_pet', name:'Scholar Pet', icon:'🎓', desc:'Reach 80+ Intelligence', cond: d=>d.stats.intelligence>=80 },
  { id:'fit_pet', name:'Fitness Companion', icon:'💪', desc:'Log 10 focus sessions', cond: d=>(d.focusSessions||0)>=10 },
  { id:'elder', name:'Ancient Soul', icon:'🌟', desc:'Pet reaches Elder stage', cond: d=>d.stage>=3 },
  { id:'happy100', name:'Pure Joy', icon:'😄', desc:'Max happiness (100)', cond: d=>d.stats.happiness>=100 },
];

const NeuroPet = (() => {
  let envTimer = null;

  function loadData() {
    return Store.get('neuropet', null);
  }
  function saveData(d) { Store.set('neuropet', d); }
  function todayStr() { return new Date().toDateString(); }

  function createPet(type) {
    return {
      type, name: PET_TYPES[type]?.name || 'Pet',
      emoji: PET_TYPES[type]?.emoji || '🐾',
      stats: { happiness:70, energy:70, intelligence:50, health:80, friendship:60 },
      stage: 0, daysActive: 0, lastVisit: null, createdAt: Date.now(),
      diary: [], totalFeeds:0, focusSessions:0, journalEntries:0,
      achievements:[], neglectDays:0
    };
  }

  function choosePet(type, emoji) {
    const d = createPet(type);
    saveData(d);
    renderMain();
    Toast.success(`Welcome, ${d.name}! Your journey begins! 🐾`);
    Gamification.addXP(25);
  }

  function getDaysSince(ts) {
    return Math.floor((Date.now()-ts)/86400000);
  }

  function checkDailyUpdate(d) {
    if(d.lastVisit===todayStr()) return d;
    const daysSince = d.lastVisit ? getDaysSince(new Date(d.lastVisit).getTime()) : 1;
    d.daysActive = (d.daysActive||0)+1;
    // Stage upgrade
    for(let i=STAGE_THRESHOLDS.length-1;i>=0;i--) {
      if(d.daysActive >= STAGE_THRESHOLDS[i]) { d.stage = Math.min(i, 4); break; }
    }
    // Neglect decay
    if(daysSince > 1) {
      const decay = Math.min(20, daysSince * 8);
      d.stats.happiness = Math.max(0, d.stats.happiness - decay);
      d.stats.energy = Math.max(0, d.stats.energy - decay/2);
      d.neglectDays = (d.neglectDays||0) + daysSince - 1;
      if(d.neglectDays >= 3) { Toast.warning(`😢 ${d.name} misses you! Come back more often!`); d.neglectDays=0; }
    }
    d.lastVisit = todayStr();
    return d;
  }

  function getMood(d) {
    const avg = Object.values(d.stats).reduce((a,b)=>a+b,0) / Object.keys(d.stats).length;
    return PET_MOODS.find(m=>avg>=m.min) || PET_MOODS[PET_MOODS.length-1];
  }

  function getStageEmoji(d) {
    const type = PET_TYPES[d.type];
    if(!type) return d.emoji;
    return type.stages[Math.min(d.stage, type.stages.length-1)] || d.emoji;
  }

  function renderMain() {
    let d = loadData();
    if(!d) { document.getElementById('pet-chooser').style.display='block'; document.getElementById('pet-main').style.display='none'; return; }
    d = checkDailyUpdate(d);
    checkAchievements(d);
    saveData(d);
    document.getElementById('pet-chooser').style.display='none';
    document.getElementById('pet-main').style.display='block';
    document.getElementById('pet-topbar-info').style.display='flex';
    const stageEmoji = getStageEmoji(d);
    const mood = getMood(d);
    const petEl = document.getElementById('pet-display');
    petEl.textContent = stageEmoji;
    petEl.className = `pet-emoji ${mood.anim}`;
    document.getElementById('pet-name-display').textContent = d.name;
    document.getElementById('pet-mood-text').textContent = `${mood.icon} ${mood.text}`;
    document.getElementById('pet-mood-detail').textContent = `${d.name} is a ${PET_TYPES[d.type]?.personality||'wonderful'} companion. ${mood.icon} ${mood.text}`;
    document.getElementById('pet-info-title').textContent = `${stageEmoji} ${d.name}`;
    document.getElementById('pet-stage-tag').textContent = STAGE_NAMES[d.stage]||'Baby';
    document.getElementById('pet-age-pill').textContent = STAGE_NAMES[d.stage]||'Baby';
    document.getElementById('pet-days-active').textContent = d.daysActive;
    renderStats(d);
    renderDiary(d);
    renderAchievements(d);
    renderEnv(d);
  }

  function renderStats(d) {
    const statColors = { happiness:'#FBBF24', energy:'#10B981', intelligence:'#6366F1', health:'#F43F5E', friendship:'#F472B6' };
    const statIcons  = { happiness:'😊', energy:'⚡', intelligence:'🧠', health:'❤️', friendship:'💛' };
    document.getElementById('pet-stats-list').innerHTML = Object.entries(d.stats).map(([key,val]) =>
      `<div class="stat-bar-row">
        <span class="stat-bar-label">${statIcons[key]||''} ${key.charAt(0).toUpperCase()+key.slice(1)}</span>
        <div class="stat-bar-track"><div class="stat-bar-fill" style="width:${val}%;background:${statColors[key]||'var(--primary)'};"></div></div>
        <span class="stat-bar-value">${val}</span>
      </div>`
    ).join('');
  }

  function renderDiary(d) {
    const el = document.getElementById('pet-diary');
    if(!d.diary||d.diary.length===0) { el.innerHTML='<p style="font-size:0.78rem;color:var(--text-muted);">Interact with your pet to create diary entries</p>'; return; }
    el.innerHTML = d.diary.slice(-10).reverse().map(e=>
      `<div style="font-size:0.78rem;color:var(--text-muted);padding:6px 10px;background:var(--bg-3);border-radius:8px;">${e}</div>`
    ).join('');
  }

  function renderAchievements(d) {
    document.getElementById('pet-achievements').innerHTML = PET_ACHIEVEMENTS.map(a=>{
      const u=(d.achievements||[]).includes(a.id);
      return `<div class="feat-badge ${u?'unlocked':'locked'}"><span class="feat-badge-icon">${a.icon}</span><div><div class="feat-badge-name">${a.name}</div><div class="feat-badge-desc">${a.desc}</div></div>${u?'<span class="tag green" style="margin-left:auto;">✓</span>':''}</div>`;
    }).join('');
  }

  function renderEnv(d) {
    const hour = new Date().getHours();
    const isDay = hour >= 6 && hour < 20;
    const envBg = document.getElementById('pet-env-bg');
    envBg.className = 'pet-env-bg ' + (isDay?'day':'night');
    const starsEl = document.getElementById('pet-stars');
    starsEl.innerHTML = '';
    if(!isDay) {
      for(let i=0;i<30;i++) {
        const s=document.createElement('div'); s.className='star';
        s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*2}s;`;
        starsEl.appendChild(s);
      }
    }
  }

  const INTERACT_CONFIG = {
    feed:  { stat:'happiness', delta:10, msg:'🍖 Yum! Nom nom nom!', diary:'Had a delicious meal' },
    play:  { stat:'energy',    delta:8,  msg:'🎾 Wheee! This is so fun!', diary:'Played happily' },
    sleep: { stat:'health',    delta:10, msg:'😴 Zzz... sweet dreams!', diary:'Had a good rest' },
    learn: { stat:'intelligence', delta:8, msg:'📖 Learning new things!', diary:'Studied and learned something new' },
  };

  function interact(action) {
    let d = loadData();
    if(!d) return;
    const cfg = INTERACT_CONFIG[action];
    if(!cfg) return;
    d.stats[cfg.stat] = Math.min(100, d.stats[cfg.stat]+cfg.delta);
    if(action==='feed') d.totalFeeds=(d.totalFeeds||0)+1;
    d.diary = d.diary||[];
    d.diary.push(`${new Date().toLocaleDateString()}: ${cfg.diary}`);
    if(d.diary.length>30) d.diary=d.diary.slice(-30);
    checkAchievements(d);
    saveData(d);
    renderMain();
    Toast.success(cfg.msg);
    Gamification.addXP(5);
    showStatPopup(`+${cfg.delta} ${cfg.stat}!`);
  }

  function syncHabit(habit) {
    let d = loadData();
    if(!d) return;
    if(habit==='focus') {
      d.stats.intelligence = Math.min(100, d.stats.intelligence+5);
      d.focusSessions=(d.focusSessions||0)+1;
      d.diary.push(`${new Date().toLocaleDateString()}: Owner completed a focus session! +5 INT`);
      Toast.success(`🎯 Focus session synced! ${d.name} gets smarter! +5 INT`);
    } else if(habit==='journal') {
      d.stats.friendship = Math.min(100, d.stats.friendship+8);
      d.journalEntries=(d.journalEntries||0)+1;
      d.diary.push(`${new Date().toLocaleDateString()}: Owner journaled today! +8 Friendship`);
      Toast.success(`📖 Journaling synced! ${d.name} loves you more! +8 Friendship`);
    } else if(habit==='screentime') {
      d.stats.health = Math.max(0, d.stats.health-10);
      d.diary.push(`${new Date().toLocaleDateString()}: High screen time warning! -10 Health`);
      Toast.warning(`📱 High screen time detected! ${d.name} is unhappy. -10 Health`);
    }
    checkAchievements(d);
    saveData(d);
    renderMain();
    Gamification.addXP(habit==='screentime'?0:8);
  }

  function checkAchievements(d) {
    PET_ACHIEVEMENTS.forEach(a=>{
      if(!(d.achievements||[]).includes(a.id) && a.cond(d)) {
        d.achievements=d.achievements||[];
        d.achievements.push(a.id);
        Toast.success(`🏆 Pet Achievement: ${a.name}!`);
        Gamification.addXP(50);
      }
    });
    // Stage notifications
    const newStage = d.stage;
    if(newStage > 0 && !d.stageNotified) {
      d.stageNotified = newStage;
      Toast.success(`🌟 ${d.name} evolved to ${STAGE_NAMES[newStage]}!`);
      d.diary.push(`${new Date().toLocaleDateString()}: Evolved to ${STAGE_NAMES[newStage]}! 🌟`);
    }
  }

  function showStatPopup(text) {
    const el = document.createElement('div');
    el.className='stat-change-popup';
    el.textContent=text;
    el.style.cssText=`color:var(--accent);left:${40+Math.random()*20}%;top:50%;`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),1500);
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      const d = loadData();
      if(!d) { document.getElementById('pet-chooser').style.display='block'; }
      else { renderMain(); }
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    },
    choosePet, interact, syncHabit
  };
})();

document.addEventListener('DOMContentLoaded', () => NeuroPet.init());
