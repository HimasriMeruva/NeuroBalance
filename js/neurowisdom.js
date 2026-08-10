'use strict';
/* ============================================================
   NeuroWisdom — AI Wisdom & Personal Growth Hub
   ============================================================ */

/* ── Wisdom Quotes ───────────────────────────────────────── */
const WISDOM_QUOTES = [
  { text:"The mind is everything. What you think, you become.", author:"Gautama Buddha" },
  { text:"You have a right to perform your duty, but not to the fruits of your actions.", author:"Bhagavad Gita, 2.47" },
  { text:"Dream is not that which you see while sleeping; it is something that does not let you sleep.", author:"APJ Abdul Kalam" },
  { text:"Arise, awake and stop not until the goal is reached.", author:"Swami Vivekananda" },
  { text:"Be the change you wish to see in the world.", author:"Mahatma Gandhi" },
  { text:"The best time to plant a tree was 20 years ago. The second best time is now.", author:"Chinese Proverb" },
  { text:"In the middle of every difficulty lies opportunity.", author:"Albert Einstein" },
  { text:"Strength does not come from physical capacity. It comes from an indomitable will.", author:"Mahatma Gandhi" },
  { text:"Whatever you are, be a good one.", author:"Abraham Lincoln" },
  { text:"The only way to do great work is to love what you do.", author:"Steve Jobs" },
  { text:"It does not matter how slowly you go as long as you do not stop.", author:"Confucius" },
  { text:"A wise man adapts himself to circumstances, as water shapes itself to the vessel that contains it.", author:"Chinese Proverb" },
  { text:"The secret of health for both mind and body is not to mourn for the past, nor to worry about the future, but to live the present moment wisely and earnestly.", author:"Gautama Buddha" },
  { text:"Your mind is a garden, your thoughts are the seeds. You can grow flowers, or you can grow weeds.", author:"Unknown" },
  { text:"First say to yourself what you would be; and then do what you have to do.", author:"Epictetus" }
];

/* ── Bhagavad Gita Verses ────────────────────────────────── */
const GITA_VERSES = [
  {
    chapter:2, verse:47,
    sanskrit:"Karmanye Vadhikaraste Ma Phaleshu Kadachana",
    transliteration:"Karmany-evādhikāras te mā phaleṣhu kadāchana",
    english:"You have the right to perform your duties, but you are not entitled to the fruits of your actions. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.",
    theme:"Action & Detachment",
    digital:"Stop obsessing over likes, comments, and validation. Focus on creating, learning, and contributing. The algorithm's response is not your worth.",
    mission:"Work on one important task today without checking results, notifications, or social media for 45 minutes.",
    tags:["Focus","Action","Detachment","Productivity"]
  },
  {
    chapter:6, verse:5,
    sanskrit:"Uddhared Atmanatmanam Natmanam Avasadayet",
    transliteration:"Uddhared ātmanā''tmānaṁ nātmānam avasādayet",
    english:"Let a man lift himself by his own Self alone; let him not lower himself; for the Self alone is the friend of oneself, and the Self alone is the enemy of oneself.",
    theme:"Self-Discipline",
    digital:"Your phone habits are either lifting you or lowering you. Be your own best friend by choosing focus over distraction.",
    mission:"Set a 2-hour phone-free study or work session. You are the master of your attention.",
    tags:["Discipline","Self-Control","Focus","Willpower"]
  },
  {
    chapter:3, verse:27,
    sanskrit:"Prakrityaiva Cha Karmani Kriyamanani Sarvasah",
    transliteration:"Prakr̥tyaiva cha karmāṇi kriyamāṇāni sarvaśaḥ",
    english:"All activities are carried out by the three qualities of material nature. But in ignorance, the soul deluded by false ego thinks itself the doer.",
    theme:"Awareness",
    digital:"Social media algorithms manipulate your behavior. Awareness is the first step to freedom from digital addiction.",
    mission:"Track every time you unconsciously reach for your phone today. Count it — awareness builds self-control.",
    tags:["Awareness","Mindfulness","Digital Wellness"]
  },
  {
    chapter:2, verse:14,
    sanskrit:"Matra-sparshas Tu Kaunteya Sitosna-sukha-duhkhada",
    transliteration:"Mātrā-sparśhās tu kaunteya śhītoṣhṇa-sukha-duḥkha-dāḥ",
    english:"O son of Kunti, the contact between the senses and the sense objects gives rise to transitory perceptions of happiness and distress. These are non-permanent; they come and go.",
    theme:"Emotional Balance",
    digital:"Dopamine hits from social media are temporary. Real satisfaction comes from growth, learning, and genuine connection.",
    mission:"When you feel the urge to scroll for entertainment, substitute it with a 5-minute deep breathing or reading session.",
    tags:["Emotions","Patience","Balance","Mindfulness"]
  },
  {
    chapter:4, verse:7,
    sanskrit:"Yada Yada Hi Dharmasya Glanir Bhavati Bharata",
    transliteration:"Yadā yadā hi dharmasya glānir bhavati bhārata",
    english:"Whenever there is a decline in righteousness and an increase in unrighteousness, O Arjuna, at that time I manifest myself on earth.",
    theme:"Purpose & Values",
    digital:"When your digital habits decline — when scrolling replaces learning — that is the moment to rise, like Arjuna, and return to your dharma.",
    mission:"Identify one productive activity you've been neglecting due to phone use. Do it today for 30 minutes.",
    tags:["Purpose","Values","Discipline","Growth"]
  },
  {
    chapter:6, verse:35,
    sanskrit:"Asamsayam Maha-baho Mano Durnigraham Chalam",
    transliteration:"Asaṁśayaṁ mahā-bāho mano durnigrahaṁ chalaṁ",
    english:"O mighty-armed Arjuna, undoubtedly the mind is restless and difficult to restrain. But by practice and by dispassion it can be controlled.",
    theme:"Mind Control",
    digital:"The restless mind that craves constant stimulation from screens can be tamed — through daily practice of focused work and mindful restraint.",
    mission:"Practice 10 minutes of meditation before opening any social media today. Observe your mind.",
    tags:["Meditation","Mind Control","Discipline","Focus"]
  }
];

