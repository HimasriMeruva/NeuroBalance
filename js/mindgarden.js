/* ============================================================
   MindGarden — Virtual Garden with CSS-animated Plants
   ============================================================ */
const PLANT_TYPES = [
  { id:'sunflower', name:'Sunflower', stages:['🌱','🌿','🌻','🌻','🌻'], emoji:'🌻', desc:'Brightens with positive habits' },
  { id:'oak',       name:'Oak Tree',  stages:['🌱','🌿','🌲','🌳','🌳'], emoji:'🌳', desc:'Grows strong with screen-free time' },
  { id:'rose',      name:'Rose',      stages:['🌱','🌿','🌹','🌹','🌹'], emoji:'🌹', desc:'Blooms with journaling and reflection' },
  { id:'bamboo',    name:'Bamboo',    stages:['🌱','🪴','🎋','🎋','🎋'], emoji:'🎋', desc:'Resilience through daily streaks' },
  { id:'lotus',     name:'Lotus',     stages:['🌱','🌿','🪷','🪷','🪷'], emoji:'🪷', desc:'Peace through mindfulness sessions' },
  { id:'cactus',    name:'Cactus',    stages:['🌱','🌵','🌵','🌵','🌵'], emoji:'🌵', desc:'Thrives even in dry periods' },
];
const STAGE_NAMES = ['Seed','Sprout','Growing','Bloom','Mature'];
const WEATHERS = [
  { id:'sunny',  icon:'☀️', label:'Sunny',  bonus:1.2 },
  { id:'rainy',  icon:'🌧️', label:'Rainy',  bonus:1.5 },
  { id:'cloudy', icon:'☁️', label:'Cloudy', bonus:0.9 },
];
const ACHIEVEMENTS = [
  { id:'first_water',  name:'Green Thumb',    icon:'🌱', desc:'Water your first plant',  condition: d => d.totalWaters >= 1 },
  { id:'full_garden',  name:'Full Garden',    icon:'🌻', desc:'All 6 plants at Mature',   condition: d => d.plants.every(p=>p.stage===4) },
  { id:'streak7',      name:'Week Warrior',   icon:'🔥', desc:'7-day care streak',        condition: d => d.careStreak >= 7 },
  { id:'focus100',     name:'Deep Focus',     icon:'🎯', desc:'Log 100 focus minutes',    condition: d => d.totalFocusMins >= 100 },
  { id:'no_wilt',      name:'Caretaker',      icon:'💚', desc:'Keep all plants alive for 3 days', condition: d => d.daysNoWilt >= 3 },
];

