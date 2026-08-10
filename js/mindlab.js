/* ============================================================
   MindLab — Daily Logic & IQ Challenges
   ============================================================ */
const PUZZLES = [
  // Riddles
  { id:'r1', cat:'riddle', q:'I have cities but no houses, mountains but no trees, water but no fish. What am I?', opts:['A Dream','A Map','A Painting','A Cloud'], ans:1, diff:2, exp:'A map shows geographical features without containing them physically.',
    hints:['Think about something you use for navigation','It shows the world without being the world','You unfold it to find directions'] },
  { id:'r2', cat:'riddle', q:'The more you take, the more you leave behind. What am I?', opts:['Memories','Footsteps','Time','Words'], ans:1, diff:1, exp:'Footsteps: the more steps you take, the more footsteps you leave behind.',
    hints:['Think about walking','Something physical that remains','Each action leaves a trace'] },
  { id:'r3', cat:'riddle', q:'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?', opts:['A Shadow','A Flame','An Echo','A Dream'], ans:2, diff:3, exp:'An echo: bounces sound off surfaces, "speaking" without a mouth.',
    hints:['Think about sound','It involves repetition','Mountains are often associated with it'] },
  { id:'r4', cat:'riddle', q:'What has keys but no locks, space but no room, and you can enter but can\'t go inside?', opts:['A Clock','A Keyboard','A Map','A Book'], ans:1, diff:2, exp:'A keyboard: has keys, a space bar, and an Enter key.',
    hints:['Think about computers','You use it every day','It has a space bar'] },
  { id:'r5', cat:'riddle', q:'I have a head and a tail, but no body. What am I?', opts:['A Snake','A Coin','A Needle','A Hammer'], ans:1, diff:1, exp:'A coin has a "head" (front) and "tail" (back) but no body.',
    hints:['Think about money','You flip this','It has two sides'] },
  { id:'r6', cat:'riddle', q:'The person who makes it, sells it. The person who buys it never uses it. The person who uses it doesn\'t know they\'re using it. What is it?', opts:['Glasses','A Coffin','A Lock','Perfume'], ans:1, diff:4, exp:'A coffin: made by a carpenter, bought by the bereaved, used by the deceased.',
    hints:['It involves three different people','Think about what we never see ourselves use','A carpenter makes it'] },
  { id:'r7', cat:'riddle', q:'What comes once in a minute, twice in a moment, but never in a thousand years?', opts:['Time','A Wish','The letter M','A Heartbeat'], ans:2, diff:3, exp:'The letter M appears once in "minute," twice in "moment," and never in "a thousand years."',
    hints:['Think about the letters, not the meaning','Count the letters in each word','Look at the words themselves'] },
  { id:'r8', cat:'riddle', q:'I\'m not alive, but I can die. I\'m not a person, but I can run. What am I?', opts:['Time','A River','A Battery','A Clock'], ans:3, diff:3, exp:'A clock "runs" and its battery can "die."',
    hints:['Think about time-telling devices','It can run out of power','You wear it on your wrist'] },
  // Numbers
  { id:'n1', cat:'number', q:'What is the missing number? 2, 6, 12, 20, 30, ?', opts:['40','42','44','48'], ans:1, diff:2, exp:'Differences: 4,6,8,10,12... so 30+12=42.',
    hints:['Look at the differences between terms','The differences form a pattern','The differences increase by 2 each time'] },
  { id:'n2', cat:'number', q:'If a clock shows 3:15, what is the angle between the minute and hour hand?', opts:['0°','7.5°','15°','22.5°'], ans:1, diff:4, exp:'At 3:15: minute hand at 90°. Hour hand at 90°+(15/60)×30°=97.5°. Difference=7.5°.',
    hints:['The hour hand moves as minutes pass','At exactly 3:00 both hands are at 90°','The hour hand moves 0.5° per minute'] },
  { id:'n3', cat:'number', q:'Complete the series: 1, 1, 2, 3, 5, 8, 13, ?', opts:['20','21','22','18'], ans:1, diff:1, exp:'Fibonacci: each number is sum of the two before. 8+13=21.',
    hints:['Each number relates to the two before it','Add consecutive terms','This is a famous mathematical sequence'] },
  { id:'n4', cat:'number', q:'If 5+3=28, 9+1=810, 8+6=214, then 5+4=?', opts:['19','20','21','910'], ans:0, diff:3, exp:'Pattern: (A-B)(A+B). 5-4=1, 5+4=9, so answer is 19.',
    hints:['Look at both the difference and sum','The first digit is A-B','The second digit is A+B'] },
  { id:'n5', cat:'number', q:'What is the next number? 3, 9, 27, 81, ?', opts:['162','243','144','216'], ans:1, diff:1, exp:'Each term multiplied by 3 (powers of 3). 81×3=243.',
    hints:['What operation transforms each term?','3¹, 3², 3³...','This is a geometric sequence'] },
  { id:'n6', cat:'number', q:'In a race, if you overtake the person in 2nd place, what place are you in?', opts:['1st','2nd','3rd','4th'], ans:1, diff:1, exp:'You take 2nd place — you can\'t overtake the person in 1st by passing 2nd.',
    hints:['Think carefully about what "overtake" means','You are now where they were','You didn\'t pass 1st place'] },
  { id:'n7', cat:'number', q:'How many squares are in a 4×4 chessboard grid?', opts:['16','17','24','30'], ans:3, diff:4, exp:'1×1:16, 2×2:9, 3×3:4, 4×4:1. Total=30.',
    hints:['Count all sizes of squares, not just 1×1','There are also 2×2, 3×3 and 4×4 squares','Smaller grids fit inside larger ones'] },
  // Teasers
  { id:'t1', cat:'teaser', q:'A rooster lays an egg on the peak of a roof. Which way does it roll?', opts:['Left','Right','Down the slope','Roosters don\'t lay eggs'], ans:3, diff:1, exp:'Roosters are male chickens — they don\'t lay eggs!',
    hints:['Think about what a rooster is','Is something wrong with the premise?','Biology is important here'] },
  { id:'t2', cat:'teaser', q:'A doctor gives you 3 pills and says take 1 every half hour. How long before they\'re gone?', opts:['1.5 hours','1 hour','2 hours','30 minutes'], ans:1, diff:2, exp:'Take pill 1 at 0min, pill 2 at 30min, pill 3 at 60min = 1 hour total.',
    hints:['Start timing from when you take the first pill','When do you take each pill?','The last pill ends the count'] },
  { id:'t3', cat:'teaser', q:'How far can a dog run into the woods?', opts:['Forever','Halfway','Depends on dog','The whole way'], ans:1, diff:2, exp:'Halfway — after that, the dog is running OUT of the woods.',
    hints:['Think about what "into" means precisely','After the middle point, direction changes','Once at the center, where do you go?'] },
  { id:'t4', cat:'teaser', q:'Two fathers and two sons go fishing. Each catches one fish. They bring home 3 fish. How?', opts:['One escaped','They are 3 people: grandfather, father, son','One fish was tiny','They shared one fish'], ans:1, diff:3, exp:'There are 3 people: grandfather (father to father), father (son to grandfather, father to son), son.',
    hints:['How many people are actually there?','A father can also be a son','Think about family roles'] },
  { id:'t5', cat:'teaser', q:'What 8-letter word still makes a word when you remove one letter at a time?', opts:['STOPPING','STARTING','THINKING','PLANNING'], ans:0, diff:4, exp:'STOPPING→TOPPING→TOPING→OPING→PING→PIN→IN→I (all valid words).',
    hints:['Remove letters from the front each time','Each shorter version should be a valid word','Start with STOPPING'] },
  { id:'t6', cat:'teaser', q:'If you have a 3-litre jug and a 5-litre jug, how do you measure exactly 4 litres?', opts:['Impossible','Fill 5L, pour into 3L (leaves 2L), empty 3L, pour 2L in, fill 5L again, top up 3L (4L left in 5L)','Fill 3L twice into 5L','Estimate halfway in 5L'], ans:1, diff:3, exp:'Fill 5L → pour into 3L (2L left in 5L) → empty 3L → pour 2L in → fill 5L → pour into 3L until full (1L goes in) → 4L left in 5L.',
    hints:['Use the two jugs together','You\'ll need multiple steps','Think like a puzzle — use remainders'] },
  // Visual (described in text)
  { id:'v1', cat:'visual', q:'Imagine a 3×3 grid with all squares filled. You remove the center square. How many squares of any size remain in total?', opts:['6','7','8','9'], ans:2, diff:3, exp:'Without center: 1×1 squares=8, 2×2=0 (center missing breaks them), 1×3 rows and columns still form some. Actually 8 unit squares remain.',
    hints:['Count the 1×1 squares first','Can you form any 2×2 squares without the center?','Large L-shapes don\'t count as squares'] },
  { id:'v2', cat:'visual', q:'A cube is painted red on all faces, then cut into 27 equal smaller cubes. How many have NO red paint?', opts:['1','6','8','27'], ans:0, diff:3, exp:'Only the center cube (completely surrounded) has no red paint.',
    hints:['Think about a 3×3×3 cube','Only the very center is untouched','Corner, edge, and face cubes all touch the exterior'] },
  { id:'v3', cat:'visual', q:'If you fold a square piece of paper in half (once), how many layers are there?', opts:['1','2','3','4'], ans:1, diff:1, exp:'Folding once creates 2 layers.',
    hints:['Physically imagine folding a paper','One fold creates one crease','How many sheets lie on top of each other?'] },
  { id:'v4', cat:'visual', q:'A clock reads 4:00. What time will the clock show when the minute hand has gone exactly halfway around the clock face?', opts:['4:30','8:00','10:00','5:00'], ans:0, diff:2, exp:'Half revolution of minute hand = 30 minutes. 4:00 + 30min = 4:30.',
    hints:['How many minutes is half a revolution?','A full revolution = 60 minutes','Add that to 4:00'] },
  { id:'v5', cat:'visual', q:'You have 5 light switches outside a room. Inside is 5 lights. You can toggle any switches before entering (only once). How many lights\' switches can you identify?', opts:['3','4','5','2'], ans:0, diff:4, exp:'Turn on 3, leave 2 off. Enter: lit=those switches on. Then turn 2 of the 3 off and wait — warm bulbs identify which were recently on. Thus identify 3+warm-bulb detection = essentially all 5 with heat trick. Common answer = 3 without heat trick.',
    hints:['You can use more than on/off states','What other state can a bulb be in?','Temperature is a clue'] },
];