/* ── Stories Library ─────────────────────────────────────── */
const STORIES = [
  {
    id:'lion-rabbit', title:'The Lion and the Rabbit', emoji:'🦁', category:'Panchatantra', color:'#F59E0B',
    readTime:3, difficulty:'Easy', theme:'Intelligence over Anger',
    preview:'A cunning rabbit outsmarts a ferocious lion through wit rather than strength.',
    content:`<h2>The Lion and the Rabbit</h2>
<p>Once upon a time in a great forest, there lived a ferocious lion named Bhasuraka who killed animals without mercy, far more than he needed for food. The other animals gathered and made a pact: each day, one animal would willingly come to the lion as food, so he would stop killing indiscriminately.</p>
<p>When the day came for a small rabbit, the clever creature had a plan. He arrived late, making the lion furious.</p>
<p><strong>"Why are you late?"</strong> roared the lion. <strong>"I should kill you and ten more!"</strong></p>
<p>The rabbit bowed calmly: "My Lord, there was another lion on the way claiming to be the true king. He had four rabbits with him. I barely escaped to serve you."</p>
<p>Blinded by pride and rage, the lion demanded to be taken to this rival. The rabbit led him to a deep well. The lion looked in — and saw his own reflection roaring back.</p>
<p><strong>Thinking his enemy was below, the lion leaped in — and never came out.</strong></p>
<p>The forest was free. Intelligence had defeated brute force.</p>`,
    moral:'Intelligence and calm thinking are more powerful than anger and brute force.',
    lessons:['Stay calm in conflict — react with thought, not rage.','Creative solutions often beat overwhelming force.','Pride and anger make us vulnerable to deception.','The patient mind sees what the angry mind cannot.'],
    apply:'Today, when you feel frustrated online or in an argument, pause before responding. Choose words carefully. Respond, don\'t react.',
    reflection:'When was the last time you reacted in anger and regretted it? How could calm intelligence have changed the outcome?',
    challenge:'Avoid reacting impulsively to any comment or situation online today. Pause 30 seconds before responding.',
    xp:50, coins:25
  },
  {
    id:'kalam-dream', title:"Kalam's Fire of Dreams", emoji:'🚀', category:'APJ Abdul Kalam', color:'#6366F1',
    readTime:4, difficulty:'Easy', theme:'Dreams & Persistence',
    preview:"Born into poverty in Rameswaram, APJ Abdul Kalam became India's greatest scientist and President through the power of focused dreams.",
    content:`<h2>The Boy Who Dreamed of Flying</h2>
<p>In the small town of Rameswaram in Tamil Nadu, 1931, a boy named Avul Pakir Jainulabdeen Abdul Kalam was born into a humble family. His father was a boat owner; his mother a homemaker. They were poor — but they were rich in values.</p>
<p>Young Kalam was fascinated by birds. He watched them soar overhead and decided: <em>"I will touch the sky."</em></p>
<p>At school, he had to collect and sell newspapers to pay for his education. While other children slept, Kalam studied by lamplight. He didn't complain — he considered education a privilege, not a burden.</p>
<p>His teacher, Sri Sivasubramania Iyer, once asked the class to draw birds. Young Kalam drew a bird in full flight. "Why not draw a bird sitting?" asked the teacher. Kalam replied: <strong>"Because I want to fly, sir. Not sit."</strong></p>
<p>Through decades of study, rejection, persistence, and relentless focus, Kalam became the architect of India's missile program. He developed Agni, Prithvi, Akash — the missiles that made India a nuclear power. He was called the <strong>Missile Man of India</strong>.</p>
<p>In 2002, the boy from Rameswaram became the <strong>11th President of India</strong>. Not through wealth or politics — but through the sheer force of dreams backed by relentless discipline.</p>
<p>His message to every young person: <strong>"Dream, dream, dream. Dreams transform into thoughts, and thoughts result in action."</strong></p>`,
    moral:'Dreams backed by discipline and hard work can overcome any obstacle, no matter how humble the beginning.',
    lessons:['Education is your most powerful weapon — protect your study time.','Distraction is the enemy of dreams.','Every hour of focused work brings you closer to your destiny.','Poverty of resources is no match for richness of purpose.'],
    apply:'Reduce your screen time by 1 hour today and invest it in learning something that moves you toward your dream.',
    reflection:'What is your biggest dream? What daily habit — or bad habit — is either building it or blocking it?',
    challenge:'Study or work with full focus for 45 minutes today — inspired by Kalam. No phone allowed.',
    xp:70, coins:35
  },
  {
    id:'vivekananda-chicago', title:"Vivekananda's Chicago Moment", emoji:'🎤', category:'Swami Vivekananda', color:'#8B5CF6',
    readTime:4, difficulty:'Medium', theme:'Confidence & Identity',
    preview:"On September 11, 1893, a young Indian monk stood before 7,000 Americans and changed how the world saw India forever.",
    content:`<h2>The Voice That Conquered the World</h2>
<p>Chicago, September 11, 1893. The World Parliament of Religions. Seven thousand delegates from every religion, culture, and nation gathered in the grandest hall America had ever seen.</p>
<p>A young, 30-year-old monk from India walked to the podium. He had no university title. No wealth. No government backing. He wore a simple ochre robe and turban.</p>
<p>He opened his mouth and said just seven words:</p>
<p style="font-size:1.2rem;font-weight:700;text-align:center;color:var(--nw-gold);margin:20px 0;">"Sisters and brothers of America..."</p>
<p>The hall exploded. Seven thousand people rose to their feet in a two-minute standing ovation — before he had spoken a single complete sentence. They had never heard anyone address them as family before.</p>
<p>Swami Vivekananda spoke for twenty minutes about the universal acceptance of all religions, the oneness of humanity, and the greatness of Hindu philosophy. When he finished, the crowd would not let him leave.</p>
<p>Newspapers across America wrote: <em>"The most eloquent speaker of the Parliament... a master of the English language and a profound student of philosophy."</em></p>
<p>How did a poor monk from India conquer America? Through decades of self-discipline, fearless reading, meditation, and an unshakeable belief in his mission.</p>
<p>Vivekananda had spent years in libraries, reading everything. While others slept, he studied. While others chased pleasure, he pursued truth. <strong>His mind was his only weapon — and it was the sharpest in the room.</strong></p>`,
    moral:'True confidence comes from preparation, knowledge, and inner strength — not from external validation.',
    lessons:['Deep knowledge and preparation create unshakeable confidence.','One moment of courage can change history.','Your identity is your greatest power — never apologize for it.','The mind trained in knowledge and discipline fears nothing.'],
    apply:'Instead of seeking likes and validation online today, invest that time in building real knowledge in something you love.',
    reflection:'What knowledge or skill, if you mastered it, would give you genuine confidence rather than the need for external approval?',
    challenge:'Spend 30 minutes today reading or learning something that genuinely interests you — with no social media.',
    xp:65, coins:30
  },
  {
    id:'tortoise-hare', title:'The Tortoise and the Hare', emoji:'🐢', category:'Panchatantra', color:'#10B981',
    readTime:2, difficulty:'Easy', theme:'Consistency over Speed',
    preview:'The classic story that proves slow and steady persistence beats brilliant but distracted talent every time.',
    content:`<h2>The Tortoise and the Hare</h2>
<p>A hare was always boasting about his speed. "No one can beat me!" he would declare. A quiet tortoise, tired of the boasting, challenged him to a race.</p>
<p>The forest animals laughed. The hare laughed loudest. "This will be over before it starts," he said.</p>
<p>The race began. The hare shot ahead instantly. Miles ahead, confident and bored, he decided to take a nap under a cool tree. "I'll beat him even if I sleep for an hour," he laughed, and closed his eyes.</p>
<p>The tortoise never stopped. Step by slow step, without complaint or comparison, he moved forward. He didn't look at the hare. He didn't check how far ahead the hare was. He just moved forward.</p>
<p>By the time the hare woke up, the tortoise was crossing the finish line.</p>
<p>The hare ran, but it was too late. <strong>Consistency had defeated brilliance.</strong></p>`,
    moral:'Consistent daily effort, without distraction or arrogance, will always outlast bursts of brilliant but scattered activity.',
    lessons:['Small daily actions compound into extraordinary results.','Distraction is more dangerous than slow progress.','Compare yourself to yesterday\'s self, not others.','Consistency is a superpower that most people underestimate.'],
    apply:'Identify one healthy habit you want to build. Do it today — even for just 10 minutes. Then tomorrow. Then the day after.',
    reflection:'Where in your life are you being the hare — talented but distracted — instead of the tortoise — consistent and focused?',
    challenge:'Complete one important task today with zero social media breaks. Tortoise mode: on.',
    xp:40, coins:20
  },
  {
    id:'tesla-mind', title:"Tesla's Obsessed Mind", emoji:'⚡', category:'Scientists', color:'#06B6D4',
    readTime:5, difficulty:'Medium', theme:'Genius & Obsession',
    preview:"Nikola Tesla had no social media, no distractions — just a mind of absolute focus that literally illuminated the world.",
    content:`<h2>The Man Who Lit the World</h2>
<p>Nikola Tesla could visualize entire machines in his mind before building them. He never needed drawings. He would run a motor in his imagination for weeks, checking every bearing, every gear — then build it, and it worked perfectly.</p>
<p>How did he develop this ability? <strong>Through years of deliberate, distraction-free focus.</strong></p>
<p>Tesla worked 18-20 hours a day in his laboratory. He had no interest in fame, parties, or socializing. While Edison slept 4 hours a night and called it a weakness, Tesla meditated on problems.</p>
<p>His invention of alternating current (AC) electricity — the same electricity that powers your phone, your computer, your city — came to him in a vision while walking in a park, reciting poetry.</p>
<p>In his final years, Tesla was poor and forgotten. But his ideas had permanently changed human civilization. Every time you charge your phone, you use Tesla's invention.</p>
<p>Tesla once said: <strong>"My brain is only a receiver. In the Universe there is a core from which we obtain knowledge, strength, and inspiration."</strong></p>
<p>He cultivated silence, solitude, and obsessive focus. In an age without smartphones, he still chose to eliminate distraction. Imagine what he would say about ours.</p>`,
    moral:'Focused, obsessive attention to a worthy goal is the price of greatness. Distraction is the tax paid by the ordinary.',
    lessons:['Mental visualization is a learnable skill that builds with practice.','Deep work, done consistently, changes civilization.','Fame and money are side effects of contribution, not goals.','Silence and solitude are where great ideas are born.'],
    apply:'Try one hour of deep, focused work today — phone in another room, notifications off. Notice how differently your mind performs.',
    reflection:'If you had Tesla\'s level of focus for one year, what would you build or achieve?',
    challenge:'Put your phone in another room for 2 hours today. Work on one thing that matters. Channel Tesla.',
    xp:75, coins:40
  },
  {
    id:'zen-butterfly', title:'The Butterfly Dream', emoji:'🦋', category:'Zen Stories', color:'#8B5CF6',
    readTime:2, difficulty:'Easy', theme:'Reality & Perspective',
    preview:'A Zen master wakes from a dream and asks the most profound question about the nature of reality and identity.',
    content:`<h2>Am I a Butterfly?</h2>
<p>The great Zen philosopher Zhuangzi fell asleep one afternoon and dreamed he was a beautiful butterfly — flying freely, with no concerns, no thoughts of being human.</p>
<p>When he awoke, he sat quietly for a long time.</p>
<p>Finally, a student asked: "Master, what are you thinking?"</p>
<p>Zhuangzi replied: <strong>"I am wondering — am I a man who dreamed I was a butterfly, or am I a butterfly now dreaming I am a man?"</strong></p>
<p>The student laughed. But Zhuangzi was serious.</p>
<p>"We spend our lives assuming our identity is fixed, our perception is truth, our problems are permanent," he said. "But what if the self you think you are is just a very convincing dream?"</p>
<p>The students sat in silence, contemplating.</p>
<p>"The moment you stop clinging to your digital identity — your follower count, your reputation online, your carefully constructed image — you become free. Like the butterfly."</p>`,
    moral:"Our identity is not fixed. Who we think we are is often a story we've told ourselves. True freedom begins when we stop clinging to false identities.",
    lessons:['Your online identity is not your real self.','Attachment to image and reputation causes suffering.','Perspective shifts can liberate you from unnecessary anxiety.','Presence in the current moment dissolves false identity.'],
    apply:"Today, notice any time you perform for others online or seek validation. Ask: 'Is this truly me, or is this a dream?'",
    reflection:'How much of your self-worth is tied to your digital presence? Who would you be without it?',
    challenge:'Log out of all social media for one full day. Observe who you are without the performance.',
    xp:45, coins:22
  },
  {
    id:'mahabharata-eklavya', title:"Eklavya's Silent Mastery", emoji:'🏹', category:'Mahabharata', color:'#F43F5E',
    readTime:4, difficulty:'Medium', theme:'Self-Teaching & Dedication',
    preview:"Denied formal education, Eklavya created a clay idol of his teacher and taught himself to become the world's greatest archer through sheer devotion.",
    content:`<h2>The Archer Without a Guru</h2>
<p>Young Eklavya, son of a forest chief, went to the great Guru Dronacharya and asked to be taught archery. Drona, bound by royal duty, refused — he taught only princes. Eklavya was not of royal blood.</p>
<p>Most would have given up. Eklavya didn't.</p>
<p>He returned to the forest, created a clay idol of Dronacharya, and declared it his teacher. Every morning, he bowed to the idol and began his practice. No one taught him. No school. No YouTube tutorial. No social media tips. Just the target, the bow, and total devotion.</p>
<p>Months passed. Years passed. Eklavya practiced alone in the forest, unseen by anyone.</p>
<p>One day, Drona arrived in the forest with his royal students for hunting. Their dog began barking at something. Someone silenced the dog by shooting seven arrows into its mouth simultaneously — without hurting it.</p>
<p>Drona was stunned. He had never seen such skill. He searched for the archer. He found Eklavya — the boy he had rejected — practicing quietly in the forest.</p>
<p><strong>"Who taught you?"</strong> asked Drona, astonished.</p>
<p>Eklavya smiled and pointed to the clay idol: <strong>"You did, Gurudev."</strong></p>`,
    moral:'True mastery comes from dedicated self-practice and devotion, not just from having the best teacher or resources.',
    lessons:['Rejection is not the end — it can be the beginning of self-mastery.','Discipline practiced in solitude produces extraordinary results.','You can learn anything if you practice with genuine devotion.','The greatest teacher is often your own committed effort.'],
    apply:'Choose one skill you want to master. Practice it for 20 minutes today with full focus — no distractions, no shortcuts.',
    reflection:'Have you ever stopped pursuing something because you lacked access or were rejected? What would Eklavya have done?',
    challenge:'Practice one skill for 30 minutes today without any tutorial videos or step-by-step guides. Trust your own practice.',
    xp:65, coins:32
  },
  {
    id:'jobs-focus', title:'Steve Jobs and the Power of No', emoji:'🍎', category:'Entrepreneurs', color:'#94A3B8',
    readTime:3, difficulty:'Medium', theme:'Focus through Elimination',
    preview:"When Jobs returned to Apple in 1997, the company had 350 products. He cut it to 10. That singular focus saved Apple and built the world's most valuable company.",
    content:`<h2>The Power of Saying No</h2>
<p>In 1997, Apple was weeks from bankruptcy. Steve Jobs had just returned after being fired from the company he founded. He walked into a product meeting and was overwhelmed — Apple had over 350 products.</p>
<p>"How does a customer know which one to buy?" he asked. Nobody had a good answer.</p>
<p>Jobs took out a marker and drew a simple 2x2 grid on the whiteboard: <strong>Consumer / Pro</strong> on one axis, <strong>Desktop / Laptop</strong> on the other. Four products. Just four.</p>
<p>"We're going to cut everything else," he said. The room was silent in shock.</p>
<p>Over the next year, Apple eliminated 340 products — entire product lines, partnerships, projects. Jobs is famous for saying: <strong>"Deciding what not to do is as important as deciding what to do."</strong></p>
<p>The result? The iMac, released in 1998, saved Apple. The iPod, iPhone, and iPad followed — each the result of this ruthless, singular focus.</p>
<p>Jobs applied the same principle to his personal life. He wore the same outfit every day (black turtleneck, jeans) to eliminate the micro-decision of what to wear — preserving mental energy for what mattered.</p>
<p><strong>Every "no" you say to distraction is a "yes" to your best work.</strong></p>`,
    moral:'Focus is not about doing more — it is about ruthlessly eliminating everything that does not serve your most important goal.',
    lessons:['Elimination is more powerful than optimization.','Every notification you silence is an act of creative discipline.','Simplicity requires more courage than complexity.','Your attention is your most valuable asset — spend it wisely.'],
    apply:'Delete or disable three apps from your phone today that consume time without giving real value.',
    reflection:'What in your digital life would Steve Jobs cut? What are you giving your attention to that returns nothing meaningful?',
    challenge:'Delete three time-wasting apps from your phone today. Replace that time with one focused creative activity.',
    xp:60, coins:30
  }
];

