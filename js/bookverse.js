/* ============================================================
   BookVerse — Reading Challenge System
   ============================================================ */
const BOOKS = [
  { id:'b1', title:'Atomic Habits', author:'James Clear', genre:'self-help', emoji:'⚛️', color:'#6366F1', pages:320, mood:['motivated','bored'],
    summary:'Atomic Habits reveals that 1% improvements compound into remarkable results. Clear explains that habits are the compound interest of self-improvement — getting 1% better each day means you\'ll be 37 times better after a year. The book introduces the Four Laws of Behavior Change: make it obvious, make it attractive, make it easy, and make it satisfying. It explores how environment design, habit stacking, and identity-based habits create lasting transformation. Clear argues that true behavior change is identity change — you don\'t "try to read more," you "become a reader." The book is packed with science-backed strategies, real-world examples, and practical tools to build good habits and break bad ones in any area of life.' },
  { id:'b2', title:'Deep Work', author:'Cal Newport', genre:'productivity', emoji:'🎯', color:'#06B6D4', pages:296, mood:['motivated','curious'],
    summary:'Deep Work argues that the ability to focus without distraction on cognitively demanding tasks is becoming increasingly rare and valuable. Newport defines deep work as professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit. He contrasts this with shallow work — non-cognitively demanding tasks performed while distracted. The book presents four philosophies of deep work scheduling and provides systematic approaches to drain the shallow, cultivate depth, and transform your mind into a high-performance instrument. Newport demonstrates through compelling examples how the greats — Carl Jung, Bill Gates, J.K. Rowling — isolated themselves to produce their best work.' },
  { id:'b3', title:'The Power of Now', author:'Eckhart Tolle', genre:'mindfulness', emoji:'🧘', color:'#10B981', pages:236, mood:['stressed','sad'],
    summary:'The Power of Now is a spiritual guide to enlightenment through present-moment awareness. Tolle teaches that the mind — and its constant chatter — creates a false sense of self that he calls the "ego." Most human suffering, he argues, comes from time: regret over the past or anxiety about the future. The present moment is the only place where life truly exists. Through simple but profound observations and dialogues, Tolle guides readers to observe their thoughts without identifying with them, access the stillness beneath mental noise, and experience the peace that is always available. This book has sold over 3 million copies and helped millions find relief from anxiety, depression, and suffering.' },
  { id:'b4', title:'Thinking, Fast and Slow', author:'Daniel Kahneman', genre:'psychology', emoji:'🧠', color:'#8B5CF6', pages:499, mood:['curious'],
    summary:'Nobel laureate Kahneman illuminates two systems that drive the way we think: System 1, which is fast, intuitive, and emotional; and System 2, which is slower, more deliberative, and more logical. He explores the fascinating ways the interaction of these two systems shapes our judgments and decisions, revealing cognitive biases, heuristics, and the fascinating quirks of human irrationality. From overconfidence to anchoring, from framing effects to the illusion of understanding, Kahneman shows how we systematically err in predictable ways. The book is essential reading for anyone interested in economics, medicine, politics, or simply understanding the human mind and improving decision-making quality.' },
  { id:'b5', title:'Man\'s Search for Meaning', author:'Viktor Frankl', genre:'philosophy', emoji:'✨', color:'#F59E0B', pages:165, mood:['sad','stressed'],
    summary:'Viktor Frankl\'s memoir documents his experiences as a prisoner in Nazi concentration camps, including Auschwitz, during World War II. Despite unimaginable suffering, Frankl observed that those who found meaning and purpose — even within suffering — were more likely to survive. From these observations, he developed logotherapy, a form of existential analysis that places the search for a life\'s meaning at the center of mental health and human happiness. The book\'s central thesis is that meaning can be found in all circumstances — even suffering. Frankl argues that we always retain freedom to choose our attitude toward our circumstances, however constrained our situation. A profoundly moving and transformative work.' },
  { id:'b6', title:'The Lean Startup', author:'Eric Ries', genre:'tech', emoji:'🚀', color:'#F43F5E', pages:336, mood:['motivated','curious'],
    summary:'The Lean Startup introduces a scientific approach to creating and managing successful startups in an age when companies need to innovate more than ever. Ries developed the Lean Startup method to address the fundamental challenge all entrepreneurs face: how to build a sustainable business when you don\'t know in advance what customers want. The build-measure-learn feedback loop, minimum viable products, pivot vs. persevere decisions, and validated learning are among the core concepts explored. Drawing on lean manufacturing and agile development, Ries provides a framework that applies to any new venture — from garage startups to enterprise innovation — showing how to test assumptions quickly, learn faster, and waste less.' },
  { id:'b7', title:'Sapiens', author:'Yuval Noah Harari', genre:'history', emoji:'🌍', color:'#34D399', pages:443, mood:['curious','bored'],
    summary:'Sapiens: A Brief History of Humankind explores the story of our species from the Stone Age to the twenty-first century. Harari examines how biology and history have defined us, asking: How did we go from insignificant apes to rulers of the world? The book covers the Cognitive Revolution (70,000 years ago), the Agricultural Revolution, the Scientific Revolution, and looks ahead to the future of our species. Harari argues that what makes Homo sapiens unique is our ability to believe in shared myths — money, religion, nations, human rights — enabling unprecedented cooperation among large groups. A provocative, sweeping narrative that challenges our assumptions about human nature and our place in the world.' },
  { id:'b8', title:'The Pragmatic Programmer', author:'Hunt & Thomas', genre:'tech', emoji:'💻', color:'#6366F1', pages:352, mood:['curious','motivated'],
    summary:'The Pragmatic Programmer: From Journeyman to Master is a collection of wisdom for software development. Rather than focusing on languages or frameworks, Hunt and Thomas focus on the thinking tools and mindset that distinguish great developers from mediocre ones. Topics include DRY (Don\'t Repeat Yourself), orthogonality, tracer bullets, rubber duck debugging, programming by coincidence, the broken windows theory applied to code, and how to communicate effectively as a developer. The book emphasizes that great programmers are craftspeople who take pride in their work, constantly sharpen their tools, and think beyond the immediate problem. Now in its 20th anniversary edition, it remains essential reading for any serious developer.' },
  { id:'b9', title:'Ikigai', author:'Héctor García & Francesc Miralles', genre:'self-help', emoji:'🌸', color:'#F472B6', pages:208, mood:['sad','bored'],
    summary:'Ikigai: The Japanese Secret to a Long and Happy Life explores the Japanese concept of ikigai — a reason for being, the intersection of what you love, what you\'re good at, what the world needs, and what you can be paid for. The authors traveled to Okinawa, home to many of the world\'s longest-lived people, to uncover the secrets of longevity and purpose. They found that having a reason to get up in the morning, maintaining strong social connections, eating mindfully, moving gently every day, and embracing flow are keys to a long and fulfilling life. The book weaves together philosophy, neuroscience, and lifestyle wisdom to help readers discover their own ikigai and live a life of purpose.' },
  { id:'b10', title:'The 7 Habits of Highly Effective People', author:'Stephen R. Covey', genre:'self-help', emoji:'🏆', color:'#F59E0B', pages:432, mood:['motivated'],
    summary:'Covey\'s enduring classic presents a principle-centered approach to personal and interpersonal effectiveness. The seven habits — Be Proactive, Begin with the End in Mind, Put First Things First, Think Win-Win, Seek First to Understand Then Be Understood, Synergize, and Sharpen the Saw — form an integrated framework for living with fairness, integrity, honesty, and human dignity. Covey argues that effectiveness is a function of both production and production capability. The book distinguishes between the Personality Ethic (surface-level solutions) and the Character Ethic (deep, fundamental solutions). With over 40 million copies sold, this book changed how millions of people think about success, fulfillment, and their relationships with others and themselves.' },
];