const MindGarden = (() => {
  let dayMode = true, weatherIdx = 0;

  function loadData() {
    return Store.get('mindgarden', {
      plants: PLANT_TYPES.map((p,i) => ({
        id: p.id, type: p.id, stage: 0, water: 60, lastCared: null,
        diary: [], focusMins: 0, unlockedAt: i < 3 ? 0 : null
      })),
      careStreak: 0, lastCareDate: null, totalFocusMins: 0,
      totalWaters: 0, daysNoWilt: 0, unlocked: ['sunflower','oak','rose'],
      achievements: [], health: 50, daysCared: 0
    });
  }
  function saveData(d) { Store.set('mindgarden', d); }
  function todayStr() { return new Date().toDateString(); }

  function updateStreak(d) {
    const yesterday = new Date(Date.now()-86400000).toDateString();
    if(d.lastCareDate === todayStr()) return d;
    if(d.lastCareDate === yesterday) { d.careStreak++; d.daysNoWilt++; } else { d.careStreak = 1; d.daysNoWilt = 0; }
    d.lastCareDate = todayStr();
    d.daysCared = (d.daysCared||0) + 1;
    return d;
  }

  function checkWilt(d) {
    const yesterday = new Date(Date.now()-86400000).toDateString();
    d.plants.forEach(p => {
      if(!p.lastCared) return;
      const cared = new Date(p.lastCared);
      const diff = (Date.now() - cared.getTime()) / 86400000;
      if(diff > 2 && p.stage > 0) { p.water = Math.max(0, (p.water||60)-15); }
      if(p.water <= 0 && p.stage > 0) { p.stage = Math.max(0, p.stage-1); p.wilted = true; }
      else { p.wilted = false; }
    });
    return d;
  }

  function calcHealth(d) {
    if(!d.plants || d.plants.length===0) return 0;
    const avg = d.plants.reduce((s,p) => s + (p.water||0), 0) / d.plants.length;
    return Math.round(avg);
  }

  function renderGarden() {
    let d = loadData();
    d = checkWilt(d);
    d.health = calcHealth(d);
    saveData(d);
    document.getElementById('health-score').textContent = d.health;
    document.getElementById('care-streak').textContent = d.careStreak || 0;
    document.getElementById('total-focus-mins').textContent = d.totalFocusMins || 0;
    document.getElementById('days-cared').textContent = d.daysCared || 0;
    document.getElementById('mature-plants').textContent = d.plants.filter(p=>p.stage===4).length;
    document.getElementById('wilted-plants').textContent = d.plants.filter(p=>p.wilted).length;
    const grid = document.getElementById('garden-grid');
    grid.innerHTML = d.plants.map((p,i) => {
      const type = PLANT_TYPES.find(t=>t.id===p.type)||PLANT_TYPES[i];
      const locked = p.unlockedAt === null;
      const stage = p.stage || 0;
      const emoji = locked ? '🔒' : (p.wilted ? '🍂' : type.stages[stage]);
      const anim = p.wilted ? 'wilt' : stage >= 2 ? 'sway' : '';
      const water = p.water || 0;
      return `<div class="plant-slot" onclick="MindGarden.clickPlant(${i})" style="${locked?'opacity:0.5':''}">
        ${locked ? '<div style="position:absolute;top:8px;right:8px;font-size:0.65rem;background:rgba(245,158,11,0.15);color:var(--warning);padding:2px 6px;border-radius:100px;font-weight:700;">Locked</div>' : ''}
        <span class="plant-display ${anim}">${emoji}</span>
        <div class="plant-name">${type.name}</div>
        <div class="plant-stage">${locked ? 'Reach streak milestone to unlock' : STAGE_NAMES[stage]}</div>
        ${!locked ? `<div class="plant-health-bar feat-progress">
          <div class="feat-progress-track" style="margin-top:8px;">
            <div class="feat-progress-fill ${water>50?'green':water>25?'orange':'red'}" style="width:${water}%"></div>
          </div>
        </div>` : ''}
      </div>`;
    }).join('');
    renderAchievements(d);
  }

  function clickPlant(idx) {
    const d = loadData();
    const p = d.plants[idx];
    if(p.unlockedAt === null) { Toast.warning('Unlock this plant by reaching a 7-day streak!'); return; }
    const type = PLANT_TYPES.find(t=>t.id===p.type)||PLANT_TYPES[idx];
    document.getElementById('modal-plant-title').textContent = `${type.emoji} ${type.name}`;
    document.getElementById('modal-plant-body').innerHTML = `
      <div style="text-align:center;margin-bottom:20px;">
        <div style="font-size:5rem;animation:plantSway 3s ease-in-out infinite;">${type.stages[p.stage]}</div>
        <div style="margin-top:8px;"><span class="tag green">${STAGE_NAMES[p.stage]}</span></div>
      </div>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:16px;">${type.desc}</p>
      <div class="feat-progress" style="margin-bottom:16px;">
        <div class="feat-progress-label"><span>Water Level</span><span>${p.water}%</span></div>
        <div class="feat-progress-track"><div class="feat-progress-fill green" style="width:${p.water}%"></div></div>
      </div>
      <div class="feat-progress" style="margin-bottom:20px;">
        <div class="feat-progress-label"><span>Growth Progress</span><span>${p.stage}/4</span></div>
        <div class="feat-progress-track"><div class="feat-progress-fill" style="width:${p.stage/4*100}%"></div></div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:20px;">
        <button class="btn btn-primary" onclick="MindGarden.waterPlant(${idx});document.getElementById('plant-modal').classList.remove('open')"><i class="fas fa-tint"></i> Water</button>
        <button class="btn btn-ghost" onclick="document.getElementById('plant-modal').classList.remove('open')">Close</button>
      </div>
      <div><strong style="font-size:0.85rem;">Diary</strong>
        <div style="margin-top:8px;max-height:140px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
          ${(p.diary||[]).slice(-5).reverse().map(e=>`<div style="font-size:0.78rem;color:var(--text-muted);padding:6px 10px;background:var(--bg-3);border-radius:8px;">${e}</div>`).join('') || '<p style="font-size:0.78rem;color:var(--text-muted);">No entries yet</p>'}
        </div>
      </div>`;
    document.getElementById('plant-modal').classList.add('open');
    document.getElementById('selected-plant-name').textContent = type.name;
    document.getElementById('plant-diary-content').innerHTML =
      (p.diary||[]).slice(-8).reverse().map(e=>`<div style="font-size:0.78rem;color:var(--text-muted);padding:8px 10px;background:var(--bg-3);border-radius:8px;">${e}</div>`).join('') ||
      '<p style="font-size:0.78rem;color:var(--text-muted);">Tend this plant to create diary entries</p>';
  }

  function waterPlant(idx) {
    let d = loadData();
    const p = d.plants[idx];
    if(p.unlockedAt === null) return;
    p.water = Math.min(100, (p.water||0)+20);
    p.lastCared = new Date().toISOString();
    const bonus = WEATHERS[weatherIdx].bonus;
    const grow = (p.water>=80 && p.stage<4 && Math.random()<0.3*bonus);
    if(grow) {
      p.stage = Math.min(4, p.stage+1);
      const type = PLANT_TYPES.find(t=>t.id===p.type)||PLANT_TYPES[idx];
      Toast.success(`${type.name} grew to ${STAGE_NAMES[p.stage]}! 🌱`);
      p.diary = p.diary||[];
      p.diary.push(`${new Date().toLocaleDateString()}: Grew to ${STAGE_NAMES[p.stage]}!`);
      Gamification.addXP(20);
    } else {
      p.diary = p.diary||[];
      p.diary.push(`${new Date().toLocaleDateString()}: Watered (+20 water)`);
    }
    p.wilted = false;
    d.totalWaters = (d.totalWaters||0)+1;
    d = updateStreak(d);
    checkUnlocks(d);
    checkAchievements(d);
    saveData(d);
    renderGarden();
    Toast.info(`Plant watered! 💧`);
  }

  function waterAll() {
    let d = loadData();
    let grew = 0;
    d.plants.forEach((p,i) => {
      if(p.unlockedAt===null) return;
      p.water = Math.min(100, (p.water||0)+15);
      p.lastCared = new Date().toISOString(); p.wilted = false;
      if(p.water>=80 && p.stage<4 && Math.random()<0.2) { p.stage++; grew++; }
      p.diary = p.diary||[];
      p.diary.push(`${new Date().toLocaleDateString()}: Watered all`);
    });
    d.totalWaters = (d.totalWaters||0)+1;
    d = updateStreak(d);
    checkUnlocks(d); checkAchievements(d);
    saveData(d); renderGarden();
    Toast.success(`Garden watered! ${grew>0?grew+' plants grew! 🌱':''}`);
    Gamification.addXP(10);
  }

  function simulateFocus() {
    let d = loadData();
    const mins = 25;
    d.totalFocusMins = (d.totalFocusMins||0)+mins;
    d.plants.forEach((p,i) => {
      if(p.unlockedAt===null) return;
      p.water = Math.min(100, (p.water||0)+8);
      p.focusMins = (p.focusMins||0)+mins;
      if(p.stage<4 && p.water>=70 && Math.random()<0.15) { p.stage++; p.diary=p.diary||[]; p.diary.push(`${new Date().toLocaleDateString()}: Focus session grew me!`); }
    });
    d = updateStreak(d); checkUnlocks(d); checkAchievements(d);
    saveData(d); renderGarden();
    Gamification.addXP(15);
    Toast.success(`Focus session logged! Garden loves it! +${mins} mins 🎯`);
  }

  function checkUnlocks(d) {
    const streak = d.careStreak||0;
    if(streak>=3 && d.plants[3].unlockedAt===null) { d.plants[3].unlockedAt=Date.now(); Toast.success('🎋 Bamboo unlocked! (3-day streak)'); }
    if(streak>=5 && d.plants[4].unlockedAt===null) { d.plants[4].unlockedAt=Date.now(); Toast.success('🪷 Lotus unlocked! (5-day streak)'); }
    if(streak>=7 && d.plants[5].unlockedAt===null) { d.plants[5].unlockedAt=Date.now(); Toast.success('🌵 Cactus unlocked! (7-day streak)'); }
  }

  function checkAchievements(d) {
    ACHIEVEMENTS.forEach(a => {
      if(!d.achievements.includes(a.id) && a.condition(d)) {
        d.achievements.push(a.id);
        Toast.success(`🏆 Achievement: ${a.name}!`);
        Gamification.addXP(50);
      }
    });
  }

  function renderAchievements(d) {
    const el = document.getElementById('achievements-list');
    el.innerHTML = ACHIEVEMENTS.map(a => {
      const unlocked = d.achievements.includes(a.id);
      return `<div class="feat-badge ${unlocked?'unlocked':'locked'}">
        <span class="feat-badge-icon">${a.icon}</span>
        <div><div class="feat-badge-name">${a.name}</div><div class="feat-badge-desc">${a.desc}</div></div>
        ${unlocked?'<span class="tag green" style="margin-left:auto;">Earned</span>':''}
      </div>`;
    }).join('');
  }

  function toggleDayNight() {
    dayMode = !dayMode;
    const c = document.getElementById('garden-container');
    c.classList.toggle('day', dayMode); c.classList.toggle('night', !dayMode);
    document.getElementById('daynight-icon').className = dayMode ? 'fas fa-sun' : 'fas fa-moon';
    document.getElementById('daynight-label').textContent = dayMode ? 'Day' : 'Night';
  }

  function changeWeather() {
    weatherIdx = (weatherIdx+1) % WEATHERS.length;
    const w = WEATHERS[weatherIdx];
    document.getElementById('weather-icon').textContent = w.icon;
    document.getElementById('weather-label').textContent = w.label;
    const eff = document.getElementById('weather-effect');
    eff.innerHTML = '';
    if(w.id==='rainy') {
      for(let i=0;i<15;i++) {
        const drop = document.createElement('div');
        drop.className = 'rain-drop';
        drop.style.cssText = `left:${Math.random()*100}%;animation-delay:${Math.random()*1.2}s;animation-duration:${0.8+Math.random()*0.5}s;`;
        eff.appendChild(drop);
      }
    }
    Toast.info(`Weather changed to ${w.label}! Growth bonus: ${w.bonus}x`);
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      renderGarden();
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('garden-container').classList.add('day');
    },
    clickPlant, waterPlant, waterAll, simulateFocus, toggleDayNight, changeWeather
  };
})();

document.addEventListener('DOMContentLoaded', () => MindGarden.init());
