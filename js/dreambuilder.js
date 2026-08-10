/* ============================================================
   DreamBuilder — Goal Setting + AI Wellness Connection
   ============================================================ */
const MOTIVATIONAL_QUOTES = {
  career:    ["Your career is your story. Write it boldly.", "Every skill you build is a door you open.", "The best investment is in yourself.","Hard work beats talent when talent doesn't work hard."],
  education: ["Knowledge is the one thing no one can take from you.", "Learning is not attained by chance — it must be sought with ardor.", "Education is the passport to the future.", "The more you learn, the more you earn."],
  skills:    ["A skill mastered is freedom earned.", "Skills outlive circumstances.", "The expert in anything was once a beginner.", "Competence is confidence."],
  personal:  ["Your peace is more important than drama.", "Grow through what you go through.", "Self-care is not selfish.", "The relationship with yourself sets the tone for all others."]
};

const CATEGORY_ICONS = { career:'💼', education:'📚', skills:'⚡', personal:'💙' };
let selectedCategory = 'personal', editingGoalId = null, currentFilter = 'all';

function loadGoals() { return Store.get('dreambuilder_goals', []); }
function saveGoals(g) { Store.set('dreambuilder_goals', g); }

function calcDaysLeft(deadline) {
  if(!deadline) return null;
  const diff = new Date(deadline) - new Date();
  return Math.ceil(diff/86400000);
}

function renderGoals(filter) {
  let goals = loadGoals();
  if(filter && filter !== 'all') goals = goals.filter(g=>g.category===filter);
  const grid = document.getElementById('goals-grid');
  const empty = document.getElementById('no-goals');
  if(goals.length===0) { grid.style.display='none'; empty.style.display='block'; return; }
  grid.style.display='grid'; empty.style.display='none';
  grid.innerHTML = goals.map(g => {
    const daysLeft = calcDaysLeft(g.deadline);
    const done = (g.milestones||[]).filter(m=>m.done).length;
    const total = (g.milestones||[]).length;
    const pct = total>0 ? Math.round(done/total*100) : 0;
    const catIcon = CATEGORY_ICONS[g.category]||'⭐';
    return `<div class="feat-card" style="cursor:pointer;border-left:3px solid ${g.color||'var(--primary)'};" onclick="DreamBuilder.openGoalDetail('${g.id}')">
      <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div style="font-size:2rem;line-height:1;">${g.icon||catIcon}</div>
        <div style="flex:1;">
          <div style="font-size:0.95rem;font-weight:700;color:var(--text);">${g.title}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">${g.description?.substring(0,60)||''}</div>
        </div>
        <button onclick="event.stopPropagation();DreamBuilder.deleteGoal('${g.id}')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.85rem;" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
      <div class="feat-progress" style="margin-bottom:10px;">
        <div class="feat-progress-label"><span>${done}/${total} milestones</span><span>${pct}%</span></div>
        <div class="feat-progress-track"><div class="feat-progress-fill" style="width:${pct}%;background:${g.color||'var(--primary)'};"></div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <span class="tag ${g.category==='career'?'purple':g.category==='education'?'cyan':g.category==='skills'?'orange':'green'}">${catIcon} ${g.category}</span>
        ${daysLeft!==null ? `<span class="tag ${daysLeft<7?'red':daysLeft<30?'orange':'green'}">${daysLeft>0?daysLeft+' days left':'Overdue'}</span>` : ''}
        ${pct===100 ? '<span class="tag green">✅ Complete</span>' : ''}
      </div>
    </div>`;
  }).join('');
  renderMatrix(loadGoals());
  renderGantt(loadGoals());
}

function renderMatrix(goals) {
  const buckets = { ui:[], i:[], u:[], lt:[] };
  goals.forEach(g => { if(buckets[g.priority]) buckets[g.priority].push(g.title); });
  ['ui','i','u','lt'].forEach(k => {
    const el = document.getElementById('matrix-'+k);
    if(!el) return;
    el.innerHTML = buckets[k].length ? buckets[k].map(t=>`<div style="font-size:0.75rem;color:var(--text);padding:3px 0;border-bottom:1px solid var(--border);">${t}</div>`).join('') : '<div style="font-size:0.72rem;color:var(--text-muted);">None</div>';
  });
}