/* ── Legends Data ────────────────────────────────────────── */
const LEGENDS = [
  {
    id:'kalam', name:'APJ Abdul Kalam', emoji:'🚀', title:'Missile Man of India · 11th President',
    color:'#6366F1', category:'Leaders',
    quote:"Dream is not that which you see while sleeping; it is something that does not let you sleep.",
    bio:"Born October 15, 1931 in Rameswaram, Tamil Nadu, into a humble family. His father ferried people across the sea; his mother was a homemaker. He sold newspapers as a child to fund his education. He became India's most celebrated scientist, leading the development of India's ballistic missile and nuclear weapons programs. He served as India's 11th President from 2002–2007 and remained beloved as 'People's President.'",
    timeline:[
      { year:'1931', event:'Born in Rameswaram, Tamil Nadu, into a modest family.' },
      { year:'1954', event:'Studied aeronautical engineering at Madras Institute of Technology.' },
      { year:'1969', event:'Joined ISRO and worked on India\'s first indigenous satellite.' },
      { year:'1983', event:'Became project director of Integrated Guided Missile Development Programme.' },
      { year:'1998', event:'Key figure in Pokhran-II nuclear tests — India became nuclear power.' },
      { year:'2002', event:'Elected 11th President of India — called \'People\'s President\'.' },
      { year:'2015', event:'Passed away on stage while delivering a lecture at IIM Shillong.' }
    ],
    habits:['Woke up before sunrise every day','Read and studied for at least 4 hours daily','Always carried a notebook for ideas','Played veena to relax his mind','Wrote poetry as a form of reflection','Never wasted a minute — read even while traveling','Stayed vegetarian and lived simply'],
    achievements:['Bharat Ratna (highest civilian award)','Padma Bhushan','Dr. Kalam\'s missile program: Agni, Prithvi, Akash, Trishul','Led India\'s nuclear capability','Author of Wings of Fire, Ignited Minds, India 2020'],
    takeaways:['Your origin does not determine your destination.','Focused study beats distracted genius every time.','Serve others — greatness comes from contribution, not consumption.','Every dream begins with a disciplined daily routine.'],
    stories:['kalam-dream']
  },
  {
    id:'vivekananda', name:'Swami Vivekananda', emoji:'🎤', title:'Spiritual Leader · Philosopher',
    color:'#8B5CF6', category:'Spiritual',
    quote:"Arise, awake and stop not until the goal is reached.",
    bio:"Born January 12, 1863 as Narendranath Datta in Calcutta. Brilliant student, champion wrestler, voracious reader. Met Ramakrishna Paramahamsa at 18 and his life transformed. Traveled India as a wandering monk, witnessing poverty and injustice. His speech at the 1893 Parliament of World's Religions in Chicago made him internationally famous. Founded the Ramakrishna Mission dedicated to education, health, and service.",
    timeline:[
      { year:'1863', event:'Born Narendranath Datta in Calcutta to an intellectual family.' },
      { year:'1881', event:'First meeting with Ramakrishna Paramahamsa — life transformed.' },
      { year:'1886', event:'After Ramakrishna\'s passing, took monastic vows as Vivekananda.' },
      { year:'1893', event:'Chicago World Parliament of Religions — addressed 7,000 people.' },
      { year:'1897', event:'Founded Ramakrishna Mission for service and spiritual education.' },
      { year:'1902', event:'Passed away at age 39, having predicted his own death.' }
    ],
    habits:['Meditated for hours every morning','Read voraciously — often entire libraries','Exercise (wrestling, rowing) to keep mind sharp','Never wasted time on meaningless conversation','Prepared exhaustively before any important event'],
    achievements:['Introduced Vedanta and Yoga to the Western world','Founded Ramakrishna Mission','Influenced figures like Nikola Tesla, Mahatma Gandhi, and Netaji'],
    takeaways:['Knowledge without character is dangerous.','Strength is not just physical — mental strength is supreme.','Education should develop the whole person: mind, body, and spirit.','Serve the poor as if serving God.'],
    stories:['vivekananda-chicago']
  },
  {
    id:'tesla', name:'Nikola Tesla', emoji:'⚡', title:'Inventor · Electrical Pioneer',
    color:'#06B6D4', category:'Scientists',
    quote:"If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.",
    bio:"Born July 10, 1856 in Serbia. Developed AC electrical system that powers the modern world. Invented radio, fluorescent lighting, X-ray, remote control, and the electric motor. Worked with Edison before their famous rivalry. Despite his genius, died poor and forgotten — only to be recognized as one of the greatest inventors in human history.",
    timeline:[
      { year:'1856', event:'Born in Smiljan, Austrian Empire (modern-day Serbia).' },
      { year:'1882', event:'Conceived the rotating magnetic field that forms basis of AC motors.' },
      { year:'1884', event:'Immigrated to America, worked briefly with Thomas Edison.' },
      { year:'1891', event:'Invented Tesla coil — the basis of radio transmission.' },
      { year:'1893', event:'Demonstrated AC power at Chicago World\'s Fair, defeating Edison.' },
      { year:'1943', event:'Died alone in New York hotel; US Supreme Court later credited him with invention of radio.' }
    ],
    habits:['Worked 18-20 hours per day on single problems','Photographic memory — memorized entire books','Never needed blueprints — visualized everything mentally','Walked 8-10 miles daily for thinking','Mastered 8 languages','Avoided social events to preserve mental energy'],
    achievements:['AC electrical system powers all modern civilization','Hold 300+ patents','Invented the radio (before Marconi)','Pioneered wireless transmission of energy'],
    takeaways:['Deep focus on single problems produces breakthrough results.','Visualization is a learnable skill — train it daily.','True genius works in silence, not for applause.','The world will eventually recognize real contribution.'],
    stories:['tesla-mind']
  },
  {
    id:'gandhi', name:'Mahatma Gandhi', emoji:'🕊️', title:'Father of the Nation · Peace Pioneer',
    color:'#10B981', category:'Leaders',
    quote:"Be the change you wish to see in the world.",
    bio:"Born October 2, 1869. Led India's non-violent independence movement against British rule. Developed Satyagraha (truth-force) as a political weapon. His methods influenced Martin Luther King Jr., Nelson Mandela, and the global civil rights movement. Lived with radical simplicity — spinning his own cloth, walking thousands of miles, fasting for justice.",
    timeline:[
      { year:'1869', event:'Born in Porbandar, Gujarat into a merchant family.' },
      { year:'1893', event:'Went to South Africa — thrown off a train for being non-white. Changed his life.' },
      { year:'1915', event:'Returned to India and began independence movement.' },
      { year:'1930', event:'Led famous 241-mile Salt March — ignited nationwide civil disobedience.' },
      { year:'1947', event:'India gained independence through peaceful resistance.' },
      { year:'1948', event:'Assassinated on January 30th.' }
    ],
    habits:['Woke at 4 AM every morning','Spun khadi (cloth) daily as meditation and symbol','Walked 18km daily','Observed weekly day of silence','Kept a detailed diary','Ate simply — often fruits, nuts, goat milk'],
    achievements:['Led India to independence without weapons','Invented the method of non-violent civil disobedience','Influenced global peace movements','Time magazine Person of the Century (20th)'],
    takeaways:['Inner discipline is the foundation of outer change.','Simplicity and focus are sources of extraordinary power.','One person with moral clarity can move millions.','True strength is self-restraint, not domination.'],
    stories:[]
  },
  {
    id:'curie', name:'Marie Curie', emoji:'⚗️', title:'Nobel Laureate · Pioneer Scientist',
    color:'#F43F5E', category:'Scientists',
    quote:"Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    bio:"Born November 7, 1867 in Warsaw, Poland. First woman to win a Nobel Prize — and the only person to win Nobel Prizes in two different sciences (Physics 1903, Chemistry 1911). Discovered Polonium and Radium. Worked in a leaky shed with minimal equipment. Overcame poverty, gender discrimination, and the loss of her husband to become the greatest female scientist in history.",
    timeline:[
      { year:'1867', event:'Born Maria Sklodowska in Warsaw under Russian occupation.' },
      { year:'1891', event:'Moved to Paris to study at Sorbonne — lived on bread and chocolate to save money.' },
      { year:'1898', event:'Discovered Polonium and Radium with husband Pierre.' },
      { year:'1903', event:'First woman to win Nobel Prize in Physics (shared with Pierre and Becquerel).' },
      { year:'1911', event:'Won second Nobel Prize in Chemistry — only person ever to win in two sciences.' },
      { year:'1934', event:'Died from aplastic anemia caused by her radioactivity research.' }
    ],
    habits:['Worked in her laboratory for 12+ hours daily','Survived on minimal food to afford books','Kept detailed research notebooks','Refused to patent her discoveries — gave them to humanity','Taught her daughters the same scientific curiosity'],
    achievements:['2× Nobel Prize winner (Physics + Chemistry)','Discovered two elements','Pioneer of radioactivity research','First female professor at University of Paris'],
    takeaways:['Obstacles are not stop signs — they are defining moments.','Knowledge pursued with passion is unstoppable.','Contribution matters more than recognition.','Gender, poverty, and prejudice cannot stop determined minds.'],
    stories:[]
  },
  {
    id:'lincoln', name:'Abraham Lincoln', emoji:'🎩', title:'16th US President · Emancipator',
    color:'#F59E0B', category:'Leaders',
    quote:"Give me six hours to chop down a tree and I will spend the first four sharpening the axe.",
    bio:"Born February 12, 1809 in a log cabin in Kentucky. Self-educated — read by firelight. Failed in business twice, lost 8 elections, had a nervous breakdown — before becoming the 16th President of the United States and ending slavery. Often called 'Honest Abe' for his integrity.",
    timeline:[
      { year:'1809', event:'Born in a one-room log cabin. Family was extremely poor.' },
      { year:'1831', event:'Failed in business. Defeated for state legislature. Kept trying.' },
      { year:'1838', event:'Became successful lawyer through self-study — no law school.' },
      { year:'1860', event:'Elected 16th President of the United States.' },
      { year:'1863', event:'Issued Emancipation Proclamation, freeing enslaved Americans.' },
      { year:'1865', event:'Assassinated 5 days after Confederate surrender.' }
    ],
    habits:['Read and studied obsessively — 3-4 books per week','Wrote letters as journaling and processing','Took long walks for thinking and decision-making','Prepared exhaustively before speeches and debates','Practiced empathy — always tried to understand the other side'],
    achievements:['Preserved the United States during Civil War','Ended slavery in America','Credited with saving American democracy'],
    takeaways:['Failure is not final — persistence is the deciding factor.','Self-education can outperform formal education.','Character and integrity are more powerful than talent.','The greatest preparation you can do is study, read, and think deeply.'],
    stories:[]
  }
];

