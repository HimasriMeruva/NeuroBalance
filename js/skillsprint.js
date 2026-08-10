/* ============================================================
   SkillSprint — Micro-learning Hub
   ============================================================ */
const QUESTIONS = {
  coding: [
    { q:'What does `typeof null` return in JavaScript?', opts:['null','object','undefined','boolean'], ans:1, exp:'A historical JavaScript bug: typeof null === "object"', diff:'easy' },
    { q:'What is the output of `console.log(0.1 + 0.2 === 0.3)` in JavaScript?', opts:['true','false','error','undefined'], ans:1, exp:'Floating-point precision means 0.1+0.2 = 0.30000000000000004', diff:'easy' },
    { q:'Which sorting algorithm has best-case O(n) time complexity?', opts:['Quicksort','Mergesort','Insertion Sort','Heapsort'], ans:2, exp:'Insertion sort is O(n) when array is already sorted', diff:'easy' },
    { q:'What does CSS `position: sticky` do?', opts:['Stays at top always','Fixes element on scroll past threshold','Removes from flow','Overlaps other elements'], ans:1, exp:'Sticky positions element relative until a scroll threshold then fixed', diff:'easy' },
    { q:'What is Big O of binary search?', opts:['O(n)','O(n²)','O(log n)','O(1)'], ans:2, exp:'Binary search halves the search space each step: O(log n)', diff:'easy' },
    { q:'Fix the bug: `for(var i=0;i<3;i++){ setTimeout(()=>console.log(i),100); }` outputs?', opts:['0 1 2','3 3 3','0 0 0','1 2 3'], ans:1, exp:'var is function-scoped; by timeout fires, loop is done, i=3', diff:'medium' },
    { q:'What pattern does REST stand for?', opts:['Real-time Event Socket Transfer','Representational State Transfer','Remote Endpoint State Tracking','Resource Entity Service Topology'], ans:1, exp:'REST = Representational State Transfer, an architectural style', diff:'medium' },
    { q:'Which data structure uses LIFO order?', opts:['Queue','Stack','Heap','Graph'], ans:1, exp:'Stack follows Last-In-First-Out (LIFO)', diff:'easy' },
    { q:'What does `git rebase` do vs `git merge`?', opts:['Same thing','Rebase rewrites history; merge preserves it','Merge deletes branch','Rebase only works remotely'], ans:1, exp:'Rebase replays commits onto target branch, creating linear history', diff:'medium' },
    { q:'In Python, what is a generator?', opts:['A class decorator','A function using yield that produces values lazily','A type annotation','A module importer'], ans:1, exp:'Generators use yield to produce values one at a time, lazily', diff:'medium' },
    { q:'What is a closure in JavaScript?', opts:['A loop construct','A function with access to its outer scope after outer function returns','An error handler','A CSS class'], ans:1, exp:'Closures capture variables from the enclosing lexical scope', diff:'hard' },
    { q:'What HTTP status code means "Too Many Requests"?', opts:['400','401','429','503'], ans:2, exp:'429 Too Many Requests is the rate-limit response code', diff:'medium' },
  ],
  vocabulary: [
    { q:'What does "EPHEMERAL" mean?', opts:['Permanent','Lasting only a short time','Very loud','Deep underground'], ans:1, exp:'Ephemeral: lasting for a very short time (from Greek ephemeros)', diff:'medium' },
    { q:'Antonym of "BENEVOLENT"?', opts:['Kind','Generous','Malevolent','Caring'], ans:2, exp:'Benevolent = kind; malevolent = wishing harm', diff:'easy' },
    { q:'Synonym of "UBIQUITOUS"?', opts:['Rare','Absent','Omnipresent','Microscopic'], ans:2, exp:'Ubiquitous means present everywhere; omnipresent is its synonym', diff:'easy' },
    { q:'What does "PERFIDIOUS" mean?', opts:['Honest','Treacherous and untrustworthy','Extremely fast','Brightly colored'], ans:1, exp:'Perfidious: guilty of betrayal or treachery', diff:'hard' },
    { q:'Word meaning "excessive pride"?', opts:['Humility','Hubris','Modesty','Empathy'], ans:1, exp:'Hubris means excessive pride or self-confidence (Greek origin)', diff:'easy' },
    { q:'"LOQUACIOUS" means?', opts:['Silent','Talkative','Angry','Humble'], ans:1, exp:'Loquacious: tending to talk a great deal', diff:'easy' },
    { q:'Antonym of "AUSTERE"?', opts:['Harsh','Severe','Luxurious','Simple'], ans:2, exp:'Austere means severe/simple; luxurious is opposite', diff:'medium' },
    { q:'"SYCOPHANT" describes?', opts:['A type of plant','A person using flattery for gain','A musical instrument','A logical fallacy'], ans:1, exp:'Sycophant: a person who acts obsequiously to gain advantage', diff:'hard' },
    { q:'What does "DILETTANTE" mean?', opts:['Expert professional','Person with superficial interest in art','Harsh critic','A type of dance'], ans:1, exp:'Dilettante: person with amateur/superficial knowledge of a subject', diff:'hard' },
    { q:'"GARRULOUS" is a synonym of?', opts:['Quiet','Mysterious','Talkative','Brave'], ans:2, exp:'Garrulous means excessively talkative, synonym of loquacious', diff:'medium' },
  ],
  aptitude: [
    { q:'Next number in series: 2, 6, 18, 54, ?', opts:['108','162','72','216'], ans:1, exp:'Each number multiplied by 3: 54×3=162', diff:'easy' },
    { q:'If 5 workers complete a job in 12 days, how many days for 3 workers?', opts:['7','20','15','18'], ans:1, exp:'5×12=60 worker-days; 60÷3=20 days', diff:'medium' },
    { q:'A train 200m long passes a pole in 10s. Speed in km/h?', opts:['60','72','80','54'], ans:1, exp:'200m/10s = 20 m/s = 72 km/h', diff:'medium' },
    { q:'Next in series: 1, 4, 9, 16, 25, ?', opts:['30','36','49','32'], ans:1, exp:'Perfect squares: 6²=36', diff:'easy' },
    { q:'If APPLE = 50, MANGO = 51, then GRAPE = ?', opts:['49','52','47','55'], ans:2, exp:'Sum of alphabetical positions: G(7)+R(18)+A(1)+P(16)+E(5)=47', diff:'hard' },
    { q:'Odd one out: 3, 5, 7, 9, 11', opts:['3','5','9','11'], ans:2, exp:'9 is not prime (9=3×3); all others are prime numbers', diff:'medium' },
    { q:'A can do work in 10 days, B in 15 days. Together in how many days?', opts:['6','12','8','5'], ans:0, exp:'Combined rate: 1/10+1/15=5/30=1/6 → 6 days', diff:'medium' },
    { q:'If all Bloops are Razzles and all Razzles are Lazzles, are all Bloops Lazzles?', opts:['Yes','No','Cannot determine','Only some'], ans:0, exp:'Transitive logic: Bloops→Razzles→Lazzles, so yes', diff:'easy' },
    { q:'Missing: 2, 3, 5, 8, 13, 21, ?', opts:['34','29','31','28'], ans:0, exp:'Fibonacci sequence: 13+21=34', diff:'easy' },
    { q:'A shopkeeper marks goods 30% above cost and gives 10% discount. Profit %?', opts:['17%','20%','15%','18%'], ans:0, exp:'If cost=100, marked=130, selling=117, profit=17%', diff:'hard' },
  ],
  gk: [
    { q:'What is the largest planet in our solar system?', opts:['Saturn','Jupiter','Neptune','Uranus'], ans:1, exp:'Jupiter is the largest planet, with mass greater than all others combined', diff:'easy' },
    { q:'In what year did World War II end?', opts:['1943','1944','1945','1946'], ans:2, exp:'WWII ended in 1945: VE Day (May 8) and VJ Day (August 15)', diff:'easy' },
    { q:'Which country has the largest proven oil reserves?', opts:['Saudi Arabia','Russia','USA','Venezuela'], ans:3, exp:'Venezuela holds the largest proven reserves (~300 billion barrels)', diff:'hard' },
    { q:'What is the speed of light in vacuum (approx)?', opts:['300,000 km/s','150,000 km/s','3,000 km/s','30,000 km/s'], ans:0, exp:'Speed of light ≈ 299,792 km/s ≈ 300,000 km/s', diff:'easy' },
    { q:'Which element has atomic number 79?', opts:['Silver','Platinum','Gold','Copper'], ans:2, exp:'Gold (Au) has atomic number 79', diff:'medium' },
    { q:'Who wrote "A Brief History of Time"?', opts:['Carl Sagan','Neil deGrasse Tyson','Stephen Hawking','Richard Feynman'], ans:2, exp:'Stephen Hawking wrote A Brief History of Time (1988)', diff:'easy' },
    { q:'Which is the smallest country by area?', opts:['Monaco','San Marino','Vatican City','Liechtenstein'], ans:2, exp:'Vatican City at ~0.44 km² is the smallest country', diff:'easy' },
    { q:'What is the chemical formula for table salt?', opts:['NaCl','KCl','CaCl₂','MgCl₂'], ans:0, exp:'Table salt is sodium chloride: NaCl', diff:'easy' },
    { q:'Which river is the longest in the world?', opts:['Amazon','Congo','Mississippi','Nile'], ans:3, exp:'The Nile River (6,650 km) is generally considered the longest', diff:'easy' },
    { q:'Photosynthesis converts CO₂ and water into what using sunlight?', opts:['Protein and oxygen','Glucose and oxygen','Glucose and CO₂','Fat and water'], ans:1, exp:'6CO₂ + 6H₂O + light → C₆H₁₂O₆ (glucose) + 6O₂', diff:'easy' },
  ],
  language: [
    { q:'How do you say "Hello" in Spanish?', opts:['Bonjour','Hola','Ciao','Hallo'], ans:1, exp:'Hola is Hello in Spanish', diff:'easy' },
    { q:'"Merci beaucoup" means what in English?', opts:['Good morning','Excuse me','Thank you very much','Please help me'], ans:2, exp:'Merci beaucoup (French) = Thank you very much', diff:'easy' },
    { q:'In Spanish, "¿Dónde está el baño?" means?', opts:['What is your name?','Where is the bathroom?','How much does this cost?','Can I have water?'], ans:1, exp:'¿Dónde está el baño? = Where is the bathroom?', diff:'easy' },
    { q:'What does "Au revoir" mean?', opts:['Hello','Thank you','Goodbye','Please'], ans:2, exp:'Au revoir (French) = Goodbye / Until we see again', diff:'easy' },
    { q:'"Je m\'appelle" in French means?', opts:['I am going','My name is','I am hungry','I want'], ans:1, exp:'Je m\'appelle... = My name is...', diff:'easy' },
    { q:'How do you say "I love you" in Spanish?', opts:['Te quiero / Te amo','Me gusta','Yo soy','Mucho gusto'], ans:0, exp:'Te quiero and Te amo both express love in Spanish', diff:'easy' },
    { q:'"Gracias" means?', opts:['Please','You\'re welcome','Thank you','Excuse me'], ans:2, exp:'Gracias (Spanish) = Thank you', diff:'easy' },
    { q:'What is "bread" in French?', opts:['Fromage','Pain','Lait','Eau'], ans:1, exp:'Pain (pronounced "pan") = bread in French', diff:'medium' },
    { q:'"Buenos días" means?', opts:['Good night','Good evening','Good morning','Good afternoon'], ans:2, exp:'Buenos días (Spanish) = Good morning', diff:'easy' },
    { q:'How do you say "water" in Spanish?', opts:['Vino','Leche','Agua','Jugo'], ans:2, exp:'Agua = water in Spanish', diff:'easy' },
  ]
};

