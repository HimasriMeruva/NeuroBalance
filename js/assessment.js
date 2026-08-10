/* ============================================================
   NeuroBalance — Assessment Logic
   ============================================================ */

const QUESTIONS = [
  // Social Media (1-5)
  { id: 1, category: 'Social Media', icon: 'fab fa-instagram', text: 'How many hours do you spend on social media per day?', options: ['Less than 1 hour', '1–2 hours', '3–4 hours', '5–6 hours', 'More than 7 hours'], weights: [0, 1, 2, 3, 4] },
  { id: 2, category: 'Social Media', icon: 'fab fa-instagram', text: 'Do you check social media first thing in the morning before getting out of bed?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost always'], weights: [0, 1, 2, 3, 4] },
  { id: 3, category: 'Social Media', icon: 'fab fa-instagram', text: 'Do you feel anxious or upset when you can\'t check social media?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 4, category: 'Social Media', icon: 'fab fa-instagram', text: 'Do you compare yourself negatively to others on social media?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Constantly'], weights: [0, 1, 2, 3, 4] },
  { id: 5, category: 'Social Media', icon: 'fab fa-instagram', text: 'Have you tried to cut down social media use but failed?', options: ['Never tried', 'Succeeded easily', 'Succeeded with effort', 'Partially failed', 'Always fail'], weights: [0, 0, 1, 2, 4] },

  // Gaming (6-10)
  { id: 6, category: 'Gaming', icon: 'fas fa-gamepad', text: 'How many hours do you spend gaming per day?', options: ['I don\'t game', 'Less than 1 hour', '1–3 hours', '4–6 hours', '7+ hours'], weights: [0, 0, 1, 3, 4] },
  { id: 7, category: 'Gaming', icon: 'fas fa-gamepad', text: 'Do you lose track of time while gaming?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Every time'], weights: [0, 1, 2, 3, 4] },
  { id: 8, category: 'Gaming', icon: 'fas fa-gamepad', text: 'Do games interfere with your responsibilities (work/school)?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 9, category: 'Gaming', icon: 'fas fa-gamepad', text: 'Do you feel irritable when you can\'t play?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 10, category: 'Gaming', icon: 'fas fa-gamepad', text: 'Do you use gaming to escape problems or negative feelings?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },

  // Doom Scrolling (11-15)
  { id: 11, category: 'Doom Scrolling', icon: 'fas fa-scroll', text: 'How often do you scroll through feeds without a specific goal?', options: ['Rarely', 'Once a day', '2–3 times daily', 'Several times daily', 'Constantly'], weights: [0, 1, 2, 3, 4] },
  { id: 12, category: 'Doom Scrolling', icon: 'fas fa-scroll', text: 'Do you scroll to the point of feeling numb, bored, or worse?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 13, category: 'Doom Scrolling', icon: 'fas fa-scroll', text: 'Do you keep scrolling even when you want to stop?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Can\'t stop'], weights: [0, 1, 2, 3, 4] },
  { id: 14, category: 'Doom Scrolling', icon: 'fas fa-scroll', text: 'Have you ever missed sleep to keep scrolling?', options: ['Never', 'Once or twice', 'Monthly', 'Weekly', 'Most nights'], weights: [0, 1, 2, 3, 4] },
  { id: 15, category: 'Doom Scrolling', icon: 'fas fa-scroll', text: 'Do you feel worse after long scrolling sessions but continue anyway?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },

  // Sleep (16-20)
  { id: 16, category: 'Sleep Disturbance', icon: 'fas fa-moon', text: 'How often do you use your phone in bed before sleeping?', options: ['Never', 'Rarely', 'Sometimes', 'Most nights', 'Every night'], weights: [0, 1, 2, 3, 4] },
  { id: 17, category: 'Sleep Disturbance', icon: 'fas fa-moon', text: 'How many hours of sleep do you get on average?', options: ['8+ hours', '7–8 hours', '6–7 hours', '5–6 hours', 'Less than 5'], weights: [0, 0, 1, 3, 4] },
  { id: 18, category: 'Sleep Disturbance', icon: 'fas fa-moon', text: 'Do screen notifications wake you up at night?', options: ['No, phone is off/silent', 'Rarely', 'Sometimes', 'Often', 'Frequently'], weights: [0, 1, 2, 3, 4] },
  { id: 19, category: 'Sleep Disturbance', icon: 'fas fa-moon', text: 'Do you check your phone immediately when you wake up at night?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 20, category: 'Sleep Disturbance', icon: 'fas fa-moon', text: 'Do you feel rested most mornings?', options: ['Always', 'Usually', 'Sometimes', 'Rarely', 'Never'], weights: [0, 1, 2, 3, 4] },

  // Productivity (21-25)
  { id: 21, category: 'Productivity Loss', icon: 'fas fa-briefcase', text: 'How often do digital distractions prevent you from completing tasks?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 22, category: 'Productivity Loss', icon: 'fas fa-briefcase', text: 'How long can you focus without checking your phone?', options: ['60+ minutes', '30–60 minutes', '15–30 minutes', '5–15 minutes', 'Under 5 minutes'], weights: [0, 0, 1, 3, 4] },
  { id: 23, category: 'Productivity Loss', icon: 'fas fa-briefcase', text: 'Do you feel your phone use has impacted your career or grades?', options: ['Not at all', 'Slightly', 'Moderately', 'Significantly', 'Severely'], weights: [0, 1, 2, 3, 4] },
  { id: 24, category: 'Productivity Loss', icon: 'fas fa-briefcase', text: 'Do you procrastinate by going on your phone?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'My main distraction'], weights: [0, 1, 2, 3, 4] },
  { id: 25, category: 'Productivity Loss', icon: 'fas fa-briefcase', text: 'Do you multitask with devices during meetings or conversations?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },

  // Emotional Dependence (26-30)
  { id: 26, category: 'Emotional Dependence', icon: 'fas fa-heart', text: 'Do you use your phone to cope with loneliness or sadness?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 27, category: 'Emotional Dependence', icon: 'fas fa-heart', text: 'Do you feel happier receiving likes or social media validation?', options: ['Not really', 'Slightly', 'Somewhat', 'Significantly', 'Completely depends on it'], weights: [0, 1, 2, 3, 4] },
  { id: 28, category: 'Emotional Dependence', icon: 'fas fa-heart', text: 'Do you feel empty or bored without access to your devices?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },
  { id: 29, category: 'Emotional Dependence', icon: 'fas fa-heart', text: 'Has excessive device use strained your personal relationships?', options: ['Never', 'Rarely', 'Somewhat', 'Significantly', 'Severely'], weights: [0, 1, 2, 3, 4] },
  { id: 30, category: 'Emotional Dependence', icon: 'fas fa-heart', text: 'Do you prefer digital interaction over in-person connection?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'], weights: [0, 1, 2, 3, 4] },

  // Anxiety (31-35)
  { id: 31, category: 'Anxiety Without Devices', icon: 'fas fa-exclamation-triangle', text: 'Do you feel anxious when your phone battery is low?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Severely anxious'], weights: [0, 1, 2, 3, 4] },
  { id: 32, category: 'Anxiety Without Devices', icon: 'fas fa-exclamation-triangle', text: 'How do you feel when you forget your phone at home?', options: ['Fine', 'Slightly off', 'Uncomfortable', 'Anxious', 'Panicked'], weights: [0, 1, 2, 3, 4] },
  { id: 33, category: 'Anxiety Without Devices', icon: 'fas fa-exclamation-triangle', text: 'Do you experience phantom phone vibrations (feel vibrations that didn\'t happen)?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Daily'], weights: [0, 1, 2, 3, 4] },
  { id: 34, category: 'Anxiety Without Devices', icon: 'fas fa-exclamation-triangle', text: 'Do you feel a compulsive need to respond to messages immediately?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Can\'t delay response'], weights: [0, 1, 2, 3, 4] },
  { id: 35, category: 'Anxiety Without Devices', icon: 'fas fa-exclamation-triangle', text: 'Have you experienced FOMO (fear of missing out) due to not checking your phone?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Constant FOMO'], weights: [0, 1, 2, 3, 4] },

  // Attention (36-40)
  { id: 36, category: 'Attention Span', icon: 'fas fa-brain', text: 'Has your ability to read long texts or books decreased recently?', options: ['Not at all', 'Slightly', 'Noticeably', 'Significantly', 'Can\'t read more than a paragraph'], weights: [0, 1, 2, 3, 4] },
  { id: 37, category: 'Attention Span', icon: 'fas fa-brain', text: 'Do you find it difficult to watch movies/shows without checking your phone?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Can\'t watch without phone'], weights: [0, 1, 2, 3, 4] },
  { id: 38, category: 'Attention Span', icon: 'fas fa-brain', text: 'Do you find yourself constantly craving new stimulation or novelty?', options: ['Not really', 'Mildly', 'Somewhat', 'Strongly', 'Extremely'], weights: [0, 1, 2, 3, 4] },
  { id: 39, category: 'Attention Span', icon: 'fas fa-brain', text: 'Do you find it hard to be present in conversations without distraction?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always distracted'], weights: [0, 1, 2, 3, 4] },
  { id: 40, category: 'Attention Span', icon: 'fas fa-brain', text: 'Do you feel your memory and focus have declined due to screen usage?', options: ['Not at all', 'Slightly', 'Moderately', 'Significantly', 'Severely'], weights: [0, 1, 2, 3, 4] }
];