const LAB_BADGES = [
  { id:'first_solve', name:'First Clue', icon:'🔍', desc:'Solve first puzzle', cond: d=>d.solved>=1 },
  { id:'riddle_master', name:'Riddle Master', icon:'🔮', desc:'Solve 5 riddles', cond: d=>(d.catSolved?.riddle||0)>=5 },
  { id:'number_ninja', name:'Number Ninja', icon:'🔢', desc:'Solve 5 number puzzles', cond: d=>(d.catSolved?.number||0)>=5 },
  { id:'logic_legend', name:'Logic Legend', icon:'🧠', desc:'Solve 5 brain teasers', cond: d=>(d.catSolved?.teaser||0)>=5 },
  { id:'no_hints', name:'Pure Genius', icon:'💡', desc:'Solve 3 in a row without hints', cond: d=>d.noHintStreak>=3 },
  { id:'speed_solver', name:'Speed Solver', icon:'⚡', desc:'Solve a puzzle in under 30s', cond: d=>d.bestTime<=30 },
  { id:'streak5', name:'Daily Puzzler', icon:'📅', desc:'5-day puzzle streak', cond: d=>d.streak>=5 },
  { id:'genius_mode', name:'Genius Mode Champion', icon:'👑', desc:'Solve a Genius Mode puzzle', cond: d=>(d.geniusSolved||0)>=1 },
];

