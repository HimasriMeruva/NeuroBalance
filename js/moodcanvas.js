/* ============================================================
   MoodCanvas — Emotional Art + Journaling
   ============================================================ */
const MOOD_COLORS = {
  happy:'#FBBF24', calm:'#60A5FA', anxious:'#F87171',
  energized:'#FB923C', sad:'#A78BFA', grateful:'#34D399'
};
const MOOD_INSIGHTS = {
  happy:'Your canvas radiates joy! Yellow is the color of optimism and energy. Channel this positivity into your goals today. 🌟',
  calm:'Blue hues reflect your peaceful state. You\'re in a great mindset for deep focus and creative work. 🌊',
  anxious:'Red suggests tension. Try the breathing exercise to center yourself. Remember: this feeling is temporary. 💙',
  energized:'Orange bursts reflect your vibrant energy! Perfect time to tackle challenging tasks. ⚡',
  sad:'Purple depth shows your introspective side. Sadness is valid — let the canvas hold your feelings safely. 💜',
  grateful:'Green signifies growth and gratitude. You\'re in a beautiful mindset for connection and appreciation. 🌱'
};
const REFLECTION_PROMPTS = [
  'What emotion took the most space in your mind today?',
  'Describe a moment today that made you feel truly alive.',
  'What is one thing you could let go of right now?',
  'What does your body need most at this moment?',
  'If your current mood had a color, what would it be and why?',
  'What are you most grateful for in this exact moment?',
  'What is one small kindness you showed yourself today?',
  'What story are you telling yourself that might not be true?',
  'Who or what gave you energy today?',
  'What would your future self thank you for doing today?',
  'If today were a painting, what colors and shapes would fill it?',
  'What boundaries did you honor (or wish you had) today?'
];