/* ── Missions Data ───────────────────────────────────────── */
const MISSIONS = [
  { id:'m1', type:'daily', icon:'📵', title:'Phone-Free Study Hour', source:'Inspired by APJ Abdul Kalam', desc:'Complete 45 minutes of uninterrupted study or focused work. No phone allowed.', rewards:['50 XP','25 Coins','Focus Badge'], xp:50, coins:25, story:'kalam-dream' },
  { id:'m2', type:'daily', icon:'🧘', title:'Mindful Morning', source:'Inspired by Bhagavad Gita', desc:'Before checking your phone, spend 5 minutes in silent reflection. Write one intention for the day.', rewards:['30 XP','15 Coins','Mindful Badge'], xp:30, coins:15 },
  { id:'m3', type:'daily', icon:'📖', title:'One Story, One Lesson', source:'WisdomVerse Challenge', desc:'Read one story from the WisdomVerse library and reflect on its message. Write your key takeaway.', rewards:['40 XP','20 Coins','Reader Badge'], xp:40, coins:20 },
  { id:'m4', type:'daily', icon:'🙏', title:'Gratitude Practice', source:'Inspired by Mahatma Gandhi', desc:'Write three things you are genuinely grateful for today — not material things, but experiences and people.', rewards:['25 XP','12 Coins','Gratitude Badge'], xp:25, coins:12 },
  { id:'m5', type:'daily', icon:'🌅', title:'Screen-Free Morning', source:'Inspired by Swami Vivekananda', desc:'Keep your phone screen off for the first 30 minutes after waking. Use the time for reflection or reading.', rewards:['35 XP','18 Coins','Morning Warrior Badge'], xp:35, coins:18 },
  { id:'m6', type:'weekly', icon:'🏹', title:"Eklavya's Self-Master Week", source:'Inspired by Mahabharata', desc:'Practice one skill for at least 20 minutes every day for 7 days. No skipping. Build your Eklavya streak.', rewards:['200 XP','100 Coins','Self-Master Badge','MindGarden Tree'], xp:200, coins:100 },
  { id:'m7', type:'weekly', icon:'🦁', title:'One Victory a Day', source:'Inspired by Panchatantra', desc:'Use intelligence over instinct: every time you want to react angrily online, pause and respond thoughtfully. Do this all week.', rewards:['150 XP','75 Coins','Wise Mind Badge'], xp:150, coins:75 },
  { id:'m8', type:'weekly', icon:'⚡', title:"Tesla's Deep Work Week", source:'Inspired by Nikola Tesla', desc:'Complete five 60-minute deep work sessions this week — phone in another room, notifications off.', rewards:['250 XP','120 Coins','Deep Work Badge','NeuroPet +20 Intelligence'], xp:250, coins:120 },
  { id:'m9', type:'monthly', icon:'🚀', title:'The Kalam Challenge', source:'APJ Abdul Kalam Legacy Mission', desc:'Read 2 biographies of inspiring people this month. Write one lesson from each. Share with the community.', rewards:['500 XP','250 Coins','Legend Badge','Exclusive Theme Unlock'], xp:500, coins:250 },
  { id:'m10', type:'monthly', icon:'📜', title:'Complete the Gita Journey', source:'Bhagavad Gita Mission', desc:'Read all 6 Gita verses in the Wisdom section and complete all 6 daily missions. Earn the Karma Yogi badge.', rewards:['400 XP','200 Coins','Karma Yogi Badge'], xp:400, coins:200 },
  { id:'m11', type:'special', icon:'🌙', title:'7-Day Night Reflection Streak', source:'NeuroWisdom Challenge', desc:'Complete the Night Reflection for 7 consecutive evenings. Track your growth and earn the Reflective Soul badge.', rewards:['300 XP','150 Coins','Reflective Soul Badge','Garden Lotus Unlock'], xp:300, coins:150 },
  { id:'m12', type:'special', icon:'🕉️', title:'Bhagavad Gita Week', source:'Festival Special', desc:'Read one Gita verse each day for 7 days, complete all daily missions inspired by each verse.', rewards:['350 XP','175 Coins','Gita Warrior Badge','Exclusive Avatar'], xp:350, coins:175 }
];