const MindLab = (() => {
  let activePuzzle=null, puzzleTimer=null, elapsed=0, hintsLeft=3, geniusMode=false;
  let labChartInst=null, currentFilter='all';

  function loadData() {
    return Store.get('mindlab', {
      solved:0, totalTime:0, hintsUsed:0, streak:0, lastDate:null,
      solvedIds:[], catSolved:{riddle:0,number:0,teaser:0,visual:0},
      weeklyData:[0,0,0,0,0,0,0], bestTime:null, noHintStreak:0,
      achievements:[], podSolvedDate:null, geniusSolved:0
    });
  }
  function saveData(d) { Store.set('mindlab', d); }
  function todayStr() { return new Date().toDateString(); }

  function render() {
    const d = loadData();
    document.getElementById('puzzles-solved').textContent = d.solved||0;
    document.getElementById('avg-time').textContent = d.solved>0 ? Math.round(d.totalTime/d.solved)+'s' : '—';
    document.getElementById('hints-used').textContent = d.hintsUsed||0;
    document.getElementById('badges-earned').textContent = (d.achievements||[]).length;
    document.getElementById('puzzle-streak').textContent = d.streak||0;
    document.getElementById('best-time').textContent = d.bestTime ? d.bestTime+'s' : '—';
    const iq = estimateIQ(d);
    document.getElementById('iq-estimate').textContent = iq;
    renderPuzzleOfDay(d);
    renderPuzzleGrid(currentFilter, d);
    renderBadges(d);
    renderChart(d);
  }

  function estimateIQ(d) {
    if(d.solved < 3) return '—';
    const base = 85;
    const bonus = Math.min(40, d.solved * 2);
    const timeBonus = d.bestTime && d.bestTime < 30 ? 10 : 0;
    const hintPenalty = Math.min(15, d.hintsUsed);
    return `~${base+bonus+timeBonus-hintPenalty}`;
  }

  function renderPuzzleOfDay(d) {
    const dayIdx = Math.floor(Date.now()/86400000) % PUZZLES.length;
    const pod = PUZZLES[dayIdx];
    const solved = d.podSolvedDate === todayStr();
    document.getElementById('pod-date').textContent = new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
    document.getElementById('pod-status').textContent = solved ? '✅ Solved' : 'Not solved yet';
    document.getElementById('pod-status').style.background = solved ? 'rgba(16,185,129,0.15)' : '';
    document.getElementById('pod-status').style.color = solved ? 'var(--accent)' : '';
    document.getElementById('pod-content').innerHTML = `
      <div style="margin-bottom:12px;"><span class="tag purple">${pod.cat}</span> ${'⭐'.repeat(pod.diff)}</div>
      <div class="question-text" style="margin-bottom:12px;">${pod.q}</div>
      <div class="question-options" id="pod-options">
        ${pod.opts.map((o,i)=>`<button class="option-btn" onclick="MindLab.answerPOD(${i},'${pod.id}')" ${solved?'disabled':''}>${o}</button>`).join('')}
      </div>`;
    if(solved) {
      const el = document.createElement('div');
      el.style.cssText='margin-top:10px;padding:12px;background:rgba(16,185,129,0.1);border-radius:10px;font-size:0.83rem;color:var(--accent);';
      el.textContent = '✅ You solved today\'s puzzle!';
      document.getElementById('pod-content').appendChild(el);
    }
  }

  function answerPOD(idx, podId) {
    const pod = PUZZLES.find(p=>p.id===podId);
    if(!pod) return;
    const btns = document.querySelectorAll('#pod-options .option-btn');
    btns.forEach((b,i)=>{ b.disabled=true; if(i===pod.ans) b.classList.add('correct'); else if(i===idx&&idx!==pod.ans) b.classList.add('wrong'); });
    if(idx===pod.ans) {
      let d = loadData();
      d.podSolvedDate = todayStr();
      saveData(d); render();
      Gamification.addXP(25);
      Toast.success('Daily puzzle solved! +25 XP 🎉');
      showFeedback(true);
    } else {
      showFeedback(false);
    }
  }

  function renderPuzzleGrid(filter, d) {
    const list = filter==='all' ? PUZZLES : PUZZLES.filter(p=>p.cat===filter);
    const grid = document.getElementById('puzzle-grid');
    grid.innerHTML = list.map(p => {
      const solved = (d.solvedIds||[]).includes(p.id);
      const catColors = {riddle:'purple',number:'cyan',teaser:'orange',visual:'green'};
      return `<div class="feat-card" style="${solved?'opacity:0.65;':''}" onclick="MindLab.startPuzzle('${p.id}')">
        <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;">
          <div style="font-size:1.6rem;">${{riddle:'🔮',number:'🔢',teaser:'🧩',visual:'👁️'}[p.cat]||'🧠'}</div>
          <div style="flex:1;"><div style="font-weight:700;font-size:0.88rem;">${p.q.substring(0,50)}...</div>
          <div style="margin-top:5px;display:flex;gap:5px;flex-wrap:wrap;"><span class="tag ${catColors[p.cat]||'purple'}">${p.cat}</span><span style="font-size:0.8rem;">${'⭐'.repeat(p.diff)}</span>${solved?'<span class="tag green">✓</span>':''}</div></div>
        </div>
      </div>`;
    }).join('');
  }

  function startPuzzle(puzId) {
    const puz = PUZZLES.find(p=>p.id===puzId);
    if(!puz) return;
    activePuzzle = puz; hintsLeft = geniusMode ? 0 : 3; elapsed=0;
    document.getElementById('active-puzzle-area').style.display='block';
    document.getElementById('active-puzzle-area').scrollIntoView({behavior:'smooth'});
    document.getElementById('active-puz-cat').textContent = puz.cat;
    document.getElementById('active-difficulty').textContent = '⭐'.repeat(puz.diff);
    document.getElementById('active-puz-text').textContent = puz.q;
    document.getElementById('hints-left').textContent = hintsLeft;
    document.getElementById('hint-box').style.display='none';
    document.getElementById('solution-box').style.display='none';
    const optGrid = document.getElementById('active-puz-options');
    optGrid.innerHTML = puz.opts.map((o,i)=>`<button class="option-btn" onclick="MindLab.answer(${i})">${o}</button>`).join('');
    clearInterval(puzzleTimer);
    puzzleTimer = setInterval(()=>{ elapsed++; document.getElementById('puzzle-timer-val').textContent=elapsed+'s'; }, 1000);
  }

  function answer(idx) {
    if(!activePuzzle) return;
    clearInterval(puzzleTimer);
    const correct = idx === activePuzzle.ans;
    const btns = document.querySelectorAll('#active-puz-options .option-btn');
    btns.forEach((b,i)=>{ b.disabled=true; if(i===activePuzzle.ans) b.classList.add('correct'); else if(i===idx&&!correct) b.classList.add('wrong'); });
    showSolution(activePuzzle.exp, correct);
    showFeedback(correct);
    if(correct) {
      let d = loadData();
      if(!(d.solvedIds||[]).includes(activePuzzle.id)) {
        d.solvedIds = d.solvedIds||[];
        d.solvedIds.push(activePuzzle.id);
        d.solved++;
        d.totalTime = (d.totalTime||0)+elapsed;
        d.catSolved = d.catSolved||{};
        d.catSolved[activePuzzle.cat] = (d.catSolved[activePuzzle.cat]||0)+1;
        const dayIdx2 = new Date().getDay();
        d.weeklyData = d.weeklyData||[0,0,0,0,0,0,0];
        d.weeklyData[dayIdx2]++;
        if(!d.bestTime||elapsed<d.bestTime) d.bestTime=elapsed;
        if(hintsLeft===3) d.noHintStreak=(d.noHintStreak||0)+1; else d.noHintStreak=0;
        const yesterday=new Date(Date.now()-86400000).toDateString();
        if(d.lastDate!==todayStr()) { d.streak = d.lastDate===yesterday ? (d.streak||0)+1 : 1; d.lastDate=todayStr(); }
        if(geniusMode) d.geniusSolved=(d.geniusSolved||0)+1;
        checkBadges(d);
        const xp = geniusMode ? (20*activePuzzle.diff) : (10*activePuzzle.diff);
        Gamification.addXP(xp);
        Toast.success(`Correct! +${xp} XP 🧠`);
        saveData(d); render();
      }
    } else { Toast.error('Not quite right. Review the solution!'); }
  }

  function getHint() {
    if(!activePuzzle) return;
    if(hintsLeft<=0) { Toast.warning('No hints left!'); return; }
    const hintIdx = 3-hintsLeft;
    const hint = activePuzzle.hints?.[hintIdx];
    if(!hint) return;
    hintsLeft--;
    document.getElementById('hints-left').textContent=hintsLeft;
    document.getElementById('hint-box').style.display='block';
    document.getElementById('hint-box').textContent='💡 Hint: '+hint;
    let d=loadData(); d.hintsUsed=(d.hintsUsed||0)+1; saveData(d);
    Gamification.addXP(-5);
    Toast.warning('Hint revealed! -5 XP');
  }

  function giveUp() {
    if(!activePuzzle) return;
    clearInterval(puzzleTimer);
    const btns = document.querySelectorAll('#active-puz-options .option-btn');
    btns.forEach((b,i)=>{ b.disabled=true; if(i===activePuzzle.ans) b.classList.add('correct'); });
    showSolution(activePuzzle.exp, false);
    Toast.info('Solution revealed. Better luck next time!');
    activePuzzle=null;
  }

  function showSolution(exp, correct) {
    const el = document.getElementById('solution-box');
    el.style.display='block';
    el.innerHTML=`<strong style="color:${correct?'var(--accent)':'var(--danger)'};">${correct?'✅ Correct!':'❌ Not quite.'}</strong><br><span style="font-size:0.83rem;color:var(--text);">${exp}</span>`;
  }

  function showFeedback(correct) {
    const ov=document.getElementById('feedback-overlay');
    document.getElementById('feedback-icon').textContent=correct?'✅':'❌';
    ov.classList.add('show'); setTimeout(()=>ov.classList.remove('show'),900);
  }

  function checkBadges(d) {
    LAB_BADGES.forEach(b=>{
      if(!(d.achievements||[]).includes(b.id) && b.cond(d)) {
        d.achievements=d.achievements||[];
        d.achievements.push(b.id);
        Toast.success(`🏆 Badge: ${b.name}!`);
        Gamification.addXP(40);
      }
    });
  }

  function renderBadges(d) {
    document.getElementById('lab-badges').innerHTML = LAB_BADGES.map(b=>{
      const u=(d.achievements||[]).includes(b.id);
      return `<div class="feat-badge ${u?'unlocked':'locked'}"><span class="feat-badge-icon">${b.icon}</span><div><div class="feat-badge-name">${b.name}</div><div class="feat-badge-desc">${b.desc}</div></div>${u?'<span class="tag green" style="margin-left:auto;">✓</span>':''}</div>`;
    }).join('');
  }

  function renderChart(d) {
    const ctx=document.getElementById('lab-chart').getContext('2d');
    if(labChartInst) labChartInst.destroy();
    labChartInst=new Chart(ctx,{
      type:'line', data:{labels:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
        datasets:[{data:d.weeklyData||[0,0,0,0,0,0,0],borderColor:'#8B5CF6',backgroundColor:'rgba(139,92,246,0.1)',borderWidth:2,fill:true,tension:0.4,pointBackgroundColor:'#8B5CF6'}]},
      options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{color:'#8892A4',font:{size:10}},grid:{color:'rgba(255,255,255,0.04)'}},x:{ticks:{color:'#8892A4',font:{size:10}},grid:{display:false}}}}
    });
  }

  function filterCat(cat, btn) {
    currentFilter=cat;
    document.querySelectorAll('.feat-tab').forEach(t=>t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    renderPuzzleGrid(cat, loadData());
  }

  function toggleGeniusMode() {
    geniusMode=!geniusMode;
    document.getElementById('genius-label').textContent=geniusMode?'Genius ON':'Genius Mode';
    document.getElementById('genius-status-pill').style.display=geniusMode?'inline-flex':'none';
    Toast.info(geniusMode?'👑 Genius Mode ON — No hints, 2× XP!':'Genius Mode Off');
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      render();
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    },
    startPuzzle, answer, getHint, giveUp, answerPOD, filterCat, toggleGeniusMode
  };
})();

document.addEventListener('DOMContentLoaded', () => MindLab.init());