function renderGantt(goals) {
  const el = document.getElementById('gantt-chart');
  if(!goals.length) { el.innerHTML='<p style="font-size:0.82rem;color:var(--text-muted);">Add goals to see timeline</p>'; return; }
  const now = new Date();
  el.innerHTML = goals.slice(0,6).map(g => {
    const start = new Date(g.createdAt||now);
    const end = g.deadline ? new Date(g.deadline) : new Date(now.getTime()+30*86400000);
    const total = (end-start)/86400000;
    const elapsed = (now-start)/86400000;
    const pct = Math.max(2, Math.min(100, Math.round(elapsed/total*100)));
    const done = (g.milestones||[]).filter(m=>m.done).length;
    const mPct = (g.milestones||[]).length>0 ? Math.round(done/(g.milestones.length)*100) : 0;
    return `<div class="gantt-row">
      <span class="gantt-label" style="font-size:0.75rem;">${g.icon||''} ${g.title.substring(0,18)}</span>
      <div class="gantt-track">
        <div class="gantt-fill" style="width:${Math.max(mPct,5)}%;background:${g.color||'var(--primary)'};">${mPct}%</div>
      </div>
    </div>`;
  }).join('');
}

const DreamBuilder = (() => {
  function openGoalWizard(id) {
    editingGoalId = id||null;
    const modal = document.getElementById('goal-modal');
    document.getElementById('modal-goal-title').textContent = id ? '✏️ Edit Goal' : '✨ Create New Goal';
    if(id) {
      const g = loadGoals().find(g=>g.id===id);
      if(g) {
        document.getElementById('goal-title').value = g.title;
        document.getElementById('goal-desc').value = g.description||'';
        document.getElementById('goal-deadline').value = g.deadline||'';
        document.getElementById('goal-daily').value = g.dailyHours||1;
        document.getElementById('goal-icon').value = g.icon||'';
        document.getElementById('goal-color').value = g.color||'#6366F1';
        document.getElementById('goal-priority').value = g.priority||'lt';
        document.getElementById('goal-milestones').value = (g.milestones||[]).map(m=>m.text).join('\n');
        selectedCategory = g.category||'personal';
        document.querySelectorAll('[data-cat]').forEach(b=>{ b.classList.toggle('btn-primary',b.dataset.cat===selectedCategory); b.classList.toggle('btn-ghost',b.dataset.cat!==selectedCategory); });
      }
    } else {
      ['goal-title','goal-desc','goal-milestones'].forEach(id=>document.getElementById(id).value='');
      document.getElementById('goal-deadline').value='';
      document.getElementById('goal-daily').value='1';
      document.getElementById('goal-icon').value='';
    }
    showQuote(selectedCategory);
    modal.classList.add('open');
  }

  function selectCat(cat, btn) {
    selectedCategory = cat;
    document.querySelectorAll('[data-cat]').forEach(b=>{ b.classList.toggle('btn-primary',b.dataset.cat===cat); b.classList.toggle('btn-ghost',b.dataset.cat!==cat); });
    showQuote(cat);
  }

  function showQuote(cat) {
    const quotes = MOTIVATIONAL_QUOTES[cat]||[];
    const q = quotes[Math.floor(Math.random()*quotes.length)];
    const el = document.getElementById('goal-ai-quote');
    el.style.display='block'; el.textContent=`💡 "${q}"`;
  }

  function saveGoal() {
    const title = document.getElementById('goal-title').value.trim();
    if(!title) { Toast.warning('Enter a goal title!'); return; }
    const milestoneLines = document.getElementById('goal-milestones').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,5);
    const goals = loadGoals();
    if(editingGoalId) {
      const idx = goals.findIndex(g=>g.id===editingGoalId);
      if(idx>=0) {
        const existingMs = goals[idx].milestones||[];
        goals[idx] = { ...goals[idx],
          title, description:document.getElementById('goal-desc').value,
          deadline:document.getElementById('goal-deadline').value,
          dailyHours:parseFloat(document.getElementById('goal-daily').value)||1,
          icon:document.getElementById('goal-icon').value, color:document.getElementById('goal-color').value,
          priority:document.getElementById('goal-priority').value, category:selectedCategory,
          milestones:milestoneLines.map((t,i)=>({ text:t, done: existingMs[i]?.done||false }))
        };
        Toast.success('Goal updated!');
      }
    } else {
      goals.push({
        id:'g'+Date.now(), title, description:document.getElementById('goal-desc').value,
        deadline:document.getElementById('goal-deadline').value,
        dailyHours:parseFloat(document.getElementById('goal-daily').value)||1,
        icon:document.getElementById('goal-icon').value||CATEGORY_ICONS[selectedCategory],
        color:document.getElementById('goal-color').value, priority:document.getElementById('goal-priority').value,
        category:selectedCategory, milestones:milestoneLines.map(t=>({text:t,done:false})),
        createdAt:new Date().toISOString(), progress:0
      });
      Gamification.addXP(20);
      Toast.success('Goal created! +20 XP 🚀');
    }
    saveGoals(goals);
    document.getElementById('goal-modal').classList.remove('open');
    renderGoals(currentFilter);
  }

  function deleteGoal(id) {
    if(!confirm('Delete this goal?')) return;
    saveGoals(loadGoals().filter(g=>g.id!==id));
    renderGoals(currentFilter); Toast.info('Goal deleted');
  }

  function openGoalDetail(id) {
    const g = loadGoals().find(g=>g.id===id);
    if(!g) return;
    document.getElementById('detail-goal-title').textContent = `${g.icon||''} ${g.title}`;
    const daysLeft = calcDaysLeft(g.deadline);
    const dailyH = g.dailyHours||1;
    const daysLeftNum = daysLeft||30;
    const totalHours = Math.round(dailyH * daysLeftNum);
    document.getElementById('goal-detail-body').innerHTML = `
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:16px;">${g.description||''}</p>
      <div class="feat-stat-row" style="margin-bottom:16px;">
        <div class="feat-stat"><div class="feat-stat-value">${daysLeft!==null?(daysLeft>0?daysLeft:'0'):'—'}</div><div class="feat-stat-label">Days Left</div></div>
        <div class="feat-stat"><div class="feat-stat-value">${dailyH}h</div><div class="feat-stat-label">Daily Target</div></div>
        <div class="feat-stat"><div class="feat-stat-value">${totalHours}h</div><div class="feat-stat-label">Total Hours Needed</div></div>
      </div>
      <div style="padding:12px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:10px;margin-bottom:16px;font-size:0.83rem;color:var(--warning);">
        ⚡ If you reduce screen time by 2h/day, you free <strong>${Math.min(totalHours,60)}h/month</strong> — enough to complete ${Math.floor(60/dailyH/30)} months of this goal!
      </div>
      <div style="font-weight:700;margin-bottom:10px;font-size:0.9rem;">Milestones</div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px;" id="milestone-list-${id}">
        ${(g.milestones||[]).map((m,i)=>`
          <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg-3);border-radius:8px;">
            <input type="checkbox" ${m.done?'checked':''} onchange="DreamBuilder.toggleMilestone('${id}',${i})" style="width:16px;height:16px;accent-color:var(--primary);cursor:pointer;"/>
            <span style="font-size:0.85rem;color:var(--text);${m.done?'text-decoration:line-through;opacity:0.6':''}">${m.text}</span>
          </div>`).join('')}
      </div>
      <div style="font-weight:700;margin-bottom:10px;font-size:0.9rem;">Weekly Review</div>
      <div style="padding:12px;background:var(--bg-3);border-radius:10px;font-size:0.83rem;color:var(--text-muted);">
        Did you work toward "${g.title}" this week? Keep consistent — every daily action compounds.
      </div>
      <div style="display:flex;gap:8px;margin-top:16px;">
        <button class="btn btn-primary btn-sm" onclick="DreamBuilder.openGoalWizard('${id}');document.getElementById('goal-detail-modal').classList.remove('open')"><i class="fas fa-edit"></i> Edit</button>
        <button class="btn btn-ghost btn-sm" onclick="document.getElementById('goal-detail-modal').classList.remove('open')">Close</button>
      </div>`;
    document.getElementById('goal-detail-modal').classList.add('open');
  }

  function toggleMilestone(goalId, mIdx) {
    const goals = loadGoals();
    const g = goals.find(g=>g.id===goalId);
    if(!g || !g.milestones[mIdx]) return;
    g.milestones[mIdx].done = !g.milestones[mIdx].done;
    const allDone = g.milestones.every(m=>m.done);
    saveGoals(goals);
    if(allDone) { celebrate(); Toast.success('🎉 Goal completed! Amazing work!'); Gamification.addXP(100); }
    else { Gamification.addXP(10); }
    openGoalDetail(goalId);
    renderGoals(currentFilter);
  }

  function celebrate() {
    for(let i=0;i<60;i++) {
      const p = document.createElement('div');
      p.className = 'confetti-particle';
      p.style.cssText = `left:${Math.random()*100}vw;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;background:${['#6366F1','#06B6D4','#10B981','#F59E0B','#F43F5E'][Math.floor(Math.random()*5)]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*0.5}s;`;
      document.body.appendChild(p);
      setTimeout(()=>p.remove(), 4500);
    }
  }

  function filterGoals(cat, btn) {
    currentFilter = cat;
    document.querySelectorAll('.feat-tab').forEach(t=>t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    renderGoals(cat);
  }

  function calcTimeFreed(val) {
    const h = parseFloat(val);
    document.getElementById('freed-daily').textContent = h+'h';
    document.getElementById('freed-monthly').textContent = Math.round(h*30)+'h';
    document.getElementById('freed-yearly').textContent = Math.round(h*365)+'h';
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      renderGoals('all');
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    },
    openGoalWizard, selectCat, saveGoal, deleteGoal, openGoalDetail,
    toggleMilestone, filterGoals, calcTimeFreed
  };
})();

document.addEventListener('DOMContentLoaded', () => DreamBuilder.init());