let currentQuestion = 0;
let answers = {};

function startAssessment() {
  document.getElementById('screen-start').classList.add('hidden');
  document.getElementById('screen-questions').classList.remove('hidden');
  currentQuestion = 0;
  answers = {};
  renderQuestion(0);
}

function renderQuestion(index) {
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;

  document.getElementById('question-category').innerHTML = `<i class="${q.icon}"></i> ${q.category}`;
  document.getElementById('question-counter').textContent = `${index + 1} / ${total}`;
  document.getElementById('q-number').textContent = `Question ${index + 1}`;
  document.getElementById('q-text').textContent = q.text;
  document.getElementById('apb-fill').style.width = `${((index + 1) / total) * 100}%`;
  document.getElementById('prev-btn').style.visibility = index === 0 ? 'hidden' : 'visible';
  document.getElementById('next-btn').textContent = index === total - 1 ? 'Finish' : 'Next';
  document.getElementById('next-btn').innerHTML = index === total - 1
    ? '<i class="fas fa-check-circle"></i> Finish'
    : 'Next <i class="fas fa-arrow-right"></i>';

  const optionsContainer = document.getElementById('answer-options');
  optionsContainer.innerHTML = q.options.map((opt, i) => `
    <div class="answer-option ${answers[q.id] === i ? 'selected' : ''}" data-index="${i}" onclick="selectAnswer(${q.id}, ${i})">
      <div class="option-dot"></div>
      <span class="option-text">${opt}</span>
    </div>
  `).join('');
}