const MoodCanvas = (() => {
  const COLORS = ['#F87171','#FB923C','#FBBF24','#34D399','#60A5FA','#A78BFA',
                  '#F472B6','#FFFFFF','#94A3B8','#1E293B','#0F172A','#6366F1'];
  let canvas, ctx, painting=false, currentColor='#6366F1', brushSize=4, erasing=false;
  let moodChartInst=null;

  function loadData() {
    return Store.get('moodcanvas', {
      gratitude:[], reflections:[], moodHistory:[], intention:'',
      lastCanvas:null, lastDate:null
    });
  }
  function saveData(d) { Store.set('moodcanvas', d); }
  function todayStr() { return new Date().toDateString(); }

  function initCanvas() {
    canvas = document.getElementById('mood-canvas');
    ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0D1117';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    // Restore last canvas
    const d = loadData();
    if(d.lastCanvas && d.lastDate === todayStr()) {
      const img = new Image();
      img.onload = ()=>ctx.drawImage(img,0,0);
      img.src = d.lastCanvas;
    }
    canvas.addEventListener('mousedown', e=>{ painting=true; draw(e); });
    canvas.addEventListener('mousemove', e=>{ if(painting) draw(e); });
    canvas.addEventListener('mouseup', ()=>painting=false);
    canvas.addEventListener('mouseleave', ()=>painting=false);
    canvas.addEventListener('touchstart', e=>{ e.preventDefault(); painting=true; draw(e.touches[0]); });
    canvas.addEventListener('touchmove', e=>{ e.preventDefault(); if(painting) draw(e.touches[0]); });
    canvas.addEventListener('touchend', ()=>painting=false);
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return { x:(e.clientX-rect.left)*scaleX, y:(e.clientY-rect.top)*scaleY };
  }

  function draw(e) {
    const pos = getPos(e);
    ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, brushSize/2, 0, Math.PI*2);
    ctx.fillStyle = currentColor;
    ctx.fill();
  }

  function initColorSwatches() {
    const el = document.getElementById('color-swatches');
    el.innerHTML = COLORS.map(c =>
      `<div class="color-swatch ${c===currentColor?'active':''}" style="background:${c};" onclick="MoodCanvas.pickColor('${c}',this)"></div>`
    ).join('');
  }

  function pickColor(color, el) {
    currentColor = color; erasing = false;
    document.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('brush-erase').classList.remove('active');
  }

  function setBrush(size, name) {
    brushSize = size; erasing = false;
    ['small','med','large'].forEach(n => document.getElementById('brush-'+n)?.classList.remove('active'));
    document.getElementById('brush-'+name)?.classList.add('active');
    document.getElementById('brush-erase').classList.remove('active');
  }

  function setEraser() {
    erasing = true;
    document.querySelectorAll('.brush-btn').forEach(b=>b.classList.remove('active'));
    document.getElementById('brush-erase').classList.add('active');
  }

  function clearCanvas() {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#0D1117';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    Toast.info('Canvas cleared!');
  }

  function saveCanvas() {
    const dataURL = canvas.toDataURL('image/png');
    const d = loadData();
    d.lastCanvas = dataURL; d.lastDate = todayStr();
    saveData(d);
    Gamification.addXP(15);
    Toast.success('Canvas saved! +15 XP');
  }

  function downloadCanvas() {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `moodcanvas_${new Date().toISOString().split('T')[0]}.png`;
    a.click();
    Toast.success('Canvas downloaded!');
  }

  function setMood(mood, color, emoji) {
    currentColor = color;
    erasing = false;
    // Highlight button
    document.querySelectorAll('[data-mood]').forEach(b => {
      b.classList.toggle('btn-primary', b.dataset.mood===mood);
      b.classList.toggle('btn-ghost', b.dataset.mood!==mood);
    });
    // Update swatch highlights
    document.querySelectorAll('.color-swatch').forEach(s => {
      s.classList.toggle('active', s.style.background === color || s.style.backgroundColor === color);
    });
    // Show insight
    const ins = document.getElementById('mood-insight');
    ins.style.display = 'block';
    ins.innerHTML = `<span style="color:var(--primary-light);font-weight:600;">${emoji} ${mood.charAt(0).toUpperCase()+mood.slice(1)} Mode:</span> ${MOOD_INSIGHTS[mood]}`;
    // Log mood
    const d = loadData();
    if(!d.moodHistory) d.moodHistory = [];
    const existing = d.moodHistory.find(m => m.date === todayStr());
    if(existing) existing.mood = mood; else d.moodHistory.push({ date: todayStr(), mood, color });
    if(d.moodHistory.length > 30) d.moodHistory = d.moodHistory.slice(-30);
    saveData(d);
    renderTimeline();
    renderMoodChart();
    Toast.info(`Mood set to ${mood}!`);
  }

  function addGratitude() {
    const inp = document.getElementById('gratitude-input');
    const text = inp.value.trim();
    if(!text) { Toast.warning('Write something you\'re grateful for!'); return; }
    const d = loadData();
    if(!d.gratitude) d.gratitude = [];
    d.gratitude.unshift({ text, date: new Date().toLocaleDateString() });
    if(d.gratitude.length > 30) d.gratitude = d.gratitude.slice(0,30);
    saveData(d);
    inp.value = '';
    renderGratitude();
    Gamification.addXP(5);
    Toast.success('Gratitude noted! +5 XP 🙏');
  }

  function renderGratitude() {
    const d = loadData();
    const el = document.getElementById('gratitude-list');
    if(!d.gratitude || d.gratitude.length===0) {
      el.innerHTML = '<p style="font-size:0.78rem;color:var(--text-muted);">Add 3 things you\'re grateful for today</p>';
      return;
    }
    el.innerHTML = d.gratitude.slice(0,6).map(g =>
      `<div style="padding:8px 12px;background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.2);border-radius:8px;font-size:0.82rem;color:var(--text);">
        <span style="color:var(--accent);">🙏</span> ${g.text}
        <div style="font-size:0.68rem;color:var(--text-muted);margin-top:2px;">${g.date}</div>
      </div>`
    ).join('');
  }

  function newPrompt() {
    const idx = Math.floor(Math.random()*REFLECTION_PROMPTS.length);
    document.getElementById('reflection-prompt').textContent = REFLECTION_PROMPTS[idx];
  }

  function saveReflection() {
    const text = document.getElementById('reflection-input').value.trim();
    if(!text) { Toast.warning('Write your reflection first!'); return; }
    const d = loadData();
    if(!d.reflections) d.reflections = [];
    d.reflections.unshift({ text, date: new Date().toLocaleString(), prompt: document.getElementById('reflection-prompt').textContent });
    if(d.reflections.length > 20) d.reflections = d.reflections.slice(0,20);
    saveData(d);
    document.getElementById('reflection-input').value = '';
    renderReflections();
    Gamification.addXP(10);
    Toast.success('Reflection saved! +10 XP 💭');
  }

  function renderReflections() {
    const d = loadData();
    const el = document.getElementById('reflection-history');
    if(!d.reflections || d.reflections.length===0) {
      el.innerHTML = '<p style="font-size:0.78rem;color:var(--text-muted);">No reflections yet</p>';
      return;
    }
    el.innerHTML = d.reflections.slice(0,5).map(r =>
      `<div style="padding:10px;background:var(--bg-3);border-radius:8px;">
        <p style="font-size:0.78rem;color:var(--text);margin-bottom:4px;">${r.text.substring(0,100)}${r.text.length>100?'...':''}</p>
        <span style="font-size:0.68rem;color:var(--text-muted);">${r.date}</span>
      </div>`
    ).join('');
  }

  function saveIntention() {
    const text = document.getElementById('intention-input').value.trim();
    if(!text) { Toast.warning('Type your intention!'); return; }
    const d = loadData();
    d.intention = text;
    saveData(d);
    document.getElementById('today-intention').textContent = `"${text}"`;
    document.getElementById('intention-input').value = '';
    Gamification.addXP(5);
    Toast.success('Intention set! Stay focused. ✨');
  }

  function renderTimeline() {
    const d = loadData();
    const el = document.getElementById('mood-timeline');
    const today = new Date();
    el.innerHTML = '';
    for(let i=29;i>=0;i--) {
      const date = new Date(today); date.setDate(today.getDate()-i);
      const dateStr = date.toDateString();
      const moodEntry = d.moodHistory ? d.moodHistory.find(m=>m.date===dateStr) : null;
      const dot = document.createElement('div');
      dot.title = moodEntry ? `${dateStr}: ${moodEntry.mood}` : dateStr;
      dot.style.cssText = `width:18px;height:18px;border-radius:50%;background:${moodEntry?moodEntry.color:'var(--bg-4)'};border:1px solid var(--border);cursor:default;transition:transform 0.2s;`;
      dot.addEventListener('mouseenter',()=>dot.style.transform='scale(1.4)');
      dot.addEventListener('mouseleave',()=>dot.style.transform='scale(1)');
      el.appendChild(dot);
    }
  }

  function renderMoodChart() {
    const d = loadData();
    const moodCounts = { happy:0, calm:0, anxious:0, energized:0, sad:0, grateful:0 };
    if(d.moodHistory) d.moodHistory.slice(-7).forEach(m => { if(moodCounts[m.mood]!==undefined) moodCounts[m.mood]++; });
    const ctx2 = document.getElementById('mood-chart').getContext('2d');
    if(moodChartInst) moodChartInst.destroy();
    moodChartInst = new Chart(ctx2, {
      type:'doughnut',
      data:{ labels:Object.keys(moodCounts), datasets:[{ data:Object.values(moodCounts),
        backgroundColor:['#FBBF24','#60A5FA','#F87171','#FB923C','#A78BFA','#34D399'], borderWidth:0 }] },
      options:{ responsive:true, plugins:{ legend:{ position:'bottom', labels:{ color:'#8892A4', font:{size:11} } } } }
    });
  }

  let breathingTimer=null, breathPhase=0;
  function toggleBreathing() {
    const ov = document.getElementById('breathing-overlay');
    if(ov.classList.contains('active')) {
      ov.classList.remove('active');
      clearInterval(breathingTimer);
    } else {
      ov.classList.add('active');
      const phases = ['Breathe In...','Hold...','Breathe Out...','Hold...'];
      const durations = [4000,4000,6000,2000];
      let idx=0;
      const cycle = () => {
        document.getElementById('breathing-label').textContent = phases[idx];
        breathingTimer = setTimeout(()=>{ idx=(idx+1)%4; cycle(); }, durations[idx]);
      };
      cycle();
    }
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      initCanvas();
      initColorSwatches();
      const d = loadData();
      renderGratitude();
      renderReflections();
      renderTimeline();
      renderMoodChart();
      newPrompt();
      if(d.intention) document.getElementById('today-intention').textContent = `"${d.intention}"`;
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    },
    pickColor, setBrush, setEraser, clearCanvas, saveCanvas, downloadCanvas,
    setMood, addGratitude, newPrompt, saveReflection, saveIntention, toggleBreathing
  };
})();

document.addEventListener('DOMContentLoaded', () => MoodCanvas.init());
