'use strict';
/* ============================================================
   WisdomVerse Story Library — Full JS Engine
   Scalable, paginated, AI-curated, searchable
   ============================================================ */

const SL = (() => {

  /* ── State ─────────────────────────────────────────────── */
  let allStories    = [];    // full JSON database
  let filtered      = [];    // current filter result
  let currentPage   = 1;
  const PAGE_SIZE   = 12;
  let currentCat    = 'all';
  let currentSort   = 'featured';
  let currentDiff   = 'all';
  let currentMood   = 'all';
  let searchQuery   = '';
  let showBookmarks = false;
  let showHistory   = false;

  /* Reader state */
  let activeStory   = null;
  let fontSize      = 16;
  let narrateUtter  = null;
  let highlightMode = false;
  let readProgress  = 0;
  let readTimer     = null;
  let readSeconds   = 0;

  /* ── Persist ───────────────────────────────────────────── */
  const KEY = 'sl_state';
  function loadState() {
    return Store?.get(KEY, {
      bookmarks:[], history:[], highlights:{}, reflections:{},
      completedChallenges:[], readStreak:0, lastReadDate:null,
      totalXP:0, totalRead:0
    }) ?? { bookmarks:[], history:[], highlights:{}, reflections:{}, completedChallenges:[], readStreak:0, lastReadDate:null, totalXP:0, totalRead:0 };
  }
  function saveState(d) { Store?.set(KEY, d); }

  /* ── Categories ────────────────────────────────────────── */
  const CATEGORIES = [
    { id:'all',        label:'All Stories',         emoji:'📚' },
    { id:'Bhagavad Gita', label:'Bhagavad Gita',   emoji:'🕉️' },
    { id:'Panchatantra',  label:'Panchatantra',     emoji:'🦁' },
    { id:'Ramayana',      label:'Ramayana',         emoji:'🏹' },
    { id:'Mahabharata',   label:'Mahabharata',      emoji:'⚔️' },
    { id:'APJ Abdul Kalam', label:'APJ Abdul Kalam',emoji:'🚀' },
    { id:'Swami Vivekananda', label:'Vivekananda',  emoji:'🎤' },
    { id:'Ratan Tata',    label:'Ratan Tata',       emoji:'💎' },
    { id:'Scientists',    label:'Scientists',       emoji:'⚡' },
    { id:'Entrepreneurs', label:'Entrepreneurs',    emoji:'💡' },
    { id:'Historical Leaders', label:'Leaders',     emoji:'🌍' },
    { id:'Motivational Stories', label:'Motivational', emoji:'🔥' },
    { id:'Zen Stories',   label:'Zen',              emoji:'🍵' },
    { id:'Moral Stories', label:'Moral',            emoji:'⚖️' },
    { id:'Productivity Stories', label:'Productivity', emoji:'⏱️' },
    { id:'Leadership Stories', label:'Leadership',  emoji:'👑' },
    { id:'Emotional Intelligence Stories', label:'Emotional IQ', emoji:'🧠' }
  ];

  /* ── AI Guru responses for recommendations ─────────────── */
  const GURU_RECS = {
    stressed:    { story:'lion-rabbit', reason:"When stressed, learn how the rabbit stayed calm and outsmarted the lion. Intelligence beats panic." },
    unmotivated: { story:'kalam-dream', reason:"Kalam sold newspapers to fund his education. If he could rise from Rameswaram to the Presidency, your challenge is achievable." },
    angry:       { story:'two-wolves', reason:"Every angry thought feeds the dark wolf. Learn to feed the right one." },
    anxious:     { story:'present-moment', reason:"Krishna's teaching on the present moment is the perfect remedy for anxiety." },
    distracted:  { story:'arjuna-bird', reason:"Arjuna saw only the bird's eye. Single-pointed focus is a learnable skill." },
    sad:         { story:'elephant-rope', reason:"The ropes that hold you are beliefs, not facts. This story will help you see that." },
    default:     { story:'chicago-speech', reason:"Today's featured story: how Vivekananda conquered America with nothing but prepared knowledge." }
  };

  /* ── Init ──────────────────────────────────────────────── */
  async function init() {
    if (!window.Auth?.requireAuth?.()) return;
    initSidebar();
    initTheme();
    setTimeout(() => { document.getElementById('loading-screen')?.classList.add('hidden'); }, 1400);
    await loadStories();
    buildCategoryTabs();
    renderStats();
    renderAIRecommendation();
    applyFiltersAndRender();
    initScrollProgress();
  }

  /* ── Load stories from JSON ────────────────────────────── */
  async function loadStories() {
    try {
      const res = await fetch('../data/stories.json');
      allStories = await res.json();
    } catch(e) {
      console.warn('Failed to load stories.json:', e);
      allStories = _getBuiltInStories(); // fallback
    }
    // Merge read counts from state
    const state = loadState();
    allStories.forEach(s => {
      if (state.history.includes(s.id)) s._read = true;
      if (state.bookmarks.includes(s.id)) s._bookmarked = true;
      s.readCount = state.history.filter(id => id === s.id).length;
    });
  }

  /* ── Build category tabs ────────────────────────────────── */
  function buildCategoryTabs() {
    const container = document.getElementById('category-tabs');
    if (!container) return;
    const catCounts = {};
    allStories.forEach(s => { catCounts[s.category] = (catCounts[s.category] || 0) + 1; });
    container.innerHTML = CATEGORIES.map(cat => {
      const count = cat.id === 'all' ? allStories.length : (catCounts[cat.id] || 0);
      return `<button class="sl-cat-chip ${cat.id === currentCat ? 'active' : ''}" onclick="SL.filterCategory('${cat.id}',this)">
        ${cat.emoji} ${cat.label} <span class="sl-cat-count">${count}</span>
      </button>`;
    }).join('');
  }

  /* ── Render stats in hero ───────────────────────────────── */
  function renderStats() {
    const state = loadState();
    const el = document.getElementById('hero-stats');
    if (el) el.innerHTML = `
      <div class="sl-hero-stat"><span class="sl-hero-stat-val">${allStories.length}</span><span class="sl-hero-stat-lbl">Stories</span></div>
      <div class="sl-hero-stat"><span class="sl-hero-stat-val">${state.totalRead || 0}</span><span class="sl-hero-stat-lbl">Read</span></div>
      <div class="sl-hero-stat"><span class="sl-hero-stat-val">${state.readStreak || 0}🔥</span><span class="sl-hero-stat-lbl">Day Streak</span></div>
      <div class="sl-hero-stat"><span class="sl-hero-stat-val">${state.totalXP || 0}</span><span class="sl-hero-stat-lbl">XP Earned</span></div>
    `;
    const xpEl = document.getElementById('total-xp');
    const strEl = document.getElementById('read-streak');
    if (xpEl) xpEl.textContent = state.totalXP || 0;
    if (strEl) strEl.textContent = state.readStreak || 0;
  }

  /* ── AI Recommendation ──────────────────────────────────── */
  function renderAIRecommendation() {
    const el = document.getElementById('ai-rec-preview');
    if (!el) return;
    const todayMood = window.Store?.get('today_mood') || 'default';
    const rec = GURU_RECS[todayMood] || GURU_RECS.default;
    const story = allStories.find(s => s.id === rec.story || s.title.toLowerCase().includes(rec.story)) || allStories.find(s => s.featured) || allStories[0];
    if (!story) return;
    el.innerHTML = `
      <div class="sl-ai-story-emoji">${story.emoji}</div>
      <div class="sl-ai-story-title">${story.title}</div>
      <div class="sl-ai-story-reason" style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">${rec.reason}</div>
      <button class="sl-card-read-btn" onclick="SL.openReader(${story.id})" style="width:100%;justify-content:center;display:flex;">Read Now →</button>
    `;
  }

  /* ── Filter & Sort ──────────────────────────────────────── */
  function applyFiltersAndRender() {
    let result = [...allStories];

    // Category
    if (currentCat !== 'all') result = result.filter(s => s.category === currentCat);

    // Bookmarks / History
    if (showBookmarks) {
      const state = loadState();
      result = result.filter(s => state.bookmarks.includes(s.id));
    }
    if (showHistory) {
      const state = loadState();
      result = result.filter(s => state.history.includes(s.id));
    }

    // Difficulty
    if (currentDiff !== 'all') result = result.filter(s => s.difficulty === currentDiff);

    // Mood
    if (currentMood !== 'all') result = result.filter(s => s.moods?.includes(currentMood));

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.summary?.toLowerCase().includes(q) ||
        s.moral?.toLowerCase().includes(q) ||
        s.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch(currentSort) {
      case 'newest':   result.sort((a,b) => b.id - a.id); break;
      case 'popular':  result.sort((a,b) => (b.readCount||0) - (a.readCount||0)); break;
      case 'shortest': result.sort((a,b) => a.readingTime - b.readingTime); break;
      case 'xp':       result.sort((a,b) => (b.xp||0) - (a.xp||0)); break;
      default: // featured first
        result.sort((a,b) => (b.featured?1:0) - (a.featured?1:0));
    }

    filtered = result;
    currentPage = 1;
    renderGrid();
    renderResultsInfo();
  }

  /* ── Render Grid ────────────────────────────────────────── */
  function renderGrid() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;
    const start = (currentPage - 1) * PAGE_SIZE;
    const page  = filtered.slice(start, start + PAGE_SIZE);
    if (!page.length) {
      grid.innerHTML = `<div class="sl-empty" style="grid-column:1/-1;"><div class="sl-empty-icon">📖</div><h3>No stories found</h3><p>Try adjusting your search or filters.</p></div>`;
      renderPagination();
      return;
    }
    const state = loadState();
    grid.innerHTML = page.map(s => renderStoryCard(s, state)).join('');
    renderPagination();
  }

  function renderStoryCard(s, state) {
    const isBookmarked = state.bookmarks.includes(s.id);
    const isRead = state.history.includes(s.id);
    const diff = { Easy:'rgba(16,185,129,0.1):#10B981', Medium:'rgba(245,158,11,0.1):#F59E0B', Hard:'rgba(244,63,94,0.1):#F43F5E' }[s.difficulty] || 'rgba(99,102,241,0.1):#818CF8';
    const [dBg, dClr] = diff.split(':');
    return `
      <div class="sl-story-card ${isRead ? 'read-card' : ''}" id="card-${s.id}">
        ${s.featured ? '<div class="sl-card-featured-badge">⭐ Featured</div>' : ''}
        <div class="sl-card-cover" style="cursor:pointer;" onclick="SL.openReader(${s.id})">
          <div class="sl-card-cover-bg" style="background:${s.color}20;"></div>
          <span class="sl-card-emoji">${s.emoji}</span>
        </div>
        <div class="sl-card-body">
          <div class="sl-card-category">${s.category}</div>
          <div class="sl-card-title">${s.title}</div>
          <div class="sl-card-summary">${s.summary}</div>
          <div class="sl-card-meta">
            <span class="sl-card-tag" style="background:${dBg};color:${dClr};border-color:${dClr}44;">${s.difficulty}</span>
            <span class="sl-card-time"><i class="fas fa-clock"></i> ${s.readingTime} min</span>
            ${s.tags?.slice(0,2).map(t=>`<span class="sl-card-tag">${t}</span>`).join('') ?? ''}
          </div>
          <div class="sl-card-footer">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="sl-card-xp">+${s.xp} XP</span>
              <button class="sl-card-bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation();SL.toggleBookmarkById(${s.id},this)" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}"><i class="fas fa-bookmark"></i></button>
            </div>
            <button class="sl-card-read-btn" onclick="SL.openReader(${s.id})">${isRead ? '↩ Re-read' : '▶ Read'}</button>
          </div>
        </div>
      </div>`;
  }

  /* ── Pagination ─────────────────────────────────────────── */
  function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    const total = Math.ceil(filtered.length / PAGE_SIZE);
    if (total <= 1) { container.innerHTML = ''; return; }
    let html = `<button class="sl-page-btn" onclick="SL.goPage(${currentPage-1})" ${currentPage===1?'disabled':''}><i class="fas fa-chevron-left"></i></button>`;
    const range = 2;
    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= currentPage - range && i <= currentPage + range)) {
        html += `<button class="sl-page-btn ${i===currentPage?'active':''}" onclick="SL.goPage(${i})">${i}</button>`;
      } else if (i === currentPage - range - 1 || i === currentPage + range + 1) {
        html += `<span style="color:var(--text-faint);padding:0 4px;">...</span>`;
      }
    }
    html += `<button class="sl-page-btn" onclick="SL.goPage(${currentPage+1})" ${currentPage===total?'disabled':''}><i class="fas fa-chevron-right"></i></button>`;
    container.innerHTML = html;
  }

  function goPage(p) {
    const total = Math.ceil(filtered.length / PAGE_SIZE);
    if (p < 1 || p > total) return;
    currentPage = p;
    renderGrid();
    document.getElementById('stories-grid')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }

  function renderResultsInfo() {
    const el = document.getElementById('results-info');
    if (!el) return;
    const start = (currentPage - 1) * PAGE_SIZE + 1;
    const end = Math.min(currentPage * PAGE_SIZE, filtered.length);
    if (!filtered.length) { el.innerHTML = '<span>No stories match your filters</span>'; return; }
    el.innerHTML = `<span>Showing <strong>${start}–${end}</strong> of <strong>${filtered.length}</strong> stories ${currentCat !== 'all' ? `in <strong>${currentCat}</strong>` : ''} ${searchQuery ? `matching "<strong>${searchQuery}</strong>"` : ''}</span>`;
  }

  /* ── Filters ────────────────────────────────────────────── */
  function filterCategory(cat, btn) {
    currentCat = cat;
    showBookmarks = false; showHistory = false;
    document.querySelectorAll('.sl-cat-chip').forEach(b => b.classList.remove('active'));
    btn?.classList.add('active');
    document.getElementById('bookmarks-btn')?.classList.remove('active');
    document.getElementById('history-btn')?.classList.remove('active');
    applyFiltersAndRender();
  }

  function filterDifficulty(val) { currentDiff = val; applyFiltersAndRender(); }
  function filterMood(val)       { currentMood = val; applyFiltersAndRender(); }
  function sort(val)             { currentSort = val; applyFiltersAndRender(); }

  function search(q) {
    searchQuery = q;
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !q);
    applyFiltersAndRender();
  }

  function clearSearch() {
    searchQuery = '';
    const input = document.getElementById('search-input');
    if (input) input.value = '';
    document.getElementById('search-clear')?.classList.add('hidden');
    applyFiltersAndRender();
  }

  function toggleBookmarksView() {
    showBookmarks = !showBookmarks; showHistory = false;
    document.getElementById('bookmarks-btn')?.classList.toggle('active', showBookmarks);
    document.getElementById('history-btn')?.classList.remove('active');
    applyFiltersAndRender();
  }

  function toggleHistoryView() {
    showHistory = !showHistory; showBookmarks = false;
    document.getElementById('history-btn')?.classList.toggle('active', showHistory);
    document.getElementById('bookmarks-btn')?.classList.remove('active');
    applyFiltersAndRender();
  }

  /* ── Bookmark ────────────────────────────────────────────── */
  function toggleBookmarkById(id, btn) {
    const state = loadState();
    const idx = state.bookmarks.indexOf(id);
    if (idx >= 0) { state.bookmarks.splice(idx, 1); btn?.classList.remove('active'); window.Toast?.info('Bookmark removed'); }
    else          { state.bookmarks.push(id); btn?.classList.add('active'); window.Toast?.success('Story bookmarked!'); }
    saveState(state);
    // Sync active reader
    if (activeStory?.id === id) _updateBookmarkBtn(idx < 0);
  }

  function toggleBookmark() {
    if (!activeStory) return;
    toggleBookmarkById(activeStory.id, document.getElementById('bookmark-btn'));
  }

  function _updateBookmarkBtn(bookmarked) {
    const btn = document.getElementById('bookmark-btn');
    if (btn) btn.classList.toggle('active', bookmarked);
  }

  /* ── Open Reader ─────────────────────────────────────────── */
  function openReader(id) {
    const story = allStories.find(s => s.id === id);
    if (!story) return;
    activeStory = story;
    fontSize = parseInt(localStorage.getItem('sl_font_size') || '16');

    document.getElementById('view-library')?.classList.add('hidden');
    document.getElementById('view-reader')?.classList.remove('hidden');

    // Toolbar
    const titleEl = document.getElementById('reader-story-title');
    if (titleEl) titleEl.textContent = story.title;
    document.getElementById('font-label').textContent = fontSize + 'px';

    // Bookmark state
    const state = loadState();
    _updateBookmarkBtn(state.bookmarks.includes(id));

    // Meta header
    const metaEl = document.getElementById('story-meta-header');
    if (metaEl) metaEl.innerHTML = `
      <div class="sl-meta-category">${story.category}</div>
      <div class="sl-meta-emoji">${story.emoji}</div>
      <div class="sl-meta-title">${story.title}</div>
      <div class="sl-meta-row">
        <span class="sl-meta-item"><i class="fas fa-clock"></i> ${story.readingTime} min read</span>
        <span class="sl-meta-item"><i class="fas fa-signal"></i> ${story.difficulty}</span>
        <span class="sl-meta-item"><i class="fas fa-star"></i> +${story.xp} XP</span>
        <span class="sl-meta-item"><i class="fas fa-eye"></i> ${story.readCount || 0} reads</span>
      </div>`;

    // Story text
    const textEl = document.getElementById('story-text');
    if (textEl) {
      textEl.style.fontSize = fontSize + 'px';
      // Format the fullStory: handle \n as paragraphs
      const formatted = story.fullStory
        .split('\n\n').map(para => {
          if (para.startsWith('**') && para.endsWith('**')) return `<h2>${para.slice(2,-2)}</h2>`;
          return `<p>${para}</p>`;
        }).join('');
      textEl.innerHTML = formatted;
    }

    // Reset state
    document.getElementById('ai-analysis-section')?.classList.add('hidden');
    document.getElementById('challenge-card')?.classList.add('hidden');
    document.getElementById('reflection-section')?.classList.add('hidden');
    document.getElementById('complete-banner')?.classList.add('hidden');
    document.getElementById('reading-progress-bar').style.width = '0%';
    document.getElementById('highlights-panel').style.display = 'none';
    readProgress = 0;
    readSeconds = 0;
    clearInterval(readTimer);

    // Start read timer
    readTimer = setInterval(() => {
      readSeconds++;
      // Simulate reading progress based on time (avg 200 wpm)
      const words = story.fullStory.split(' ').length;
      const totalReadSecs = (words / 200) * 60;
      const pct = Math.min(100, Math.round((readSeconds / totalReadSecs) * 100));
      readProgress = pct;
      _updateProgress(pct, story.readingTime, readSeconds);
      if (pct >= 90) { clearInterval(readTimer); _onReadComplete(); }
    }, 1000);

    // Scroll progress listener
    const body = document.getElementById('story-text');
    if (body) {
      window.addEventListener('scroll', _handleScrollProgress, { passive:true });
    }

    window.scrollTo({ top:0, behavior:'smooth' });

    // Log view
    _logView(id);
  }

  function _handleScrollProgress() {
    const storyEl = document.getElementById('story-text');
    if (!storyEl) return;
    const rect   = storyEl.getBoundingClientRect();
    const total  = rect.height;
    const scrolled = Math.max(0, -rect.top + window.innerHeight * 0.3);
    const pct   = Math.min(100, Math.round((scrolled / total) * 100));
    if (pct > readProgress) {
      readProgress = pct;
      _updateProgress(pct, activeStory?.readingTime || 3, readSeconds);
      if (pct >= 80 && !document.getElementById('ai-analysis-section')?.classList.contains('hidden') === false) {
        clearInterval(readTimer);
        _onReadComplete();
      }
    }
  }

  function _updateProgress(pct, totalMins, secs) {
    const bar = document.getElementById('reading-progress-bar');
    if (bar) bar.style.width = pct + '%';
    const label = document.getElementById('progress-label');
    if (label) label.textContent = pct + '% read';
    const remain = document.getElementById('time-remaining');
    if (remain) {
      const remainSecs = Math.max(0, (totalMins * 60) - secs);
      const m = Math.floor(remainSecs / 60), s = remainSecs % 60;
      remain.textContent = `~${m}:${String(s).padStart(2,'0')} remaining`;
    }
  }

  function _logView(id) {
    const state = loadState();
    if (!state.history.includes(id)) {
      state.history.push(id);
      state.totalRead = (state.totalRead || 0) + 1;
      // Update streak
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (state.lastReadDate === yesterday) state.readStreak++;
      else if (state.lastReadDate !== today) state.readStreak = 1;
      state.lastReadDate = today;
      saveState(state);
    }
  }

  function _onReadComplete() {
    if (!activeStory) return;
    const state = loadState();
    // Award XP
    if (!state.history.filter(id => id === activeStory.id).length > 1) {
      state.totalXP = (state.totalXP || 0) + activeStory.xp;
      saveState(state);
      window.Gamification?.addXP(activeStory.xp);
    }
    renderStats();

    // Show AI analysis (animated)
    _showAIAnalysis();
    // Show challenge
    _showChallengeCard();
    // Show reflection
    _showReflectionSection();
    // Show complete banner
    setTimeout(_showCompleteBanner, 1200);

    window.removeEventListener('scroll', _handleScrollProgress);
    window.Toast?.success(`📖 Story complete! +${activeStory.xp} XP earned!`);
    if (window.NB_Anim) NB_Anim.confettiBurst(40);
  }

  function _showAIAnalysis() {
    const section = document.getElementById('ai-analysis-section');
    const body    = document.getElementById('ai-analysis-body');
    const thinking = document.getElementById('ai-thinking');
    if (!section || !body || !activeStory) return;
    section.classList.remove('hidden');
    thinking?.classList.remove('hidden');
    body.innerHTML = '';
    setTimeout(() => {
      thinking?.classList.add('hidden');
      const s = activeStory;
      body.innerHTML = `
        <div class="sl-ai-section">
          <div class="sl-ai-section-label"><i class="fas fa-scroll"></i> Story Moral</div>
          <div class="sl-ai-section-body">${s.moral}</div>
        </div>
        <div class="sl-ai-section">
          <div class="sl-ai-section-label"><i class="fas fa-lightbulb"></i> Key Life Lessons</div>
          <ul class="sl-ai-lesson-list">${s.lifeLesson?.split('. ').filter(Boolean).map(l => `<li>${l.trim()}.</li>`).join('') ?? ''}</ul>
        </div>
        <div class="sl-ai-section">
          <div class="sl-ai-section-label"><i class="fas fa-mobile-alt"></i> Digital Application</div>
          <div class="sl-ai-section-body">${s.digitalApplication}</div>
        </div>
        ${s.quote ? `<div class="sl-ai-section" style="border-left:3px solid var(--sl-gold);padding-left:14px;"><div class="sl-ai-section-label"><i class="fas fa-quote-left"></i> Wisdom Quote</div><div class="sl-ai-section-body" style="font-style:italic;font-size:1rem;">"${s.quote}"</div></div>` : ''}
        <div style="margin-top:12px;"><div class="sl-ai-tags">${(s.tags||[]).map(t=>`<span class="sl-ai-tag">${t}</span>`).join('')}</div></div>
      `;
      section.scrollIntoView({ behavior:'smooth', block:'nearest' });
    }, 1800);
  }

  function _showChallengeCard() {
    const card = document.getElementById('challenge-card');
    if (!card || !activeStory) return;
    setTimeout(() => {
      card.classList.remove('hidden');
      card.innerHTML = `
        <div class="sl-challenge-label"><i class="fas fa-crosshairs"></i> Today's Challenge — Inspired by this story</div>
        <div class="sl-challenge-title">${activeStory.title} Challenge</div>
        <div class="sl-challenge-body">${activeStory.dailyChallenge}</div>
        <button class="sl-challenge-do-btn" onclick="SL.acceptChallenge(${activeStory.id})"><i class="fas fa-check"></i> Accept Challenge (+30 XP)</button>
      `;
    }, 2200);
  }

  function _showReflectionSection() {
    const section = document.getElementById('reflection-section');
    const qEl = document.getElementById('reflection-question');
    const inputEl = document.getElementById('reflection-input');
    if (!section || !activeStory) return;
    setTimeout(() => {
      section.classList.remove('hidden');
      if (qEl) qEl.textContent = activeStory.reflectionQuestion;
      // Restore saved reflection
      const state = loadState();
      if (inputEl && state.reflections[activeStory.id]) inputEl.value = state.reflections[activeStory.id];
    }, 2600);
  }

  function _showCompleteBanner() {
    const banner = document.getElementById('complete-banner');
    const rewards = document.getElementById('complete-rewards');
    if (!banner || !activeStory) return;
    const state = loadState();
    banner.classList.remove('hidden');
    if (rewards) rewards.innerHTML = `
      <div class="sl-complete-reward"><span class="sl-complete-reward-val">+${activeStory.xp}</span><span class="sl-complete-reward-lbl">XP</span></div>
      <div class="sl-complete-reward"><span class="sl-complete-reward-val">+${activeStory.coins || Math.round(activeStory.xp/2)}</span><span class="sl-complete-reward-lbl">Coins</span></div>
      <div class="sl-complete-reward"><span class="sl-complete-reward-val">${state.readStreak}🔥</span><span class="sl-complete-reward-lbl">Streak</span></div>
      <div class="sl-complete-reward"><span class="sl-complete-reward-val">${state.totalRead}</span><span class="sl-complete-reward-lbl">Total Read</span></div>
    `;
    banner.scrollIntoView({ behavior:'smooth', block:'nearest' });
  }

  function acceptChallenge(id) {
    const state = loadState();
    if (!state.completedChallenges.includes(id)) {
      state.completedChallenges.push(id);
      state.totalXP = (state.totalXP || 0) + 30;
      saveState(state);
      window.Gamification?.addXP(30);
      window.Toast?.success('Challenge accepted! +30 XP. Complete it today!');
      renderStats();
    } else {
      window.Toast?.info('Challenge already accepted!');
    }
  }

  function saveReflection() {
    if (!activeStory) return;
    const input = document.getElementById('reflection-input');
    if (!input?.value.trim()) { window.Toast?.warning('Write your reflection first!'); return; }
    const state = loadState();
    state.reflections[activeStory.id] = input.value.trim();
    state.totalXP = (state.totalXP || 0) + 15;
    saveState(state);
    window.Gamification?.addXP(15);
    window.Toast?.success('Reflection saved! +15 XP 💭');
    renderStats();
  }

  function closeReader() {
    clearInterval(readTimer);
    window.removeEventListener('scroll', _handleScrollProgress);
    stopNarration();
    activeStory = null;
    document.getElementById('view-library')?.classList.remove('hidden');
    document.getElementById('view-reader')?.classList.add('hidden');
    applyFiltersAndRender();
    window.scrollTo({ top:0, behavior:'smooth' });
  }

  function nextStory() {
    if (!activeStory) return;
    const idx = allStories.findIndex(s => s.id === activeStory.id);
    const next = allStories[idx + 1] || allStories[0];
    openReader(next.id);
  }

  /* ── Font Size ──────────────────────────────────────────── */
  function increaseFontSize() {
    fontSize = Math.min(fontSize + 2, 24);
    _applyFontSize();
  }
  function decreaseFontSize() {
    fontSize = Math.max(fontSize - 2, 12);
    _applyFontSize();
  }
  function _applyFontSize() {
    const el = document.getElementById('story-text');
    if (el) el.style.fontSize = fontSize + 'px';
    const lbl = document.getElementById('font-label');
    if (lbl) lbl.textContent = fontSize + 'px';
    localStorage.setItem('sl_font_size', fontSize);
  }

  /* ── Text-to-Speech ─────────────────────────────────────── */
  function toggleNarration() {
    if (narrateUtter && window.speechSynthesis.speaking) { stopNarration(); return; }
    if (!activeStory) return;
    const text = activeStory.fullStory.replace(/\n/g, ' ');
    narrateUtter = new SpeechSynthesisUtterance(text);
    narrateUtter.rate = 0.88;
    narrateUtter.pitch = 1;
    narrateUtter.lang = 'en-US';
    // Pick a pleasant voice if available
    const voices = window.speechSynthesis.getVoices();
    const pref = voices.find(v => v.name.includes('Samantha') || v.name.includes('Google UK English') || v.name.includes('Daniel')) || voices[0];
    if (pref) narrateUtter.voice = pref;

    narrateUtter.onstart  = () => { _showNarrationBar(true); document.getElementById('narrate-btn')?.classList.add('active'); };
    narrateUtter.onend    = () => { _showNarrationBar(false); document.getElementById('narrate-btn')?.classList.remove('active'); };
    narrateUtter.onerror  = () => { _showNarrationBar(false); window.Toast?.error('Narration failed. Your browser may not support speech synthesis.'); };
    narrateUtter.onboundary = (e) => {
      if (e.name === 'word') {
        const pct = Math.min(100, Math.round((e.charIndex / text.length) * 100));
        const fill = document.getElementById('narr-fill');
        if (fill) fill.style.width = pct + '%';
        const status = document.getElementById('narr-status');
        if (status) status.textContent = pct + '% complete';
      }
    };
    window.speechSynthesis.speak(narrateUtter);
  }

  function stopNarration() {
    window.speechSynthesis.cancel();
    narrateUtter = null;
    _showNarrationBar(false);
    document.getElementById('narrate-btn')?.classList.remove('active');
  }

  function _showNarrationBar(show) {
    const bar = document.getElementById('narration-bar');
    if (bar) bar.classList.toggle('hidden', !show);
  }

  /* ── Highlight Mode ─────────────────────────────────────── */
  function toggleHighlightMode() {
    highlightMode = !highlightMode;
    document.getElementById('highlight-btn')?.classList.toggle('active', highlightMode);
    if (highlightMode) {
      document.getElementById('story-text')?.addEventListener('mouseup', _handleHighlight);
      window.Toast?.info('Highlight mode ON — select any text to highlight it');
    } else {
      document.getElementById('story-text')?.removeEventListener('mouseup', _handleHighlight);
    }
  }

  function _handleHighlight() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !activeStory) return;
    const text = sel.toString().trim();
    if (text.length < 10) return;
    // Wrap selection in highlight span
    try {
      const range = sel.getRangeAt(0);
      const span  = document.createElement('span');
      span.className = 'sl-highlighted';
      span.title = 'Click to remove highlight';
      span.onclick = () => { const p = span.parentNode; p.replaceChild(document.createTextNode(span.textContent), span); };
      range.surroundContents(span);
      sel.removeAllRanges();
      // Save highlight
      const state = loadState();
      if (!state.highlights[activeStory.id]) state.highlights[activeStory.id] = [];
      state.highlights[activeStory.id].push(text);
      saveState(state);
      _renderHighlightsList();
    } catch(e) {}
  }

  function _renderHighlightsList() {
    if (!activeStory) return;
    const state = loadState();
    const h = state.highlights[activeStory.id] || [];
    const panel = document.getElementById('highlights-panel');
    const list  = document.getElementById('highlights-list');
    if (!panel || !list) return;
    panel.style.display = h.length ? 'block' : 'none';
    list.innerHTML = h.map((hl,i) => `<div class="sl-highlight-item" title="Click to delete" onclick="SL._deleteHighlight(${i})">"${hl}"</div>`).join('');
  }

  function _deleteHighlight(idx) {
    if (!activeStory) return;
    const state = loadState();
    state.highlights[activeStory.id]?.splice(idx, 1);
    saveState(state);
    _renderHighlightsList();
  }

  /* ── Scroll Progress for reader ─────────────────────────── */
  function initScrollProgress() {
    // Just attach scroll handler globally; _handleScrollProgress is conditionally registered
  }

  /* ── Sidebar + Theme ─────────────────────────────────────── */
  function initSidebar() {
    const m = document.getElementById('topbar-menu-btn');
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    const cl = document.getElementById('sidebar-close');
    const open  = () => { sb?.classList.add('open'); ov?.classList.add('show'); };
    const close = () => { sb?.classList.remove('open'); ov?.classList.remove('show'); };
    m?.addEventListener('click', open);
    cl?.addEventListener('click', close);
    ov?.addEventListener('click', close);
  }

  function initTheme() {
    const t = localStorage.getItem('nb_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const cur  = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nb_theme', next);
      const ic = document.getElementById('theme-icon');
      if (ic) ic.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  }

  /* ── Built-in fallback stories (if JSON fails) ──────────── */
  function _getBuiltInStories() {
    return [
      { id:1, title:'The Lion and the Rabbit', category:'Panchatantra', difficulty:'Easy', readingTime:3, emoji:'🦁', color:'#F59E0B', tags:['intelligence','patience'], moods:['angry','stressed'], summary:'A cunning rabbit outsmarts a ferocious lion.', fullStory:'Once upon a time in a great forest, there lived a ferocious lion. A clever rabbit led him to a well where he saw his own reflection and leaped in. Intelligence defeated brute force.', moral:'Intelligence is stronger than anger.', lifeLesson:'Calm thinking beats reactive aggression.', digitalApplication:'Pause before reacting online.', reflectionQuestion:'When did reacting in anger make things worse?', dailyChallenge:'Pause 30 seconds before responding to anything frustrating today.', quote:'The wise man fights with his mind.', xp:50, coins:25, readCount:0, featured:true },
      { id:2, title:"Kalam's Dream", category:'APJ Abdul Kalam', difficulty:'Easy', readingTime:4, emoji:'🚀', color:'#6366F1', tags:['dreams','persistence'], moods:['unmotivated'], summary:'APJ Kalam rose from poverty to the Presidency through focused dreams.', fullStory:'Kalam was born poor, sold newspapers, studied by lamplight — and became the Missile Man of India and the 11th President.', moral:'Dreams backed by discipline overcome any obstacle.', lifeLesson:'Every focused hour builds your destiny.', digitalApplication:'Replace scrolling time with learning time.', reflectionQuestion:'What is your biggest dream?', dailyChallenge:'Study for 45 minutes with phone away.', quote:'Dreams transform into thoughts and thoughts result in action.', xp:70, coins:35, readCount:0, featured:true }
    ];
  }

  /* ── Public API ──────────────────────────────────────────── */
  return {
    init, openReader, closeReader, nextStory,
    filterCategory, filterDifficulty, filterMood, sort, search, clearSearch,
    toggleBookmarksView, toggleHistoryView, toggleBookmarkById, toggleBookmark,
    increaseFontSize, decreaseFontSize,
    toggleNarration, stopNarration,
    toggleHighlightMode, _deleteHighlight,
    saveReflection, acceptChallenge,
    goPage
  };
})();

document.addEventListener('DOMContentLoaded', () => SL.init());