/* ── Virtues Data ────────────────────────────────────────── */
const VIRTUES = [
  { id:'discipline',   icon:'⚔️', label:'Discipline',    color:'#6366F1', tips:['Complete tasks before entertainment','Maintain a consistent sleep schedule','Create and follow a daily routine'] },
  { id:'patience',     icon:'🌊', label:'Patience',      color:'#06B6D4', tips:['Pause before reacting','Practice delayed gratification','Sit in silence for 5 minutes daily'] },
  { id:'gratitude',    icon:'🌻', label:'Gratitude',     color:'#F59E0B', tips:['Write 3 gratitudes each morning','Say thank you genuinely today','Appreciate what you have before seeking more'] },
  { id:'kindness',     icon:'💛', label:'Kindness',      color:'#FCD34D', tips:['Do one act of kindness today','Listen without interrupting','Send an encouraging message to someone'] },
  { id:'honesty',      icon:'🌟', label:'Honesty',       color:'#FBBF24', tips:['Be truthful even when difficult','Admit mistakes promptly','Speak your authentic opinion'] },
  { id:'selfcontrol',  icon:'🧘', label:'Self-Control',  color:'#8B5CF6', tips:['Resist one craving today','Delay checking your phone for 1 hour','Pause before any impulsive decision'] },
  { id:'courage',      icon:'🦁', label:'Courage',       color:'#F43F5E', tips:['Do one thing today that makes you nervous','Speak a difficult truth kindly','Try something new without fear of failure'] },
  { id:'focus',        icon:'🎯', label:'Focus',         color:'#10B981', tips:['One task at a time — close other tabs','Phone-free work session today','Define your top priority before opening phone'] },
  { id:'consistency',  icon:'🔥', label:'Consistency',   color:'#F97316', tips:['Show up even on hard days','Small actions daily beat big actions occasionally','Track your streak — protect it'] },
  { id:'compassion',   icon:'❤️', label:'Compassion',    color:'#E11D48', tips:['Try to understand someone\'s perspective today','Help without expecting anything','Be gentle with yourself and others'] }
];