function selectAnswer(qId, optIndex) {
  answers[qId] = optIndex;
  document.querySelectorAll('.answer-option').forEach(el => el.classList.remove('selected'));
  document.querySelectorAll(`.answer-option[data-index="${optIndex}"]`).forEach(el => el.classList.add('selected'));
}

function nextQuestion() {
  const q = QUESTIONS[currentQuestion];
  if (answers[q.id] === undefined) {
    Toast.warning('Please select an answer before continuing.');
    return;
  }
  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion++;
    renderQuestion(currentQuestion);
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion(currentQuestion);
  }
}

function showResults() {
  document.getElementById('screen-questions').classList.add('hidden');
  document.getElementById('screen-results').classList.remove('hidden');

  // Calculate scores
  const dimensions = {
    'Social Media': { questions: [1,2,3,4,5], icon: 'fab fa-instagram', color: '#E1306C' },
    'Gaming': { questions: [6,7,8,9,10], icon: 'fas fa-gamepad', color: '#7C3AED' },
    'Doom Scrolling': { questions: [11,12,13,14,15], icon: 'fas fa-scroll', color: '#F59E0B' },
    'Sleep': { questions: [16,17,18,19,20], icon: 'fas fa-moon', color: '#06B6D4' },
    'Productivity': { questions: [21,22,23,24,25], icon: 'fas fa-briefcase', color: '#10B981' },
    'Emotional': { questions: [26,27,28,29,30], icon: 'fas fa-heart', color: '#EF4444' },
    'Anxiety': { questions: [31,32,33,34,35], icon: 'fas fa-exclamation-triangle', color: '#F97316' },
    'Attention': { questions: [36,37,38,39,40], icon: 'fas fa-brain', color: '#6366F1' }
  };

  let totalScore = 0;
  let maxScore = QUESTIONS.length * 4;
  const dimScores = {};

  Object.entries(dimensions).forEach(([name, dim]) => {
    let dimTotal = 0;
    dim.questions.forEach(qId => {
      const answerIndex = answers[qId] ?? 0;
      const q = QUESTIONS.find(q => q.id === qId);
      dimTotal += q ? q.weights[answerIndex] : 0;
    });
    dimScores[name] = Math.round((dimTotal / 20) * 100);
    totalScore += dimTotal;
  });

  const score = Math.round((totalScore / maxScore) * 100);
  const { level, label, color, desc, plan } = getRiskLevel(score);

  // Get top issue
  const topDim = Object.entries(dimScores).sort((a, b) => b[1] - a[1])[0];

  const container = document.getElementById('results-content');
  container.innerHTML = `
    <div class="results-hero glass">
      <div class="results-score">${score}</div>
      <div class="risk-badge risk-${level}"><i class="fas fa-circle"></i> ${label}</div>
      <h2 style="color:var(--text);margin-bottom:12px;">Your Digital Addiction Score</h2>
      <p style="max-width:500px;margin:0 auto;">${desc}</p>
    </div>

    <div style="max-width:700px;margin:0 auto 24px;">
      <div class="glass" style="padding:24px;border-radius:var(--radius);margin-bottom:16px;">
        <h3 style="color:var(--text);margin-bottom:8px;display:flex;align-items:center;gap:8px;">
          <i class="fas fa-exclamation-circle" style="color:${color}"></i> Primary Concern: ${topDim[0]}
        </h3>
        <p>Your highest risk area is <strong style="color:${color}">${topDim[0]}</strong> with a score of ${topDim[1]}/100. Your recovery plan will prioritize this dimension first.</p>
      </div>
    </div>

    <div class="dimension-scores">
      ${Object.entries(dimScores).map(([name, val]) => {
        const dim = dimensions[name];
        const dimColor = val > 70 ? '#EF4444' : val > 45 ? '#F59E0B' : '#10B981';
        return `
          <div class="dim-score-card glass">
            <div class="dim-score-header">
              <span class="dim-score-label"><i class="${dim.icon}" style="color:${dim.color}"></i> ${name}</span>
              <span class="dim-score-value" style="color:${dimColor}">${val}/100</span>
            </div>
            <div class="dim-score-bar"><div class="dim-score-fill" style="width:${val}%;background:${dimColor}"></div></div>
          </div>`;
      }).join('')}
    </div>

    <div style="max-width:700px;margin:0 auto 24px;">
      <div class="glass" style="padding:28px;border-radius:var(--radius);">
        <h3 style="color:var(--text);margin-bottom:16px;"><i class="fas fa-route" style="color:var(--primary)"></i> Your Personalized Recovery Plan</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${plan.map((step, i) => `
            <div style="display:flex;align-items:flex-start;gap:12px;">
              <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--secondary));display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;color:#fff;flex-shrink:0;">${i+1}</div>
              <p style="margin:0;color:var(--text-muted);font-size:0.9rem;padding-top:4px;">${step}</p>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div style="max-width:700px;margin:0 auto;display:flex;gap:12px;flex-wrap:wrap;">
      <a href="recovery.html" class="btn btn-primary btn-lg"><i class="fas fa-route"></i> Start Recovery Plan</a>
      <a href="dashboard.html" class="btn btn-ghost btn-lg"><i class="fas fa-th-large"></i> Go to Dashboard</a>
      <button class="btn btn-ghost btn-lg" onclick="retakeAssessment()"><i class="fas fa-redo"></i> Retake</button>
    </div>
  `;

  // Save results
  const assessmentResult = { score, level, label, dimScores, date: new Date().toISOString() };
  Store.set('assessment_result', assessmentResult);
  Store.set('assessment_done', true);
  Gamification.addXP(200);
  Toast.success('Assessment complete! +200 XP earned 🎉');
}

function getRiskLevel(score) {
  if (score <= 20) return {
    level: 'healthy', label: 'Healthy', color: '#10B981',
    desc: 'Your digital habits are in great shape! Keep maintaining these healthy boundaries with technology.',
    plan: ['Continue your current healthy screen time habits', 'Try our Focus Mode to boost productivity further', 'Set goals for maintaining your wellness streak', 'Share your strategies with friends who may be struggling']
  };
  if (score <= 40) return {
    level: 'mild', label: 'Mild Risk', color: '#06B6D4',
    desc: 'You show some signs of digital dependency. Early intervention will prevent escalation.',
    plan: ['Set a 2-hour daily social media limit', 'Implement a 30-minute phone-free morning routine', 'Use Focus Mode for study/work sessions', 'Try a 1-day phone detox this weekend']
  };
  if (score <= 60) return {
    level: 'moderate', label: 'Moderate Risk', color: '#F59E0B',
    desc: 'Your digital habits are affecting your wellbeing. A structured recovery plan will help significantly.',
    plan: ['Reduce daily screen time by 2 hours starting this week', 'Delete the top 2 most-used apps from your phone for 7 days', 'Replace scrolling time with a physical hobby', 'Use our 21-day recovery program with daily missions', 'Practice digital-free meals and conversations']
  };
  if (score <= 80) return {
    level: 'severe', label: 'Severe Risk', color: '#EF4444',
    desc: 'Your digital addiction is significantly impacting your life. Focused recovery is urgently needed.',
    plan: ['Start our intensive 21-day digital detox program today', 'Remove all social media apps for 30 days', 'Engage a friend or family member as an accountability partner', 'Schedule daily 30-min mindfulness/meditation sessions', 'Seek professional counseling for behavioral support', 'Use our Emergency Wellness Center for crisis moments']
  };
  return {
    level: 'critical', label: 'Critical', color: '#FCA5A5',
    desc: 'Your digital addiction is at a critical level affecting all areas of life. Immediate action is essential.',
    plan: ['Contact a mental health professional immediately', 'Begin digital detox with professional supervision', 'Notify trusted family members/friends for support', 'Remove all non-essential apps from all devices', 'Attend our Emergency Wellness sessions daily', 'Follow the intensive 21-day crisis recovery protocol', 'Block all social platforms at router level for 2 weeks']
  };
}

function retakeAssessment() {
  currentQuestion = 0;
  answers = {};
  document.getElementById('screen-results').classList.add('hidden');
  document.getElementById('screen-start').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  if (!Auth.requireAuth()) return;
});