const TRACK_INFO = {
  coding:     { label:'💻 Coding Puzzles',   desc:'Logic, output prediction, and debugging challenges', icon:'fa-code',     color:'purple' },
  vocabulary: { label:'📚 Vocabulary Quiz',  desc:'Definitions, antonyms, synonyms and word mastery',  icon:'fa-book',     color:'cyan'   },
  aptitude:   { label:'🧠 Aptitude Tests',   desc:'Number series, logical reasoning, math puzzles',    icon:'fa-brain',    color:'green'  },
  gk:         { label:'🌍 General Knowledge',desc:'Science, history, geography and world affairs',      icon:'fa-globe',    color:'orange' },
  language:   { label:'🌐 Language Learning',desc:'Spanish and French basic phrases and vocabulary',    icon:'fa-language', color:'red'    },
};

const SkillSprint = (() => {
  let state = {
    currentTrack: 'coding',
    quiz: null, // { questions, current, score, correct, wrong, diff }
    timer: null,
    timerVal: 30,
    sprintMode: false,
  };

  function loadData() {
    return Store.get('skillsprint', {
      totalAnswered: 0, totalCorrect: 0,
      streak: 0, bestStreak: 0, lastDate: null,
      trackStats: { coding:{answered:0,correct:0}, vocabulary:{answered:0,correct:0}, aptitude:{answered:0,correct:0}, gk:{answered:0,correct:0}, language:{answered:0,correct:0} },
      weeklyData: [0,0,0,0,0,0,0],
      dailyCount: 0, dailyDate: null,
    });
  }

  function saveData(d) { Store.set('skillsprint', d); }

  function todayStr() { return new Date().toDateString(); }

  function checkDailyReset(d) {
    if (d.dailyDate !== todayStr()) { d.dailyCount = 0; d.dailyDate = todayStr(); }
    return d;
  }

  function updateStreak(d) {
    const yesterday = new Date(Date.now()-86400000).toDateString();
    if (d.lastDate === todayStr()) return d;
    if (d.lastDate === yesterday) { d.streak++; } else { d.streak = 1; }
    if (d.streak > d.bestStreak) d.bestStreak = d.streak;
    d.lastDate = todayStr();
    return d;
  }

  function render() {
    let d = loadData(); d = checkDailyReset(d);
    const total = d.totalAnswered;
    const acc = total > 0 ? Math.round(d.totalCorrect/total*100) : 0;
    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-accuracy').textContent = acc+'%';
    document.getElementById('stat-daily').textContent = `${d.dailyCount}/10`;
    document.getElementById('stat-best-streak').textContent = d.bestStreak;
    document.getElementById('xp-val').textContent = Gamification.getProfile().xp;
    document.getElementById('streak-val').textContent = d.streak;
    // daily progress
    const dp = Math.min(100, d.dailyCount/10*100);
    document.getElementById('daily-progress-fill').style.width = dp+'%';
    document.getElementById('daily-goal-tag').textContent = `${d.dailyCount} / 10 Questions`;
    renderTrackInfo();
    renderTracksOverview(d);
    renderAIRec(d);
    renderWeeklyChart(d);
  }

  function renderTrackInfo() {
    const info = TRACK_INFO[state.currentTrack];
    document.getElementById('track-title').textContent = info.label;
    document.getElementById('track-desc').textContent = info.desc;
    const d = loadData();
    const ts = d.trackStats[state.currentTrack];
    const mastery = ts.answered > 0 ? Math.round(ts.correct/ts.answered*100) : 0;
    document.getElementById('track-mastery').textContent = mastery+'%';
    document.getElementById('track-progress-fill').style.width = mastery+'%';
  }

  function renderTracksOverview(d) {
    const el = document.getElementById('tracks-overview');
    el.innerHTML = Object.entries(TRACK_INFO).map(([key,info]) => {
      const ts = d.trackStats[key];
      const mastery = ts.answered > 0 ? Math.round(ts.correct/ts.answered*100) : 0;
      const acc = ts.answered > 0 ? Math.round(ts.correct/ts.answered*100) : 0;
      return `<div style="display:flex;align-items:center;gap:16px;margin-bottom:14px;">
        <span style="font-size:1.3rem;min-width:32px;">${info.label.split(' ')[0]}</span>
        <div style="flex:1;">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:600;margin-bottom:4px;">
            <span style="color:var(--text);">${info.label.substring(3)}</span>
            <span style="color:var(--text-muted);">${ts.answered} answered · ${acc}% accuracy</span>
          </div>
          <div class="feat-progress-track"><div class="feat-progress-fill ${info.color}" style="width:${mastery}%"></div></div>
        </div>
        <span class="tag ${info.color}">${mastery}%</span>
      </div>`;
    }).join('');
  }

  function renderAIRec(d) {
    let weakest = null, weakestAcc = 101;
    Object.entries(d.trackStats).forEach(([key,ts]) => {
      const acc = ts.answered > 0 ? ts.correct/ts.answered*100 : 0;
      if (acc < weakestAcc) { weakestAcc = acc; weakest = key; }
    });
    const info = weakest ? TRACK_INFO[weakest] : null;
    document.getElementById('ai-recommendation').textContent =
      info ? `💡 AI Recommendation: Focus on ${info.label.substring(3)} (${Math.round(weakestAcc)}% accuracy) to improve fastest!`
           : '💡 AI Recommendation: Start with any track to build your learning streak!';
  }

  let weeklyChartInst = null;
  function renderWeeklyChart(d) {
    const ctx = document.getElementById('weekly-chart').getContext('2d');
    const labels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const today = new Date().getDay();
    const reordered = [];
    for(let i=0;i<7;i++) reordered.push(labels[(today-6+i+7)%7]);
    if (weeklyChartInst) weeklyChartInst.destroy();
    weeklyChartInst = new Chart(ctx, {
      type:'bar', data:{ labels:reordered,
        datasets:[{ data:d.weeklyData, backgroundColor:'rgba(99,102,241,0.6)', borderColor:'#6366F1', borderWidth:1, borderRadius:4 }]
      },
      options:{ responsive:true, plugins:{legend:{display:false}},
        scales:{ y:{beginAtZero:true,ticks:{color:'#8892A4',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}}, x:{ticks:{color:'#8892A4',font:{size:10}},grid:{display:false}} }
      }
    });
  }

  function selectTrack(track, btn) {
    state.currentTrack = track;
    document.querySelectorAll('.feat-tab').forEach(t=>t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    renderTrackInfo();
  }

  function getQuestions(track, diff) {
    let pool = QUESTIONS[track].filter(q => diff === 'all' || q.diff === diff);
    if(pool.length === 0) pool = QUESTIONS[track];
    return shuffleArr([...pool]).slice(0, 5);
  }

  function shuffleArr(arr) {
    for(let i=arr.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; }
    return arr;
  }

  function startQuiz(diff) {
    const qs = getQuestions(state.currentTrack, diff);
    state.quiz = { questions:qs, current:0, score:0, correct:0, wrong:0, diff, track:state.currentTrack };
    state.sprintMode = false;
    document.getElementById('quiz-area').style.display = 'block';
    document.getElementById('quiz-area').scrollIntoView({behavior:'smooth'});
    document.getElementById('quiz-track-label').textContent = TRACK_INFO[state.currentTrack].label.substring(3);
    document.getElementById('quiz-diff-label').textContent = diff.charAt(0).toUpperCase()+diff.slice(1);
    renderQuestion();
  }

  function startSprint() {
    const allQ = [];
    Object.keys(QUESTIONS).forEach(t => allQ.push(...QUESTIONS[t]));
    const qs = shuffleArr([...allQ]).slice(0, 5);
    state.quiz = { questions:qs, current:0, score:0, correct:0, wrong:0, diff:'sprint', track:'mixed' };
    state.sprintMode = true;
    document.getElementById('quiz-area').style.display = 'block';
    document.getElementById('quiz-area').scrollIntoView({behavior:'smooth'});
    document.getElementById('quiz-track-label').textContent = 'Sprint Mix';
    document.getElementById('quiz-diff-label').textContent = 'Sprint';
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.quiz.questions[state.quiz.current];
    document.getElementById('q-num').textContent = state.quiz.current+1;
    document.getElementById('q-total').textContent = state.quiz.questions.length;
    document.getElementById('question-text').textContent = q.q;
    document.getElementById('explanation-box').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    const grid = document.getElementById('options-grid');
    grid.innerHTML = q.opts.map((opt,i) =>
      `<button class="option-btn" onclick="SkillSprint.answer(${i})">${opt}</button>`
    ).join('');
    startTimer();
  }

  function startTimer() {
    clearInterval(state.timer);
    state.timerVal = 30;
    updateTimerUI(30);
    state.timer = setInterval(() => {
      state.timerVal--;
      updateTimerUI(state.timerVal);
      if(state.timerVal <= 0) { clearInterval(state.timer); timeUp(); }
    }, 1000);
  }

  function updateTimerUI(val) {
    document.getElementById('timer-val').textContent = val;
    document.getElementById('timer-bar').style.width = (val/30*100)+'%';
    const color = val > 15 ? 'var(--accent)' : val > 8 ? 'var(--warning)' : 'var(--danger)';
    document.getElementById('timer-val').style.color = color;
    document.getElementById('timer-bar').style.background = color;
  }

  function timeUp() {
    const q = state.quiz.questions[state.quiz.current];
    showFeedback(false);
    highlightAnswer(q.ans, -1);
    showExplanation(q.exp);
    document.getElementById('next-btn').style.display = 'inline-flex';
    state.quiz.wrong++;
    recordAnswer(false);
  }

  function answer(idx) {
    clearInterval(state.timer);
    const q = state.quiz.questions[state.quiz.current];
    const correct = idx === q.ans;
    highlightAnswer(q.ans, idx);
    showFeedback(correct);
    showExplanation(q.exp);
    document.getElementById('next-btn').style.display = 'inline-flex';
    if(correct) state.quiz.correct++; else state.quiz.wrong++;
    recordAnswer(correct);
  }

  function highlightAnswer(correctIdx, selectedIdx) {
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach((b,i) => {
      b.disabled = true;
      if(i === correctIdx) b.classList.add('correct');
      else if(i === selectedIdx && selectedIdx !== correctIdx) b.classList.add('wrong');
    });
  }

  function showFeedback(correct) {
    const ov = document.getElementById('feedback-overlay');
    document.getElementById('feedback-icon').textContent = correct ? '✅' : '❌';
    ov.classList.add('show');
    setTimeout(() => ov.classList.remove('show'), 900);
  }

  function showExplanation(exp) {
    document.getElementById('explanation-text').textContent = exp;
    document.getElementById('explanation-box').style.display = 'block';
  }

  function recordAnswer(correct) {
    let d = loadData(); d = checkDailyReset(d);
    d.totalAnswered++;
    if(correct) d.totalCorrect++;
    d.dailyCount = Math.min(d.dailyCount+1, 999);
    if(d.trackStats[state.quiz.track]) {
      d.trackStats[state.quiz.track].answered++;
      if(correct) d.trackStats[state.quiz.track].correct++;
    }
    const dayIdx = new Date().getDay();
    if(!d.weeklyData) d.weeklyData = [0,0,0,0,0,0,0];
    d.weeklyData[dayIdx]++;
    d = updateStreak(d);
    if(d.dailyCount >= 10) {
      Gamification.addXP(50);
      Toast.success('🎯 Daily goal reached! +50 bonus XP!');
    }
    saveData(d);
    if(correct) Gamification.addXP(10);
    render();
  }

  function nextQuestion() {
    state.quiz.current++;
    if(state.quiz.current >= state.quiz.questions.length) { endQuiz(true); return; }
    renderQuestion();
  }

  function endQuiz(completed) {
    clearInterval(state.timer);
    if(completed) {
      const pct = Math.round(state.quiz.correct / state.quiz.questions.length * 100);
      Toast.success(`Quiz done! ${state.quiz.correct}/${state.quiz.questions.length} correct (${pct}%)`);
      if(pct === 100) Gamification.addXP(25);
    }
    document.getElementById('quiz-area').style.display = 'none';
    render();
  }

  function showLeaderboard() {
    const d = loadData();
    const tracks = Object.entries(d.trackStats).map(([key,ts]) => ({
      name: TRACK_INFO[key].label, answered: ts.answered,
      accuracy: ts.answered>0 ? Math.round(ts.correct/ts.answered*100) : 0
    })).sort((a,b)=>b.accuracy-a.accuracy);
    document.getElementById('leaderboard-content').innerHTML = `
      <div style="margin-bottom:20px;">
        <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:12px;">Your Personal Bests by Track</div>
        ${tracks.map((t,i) => `
          <div style="display:flex;align-items:center;gap:12px;padding:10px;background:var(--bg-3);border-radius:10px;margin-bottom:8px;">
            <span style="font-size:1.2rem;">${['🥇','🥈','🥉','4️⃣','5️⃣'][i]}</span>
            <span style="flex:1;font-size:0.85rem;font-weight:600;">${t.name}</span>
            <span class="tag purple">${t.accuracy}% acc</span>
            <span class="feat-xp-pill">${t.answered} answered</span>
          </div>`).join('')}
      </div>
      <div class="feat-stat-row">
        <div class="feat-stat"><div class="feat-stat-value">${d.bestStreak}</div><div class="feat-stat-label">Best Streak</div></div>
        <div class="feat-stat"><div class="feat-stat-value">${d.totalAnswered}</div><div class="feat-stat-label">Total Q</div></div>
        <div class="feat-stat"><div class="feat-stat-value">${d.totalAnswered>0?Math.round(d.totalCorrect/d.totalAnswered*100):0}%</div><div class="feat-stat-label">Overall Acc</div></div>
      </div>`;
    document.getElementById('leaderboard-modal').classList.add('open');
  }

  return { init(){
    if(!Auth.requireAuth()) return;
    render();
    document.getElementById('topbar-menu-btn')?.addEventListener('click', ()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
    document.getElementById('sidebar-close')?.addEventListener('click', ()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    document.getElementById('sidebar-overlay')?.addEventListener('click', ()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
  }, selectTrack, startQuiz, startSprint, answer, nextQuestion, endQuiz, showLeaderboard };
})();

document.addEventListener('DOMContentLoaded', () => SkillSprint.init());