const MOOD_RECS = {
  stressed: { books:['b3','b5','b9'], msg:'These books will calm your mind and shift your perspective' },
  curious:  { books:['b4','b7','b8','b2'], msg:'Feed your curiosity with these mind-expanding reads' },
  motivated:{ books:['b1','b2','b10','b6'], msg:'Channel your energy with these performance-boosting books' },
  sad:      { books:['b3','b5','b9'], msg:'These books offer comfort, meaning, and gentle wisdom' },
  bored:    { books:['b7','b9','b4'], msg:'These captivating books will pull you in immediately' },
};

const BookVerse = (() => {
  let readTimerInt = null, readingSeconds = 0, genreChartInst = null;

  function loadData() {
    return Store.get('bookverse', {
      booksRead:[], currentBook:null, pages:0, hours:0,
      streak:0, lastReadDate:null, todayMins:0, todayDate:null,
      goals:{pages:20, books:2}, quotes:[], weeklyData:[0,0,0,0,0,0,0],
      ratings:{}, notes:{}
    });
  }
  function saveData(d) { Store.set('bookverse', d); }
  function todayStr() { return new Date().toDateString(); }

  function checkDailyReset(d) {
    if(d.todayDate !== todayStr()) { d.todayMins=0; d.todayDate=todayStr(); }
    return d;
  }

  function render() {
    let d = loadData(); d = checkDailyReset(d);
    document.getElementById('books-read').textContent = d.booksRead.length;
    document.getElementById('total-pages').textContent = d.pages||0;
    document.getElementById('reading-hours').textContent = Math.round((d.hours||0)*10)/10;
    document.getElementById('read-streak-val').textContent = d.streak||0;
    const goalPct = Math.min(100, Math.round(d.todayMins/20*100));
    document.getElementById('goal-pct').textContent = goalPct+'%';
    document.getElementById('goal-progress').style.width = goalPct+'%';
    document.getElementById('daily-challenge-status').textContent = `${d.todayMins}/20 min today`;
    renderBookshelf(d);
    renderCurrentlyReading(d);
    renderQuotes(d);
    renderGenreChart(d);
    if(d.goals) {
      document.getElementById('pages-goal').value = d.goals.pages||20;
      document.getElementById('books-goal').value = d.goals.books||2;
    }
  }

  function renderBookshelf(d) {
    const shelf = document.getElementById('bookshelf');
    shelf.innerHTML = BOOKS.map(b => {
      const isRead = d.booksRead.includes(b.id);
      const isCurrent = d.currentBook === b.id;
      const rating = d.ratings?.[b.id]||0;
      const stars = '⭐'.repeat(rating) + '☆'.repeat(5-rating);
      return `<div class="book-card" onclick="BookVerse.openBook('${b.id}')">
        <div class="book-cover" style="background:${b.color}22;border-bottom:1px solid ${b.color}44;">${b.emoji}</div>
        <div class="book-info">
          <div class="book-title">${b.title}</div>
          <div class="book-author">${b.author}</div>
          <div style="font-size:0.68rem;margin-top:3px;"><span class="tag" style="font-size:0.62rem;">${b.genre}</span></div>
          ${isCurrent ? '<div style="margin-top:4px;"><span class="tag cyan" style="font-size:0.62rem;">Reading</span></div>' : ''}
          ${isRead ? '<div style="margin-top:4px;"><span class="tag green" style="font-size:0.62rem;">✓ Read</span></div>' : ''}
          <div class="book-stars" style="font-size:0.65rem;">${stars}</div>
        </div>
      </div>`;
    }).join('');
  }

  function renderCurrentlyReading(d) {
    const el = document.getElementById('currently-reading');
    if(!d.currentBook) { el.innerHTML='<p style="font-size:0.82rem;color:var(--text-muted);">Select a book to start reading</p>'; return; }
    const book = BOOKS.find(b=>b.id===d.currentBook);
    if(!book) return;
    const pct = Math.min(100, Math.round((d.currentPagePct||0)));
    el.innerHTML = `<div style="display:flex;gap:12px;align-items:flex-start;">
      <div style="font-size:2.5rem;">${book.emoji}</div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:0.9rem;">${book.title}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${book.author} · ${book.pages} pages</div>
        <div class="feat-progress" style="margin-top:8px;">
          <div class="feat-progress-label"><span>Progress</span><span>${pct}%</span></div>
          <div class="feat-progress-track"><div class="feat-progress-fill" style="width:${pct}%;"></div></div>
        </div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-success btn-sm" onclick="BookVerse.markRead('${book.id}')"><i class="fas fa-check"></i> Mark Complete</button>
          <button class="btn btn-ghost btn-sm" onclick="BookVerse.updateProgress()"><i class="fas fa-edit"></i> Update %</button>
        </div>
      </div>
    </div>`;
  }

  function openBook(bookId) {
    const book = BOOKS.find(b=>b.id===bookId);
    if(!book) return;
    const d = loadData();
    const isRead = d.booksRead.includes(bookId);
    const isCurrent = d.currentBook === bookId;
    const rating = d.ratings?.[bookId]||0;
    const note = d.notes?.[bookId]||'';
    document.getElementById('book-modal-title').textContent = `${book.emoji} ${book.title}`;
    document.getElementById('book-modal-body').innerHTML = `
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
        <span class="tag purple">${book.author}</span>
        <span class="tag">${book.genre}</span>
        <span class="tag">${book.pages} pages</span>
        ${isRead?'<span class="tag green">✓ Completed</span>':''}
      </div>
      <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:16px;line-height:1.7;">${book.summary}</p>
      <div style="margin-bottom:16px;">
        <div style="font-size:0.8rem;font-weight:600;margin-bottom:6px;">Your Rating</div>
        <div style="display:flex;gap:8px;">${[1,2,3,4,5].map(i=>`<button onclick="BookVerse.rateBook('${bookId}',${i})" style="font-size:1.4rem;background:none;border:none;cursor:pointer;transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.3)'" onmouseout="this.style.transform='scale(1)'">${i<=rating?'⭐':'☆'}</button>`).join('')}</div>
      </div>
      <div style="margin-bottom:16px;">
        <div style="font-size:0.8rem;font-weight:600;margin-bottom:6px;">Personal Notes</div>
        <textarea class="form-textarea" id="book-note-${bookId}" rows="2" placeholder="Your thoughts on this book..." style="min-height:70px;">${note}</textarea>
        <button class="btn btn-ghost btn-sm" onclick="BookVerse.saveNote('${bookId}')" style="margin-top:8px;">Save Note</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${!isRead && !isCurrent ? `<button class="btn btn-primary btn-sm" onclick="BookVerse.startReading('${bookId}');document.getElementById('book-modal').classList.remove('open')"><i class="fas fa-book-open"></i> Start Reading</button>` : ''}
        ${isCurrent ? `<button class="btn btn-success btn-sm" onclick="BookVerse.markRead('${bookId}');document.getElementById('book-modal').classList.remove('open')"><i class="fas fa-check"></i> Mark Complete</button>` : ''}
        <button class="btn btn-ghost btn-sm" onclick="document.getElementById('book-modal').classList.remove('open')">Close</button>
      </div>`;
    document.getElementById('book-modal').classList.add('open');
  }

  function startReading(bookId) {
    let d = loadData();
    d.currentBook = bookId; d.currentPagePct = 0;
    saveData(d); render();
    Toast.success(`Started reading! 📖`);
  }

  function markRead(bookId) {
    let d = loadData();
    if(!d.booksRead.includes(bookId)) {
      d.booksRead.push(bookId);
      const book = BOOKS.find(b=>b.id===bookId);
      d.pages = (d.pages||0) + (book?.pages||200);
      d.hours = (d.hours||0) + Math.round((book?.pages||200)/30);
      if(d.currentBook===bookId) { d.currentBook=null; d.currentPagePct=0; }
      const genreKey = book?.genre||'self-help';
      d.genreCounts = d.genreCounts||{};
      d.genreCounts[genreKey] = (d.genreCounts[genreKey]||0)+1;
      saveData(d);
      Gamification.addXP(100);
      Toast.success(`📚 Book completed! +100 XP 🎉`);
      celebrate();
    }
    render();
  }

  function rateBook(bookId, stars) {
    let d = loadData();
    d.ratings = d.ratings||{};
    d.ratings[bookId] = stars;
    saveData(d);
    openBook(bookId);
    Toast.success('Rating saved!');
  }

  function saveNote(bookId) {
    const text = document.getElementById(`book-note-${bookId}`)?.value;
    if(!text) return;
    let d = loadData();
    d.notes = d.notes||{};
    d.notes[bookId] = text;
    saveData(d);
    Toast.success('Note saved!');
  }

  function updateProgress() {
    const pct = prompt('Enter reading progress (0-100%):');
    if(pct===null) return;
    let d = loadData();
    d.currentPagePct = Math.min(100, Math.max(0, parseInt(pct)||0));
    saveData(d); render();
  }

  function updateGoal() {
    let d = loadData();
    d.goals = { pages: parseInt(document.getElementById('pages-goal').value)||20, books: parseInt(document.getElementById('books-goal').value)||2 };
    saveData(d);
  }

  function toggleReadTimer() {
    const btn = document.getElementById('read-timer-btn');
    if(readTimerInt) {
      clearInterval(readTimerInt);
      readTimerInt = null;
      const mins = Math.round(readingSeconds/60);
      if(mins > 0) {
        let d = loadData(); d = checkDailyReset(d);
        d.todayMins = (d.todayMins||0) + mins;
        d.hours = (d.hours||0) + mins/60;
        const yesterday = new Date(Date.now()-86400000).toDateString();
        if(d.lastReadDate===yesterday) d.streak++; else if(d.lastReadDate!==todayStr()) d.streak=1;
        d.lastReadDate = todayStr();
        saveData(d); render();
        Gamification.addXP(Math.min(50, mins));
        if(d.todayMins>=20) Toast.success('🏆 Daily reading challenge complete! +50 XP');
        else Toast.success(`Read for ${mins} min! Keep going!`);
      }
      readingSeconds = 0;
      document.getElementById('read-timer-display').textContent = 'Start Timer';
    } else {
      readingSeconds = 0;
      readTimerInt = setInterval(()=>{ readingSeconds++; const m=Math.floor(readingSeconds/60); const s=readingSeconds%60; document.getElementById('read-timer-display').textContent=`${m}:${s.toString().padStart(2,'0')}`; }, 1000);
      Toast.info('Reading timer started! 📖');
    }
  }

  function addQuote() {
    const text = document.getElementById('quote-input').value.trim();
    const book = document.getElementById('quote-book').value.trim();
    if(!text) { Toast.warning('Enter a quote!'); return; }
    let d = loadData();
    d.quotes = d.quotes||[];
    d.quotes.unshift({ text, book, date:new Date().toLocaleDateString() });
    if(d.quotes.length>30) d.quotes=d.quotes.slice(0,30);
    saveData(d);
    document.getElementById('quote-input').value='';
    document.getElementById('quote-book').value='';
    renderQuotes(d);
    Gamification.addXP(5);
    Toast.success('Quote saved! +5 XP 💬');
  }

  function renderQuotes(d) {
    const el = document.getElementById('quotes-list');
    if(!d.quotes||d.quotes.length===0) { el.innerHTML='<p style="font-size:0.78rem;color:var(--text-muted);">Save memorable quotes here</p>'; return; }
    el.innerHTML = d.quotes.slice(0,8).map(q=>
      `<div style="padding:10px;background:var(--bg-3);border-radius:8px;border-left:3px solid var(--primary);">
        <p style="font-size:0.78rem;font-style:italic;color:var(--text);">"${q.text}"</p>
        ${q.book?`<div style="font-size:0.68rem;color:var(--text-muted);margin-top:3px;">— ${q.book}</div>`:''}
      </div>`
    ).join('');
  }

  function recommendByMood(mood) {
    const rec = MOOD_RECS[mood];
    if(!rec) return;
    const books = rec.books.map(id=>BOOKS.find(b=>b.id===id)).filter(Boolean);
    document.getElementById('mood-recommendation').innerHTML =
      `<div style="font-size:0.82rem;color:var(--accent);font-weight:600;margin-bottom:8px;">${rec.msg}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${books.map(b=>`<button onclick="BookVerse.openBook('${b.id}')" class="btn btn-ghost btn-sm">${b.emoji} ${b.title}</button>`).join('')}
      </div>`;
  }

  function renderGenreChart(d) {
    const genres = {};
    BOOKS.forEach(b => {
      if(d.booksRead.includes(b.id)) genres[b.genre] = (genres[b.genre]||0)+1;
    });
    if(Object.keys(genres).length===0) { Object.assign(genres, {fiction:2,'self-help':3,tech:1,history:1}); }
    const ctx = document.getElementById('genre-chart').getContext('2d');
    if(genreChartInst) genreChartInst.destroy();
    genreChartInst = new Chart(ctx, {
      type:'doughnut',
      data:{ labels:Object.keys(genres), datasets:[{ data:Object.values(genres),
        backgroundColor:['#6366F1','#06B6D4','#10B981','#F59E0B','#F43F5E','#8B5CF6','#F472B6'],
        borderWidth:0 }] },
      options:{ responsive:true, plugins:{ legend:{ position:'bottom', labels:{ color:'#8892A4', font:{size:11} } } } }
    });
  }

  function celebrate() {
    for(let i=0;i<40;i++) {
      const p = document.createElement('div'); p.className='confetti-particle';
      p.style.cssText=`left:${Math.random()*100}vw;width:${5+Math.random()*8}px;height:${5+Math.random()*8}px;background:${['#6366F1','#06B6D4','#10B981','#F59E0B','#F43F5E'][Math.floor(Math.random()*5)]};animation-duration:${2+Math.random()*2}s;`;
      document.body.appendChild(p); setTimeout(()=>p.remove(),4000);
    }
  }

  return {
    init() {
      if(!Auth.requireAuth()) return;
      render();
      document.getElementById('topbar-menu-btn')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); });
      document.getElementById('sidebar-close')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
      document.getElementById('sidebar-overlay')?.addEventListener('click',()=>{ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); });
    },
    openBook, startReading, markRead, rateBook, saveNote, updateProgress,
    updateGoal, toggleReadTimer, addQuote, recommendByMood
  };
})();

document.addEventListener('DOMContentLoaded', () => BookVerse.init());