/* ── NeuroGuru AI Responses ──────────────────────────────── */
const GURU_RESPONSES = {
  stressed:    ["I understand. Let me share Gita 2.47 with you: Focus on your actions, not the results. The stress you feel often comes from attachment to outcomes. Take one breath, then take one action.", "When you're overwhelmed, remember Swami Vivekananda: 'Take up one idea. Make that one idea your life.' What is the ONE thing you need to do right now?"],
  focus:       ["For focus, try the Eklavya approach: remove all distractions first, then practice with complete devotion. 20 minutes of true focus beats 2 hours of distracted effort.", "Tesla worked in complete solitude for hours. Try this: phone in another room, timer set, one task on screen. The focused mind is the powerful mind."],
  motivation:  ["APJ Kalam said: 'Dream is not that which you see while sleeping; it is something that does not let you sleep.' What is YOUR dream keeping you awake at night?", "Remember: Vivekananda was rejected, Gandhi was imprisoned, Kalam grew up poor. None of them gave up. Your obstacles are not unique — your response to them can be."],
  phone:       ["The Bhagavad Gita teaches: the senses are restless by nature, but they CAN be controlled through practice. Your phone is a sense-object. You are the master — not the servant.", "Swami Vivekananda said the mind is like a monkey — always jumping. Social media feeds that monkey. Meditation, reading, and focused work starve it."],
  habit:       ["Every virtue grows through consistent small actions — not dramatic gestures. Want discipline? Do one disciplined thing right now. Momentum builds from movement."],
  purpose:     ["The Gita asks: what is YOUR dharma? Your unique purpose? Every minute spent in mindless scrolling is a minute stolen from your dharma. What work, when you do it, makes you feel most alive?"],
  default:     ["Wisdom is not found in scrolling — it is found in silence, in stories, in honest reflection. What brings you here today?", "Every great human who ever lived faced exactly what you face: distraction, self-doubt, and the pull of easy comfort. They chose differently. You can too.", "The Bhagavad Gita, the Panchatantra, the lives of Tesla and Kalam — they all agree on one thing: focused action, done consistently, changes everything."]
};
