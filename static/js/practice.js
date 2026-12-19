/* PlacementPro v2 — Practice Test Engine */

═════════════════════════════════════════════════════════════════════
// PRACTICE TEST ENGINE
// ══════════════════════════════════════════════════════════════════════

// ── Question Banks ─────────────────────────────────────────────────────
const QUESTION_BANK = {
  Aptitude: [
    { q:"If a train travels 60 km in 45 minutes, what is its speed in km/h?", opts:["80 km/h","70 km/h","75 km/h","85 km/h"], ans:0 },
    { q:"What is 15% of 240?", opts:["36","32","40","38"], ans:0 },
    { q:"A can do a work in 12 days. B can do the same work in 18 days. In how many days can they do it together?", opts:["7.2 days","6 days","8 days","7 days"], ans:0 },
    { q:"The ratio of boys to girls in a class is 3:2. If there are 30 boys, how many girls are there?", opts:["20","15","25","18"], ans:0 },
    { q:"Find the next number in the series: 2, 6, 12, 20, 30, ?", opts:["42","40","44","38"], ans:0 },
    { q:"A shopkeeper sells an item for ₹840 at a profit of 20%. What is the cost price?", opts:["₹700","₹720","₹680","₹750"], ans:0 },
    { q:"If 6 workers can build a wall in 10 days, how many workers are needed to build it in 4 days?", opts:["15","12","14","18"], ans:0 },
    { q:"What is the simple interest on ₹5000 at 8% per annum for 3 years?", opts:["₹1200","₹1000","₹1400","₹1500"], ans:0 },
    { q:"Two pipes fill a tank in 20 and 30 minutes respectively. How long to fill together?", opts:["12 min","10 min","15 min","8 min"], ans:0 },
    { q:"The average of 5 numbers is 40. If one number is excluded, the average becomes 38. The excluded number is:", opts:["48","50","46","52"], ans:0 },
    { q:"A train 200m long passes a pole in 10 seconds. What is the speed of the train?", opts:["72 km/h","70 km/h","68 km/h","75 km/h"], ans:0 },
    { q:"If P:Q = 2:3 and Q:R = 4:5, find P:Q:R.", opts:["8:12:15","4:6:9","2:3:5","6:9:12"], ans:0 },
    { q:"What is the compound interest on ₹10000 at 10% for 2 years?", opts:["₹2100","₹2000","₹2200","₹1900"], ans:0 },
    { q:"Find the HCF of 36 and 48.", opts:["12","6","18","9"], ans:0 },
    { q:"In how many ways can 4 people be arranged in a row?", opts:["24","12","16","48"], ans:0 },
    { q:"A person walks at 5 km/h. How long to walk 2.5 km?", opts:["30 min","25 min","35 min","20 min"], ans:0 },
    { q:"The probability of getting a head in a single coin toss is:", opts:["1/2","1/3","1/4","2/3"], ans:0 },
    { q:"If ABCD is a square with side 4cm, its area is:", opts:["16 cm²","12 cm²","8 cm²","20 cm²"], ans:0 },
    { q:"Find the missing: 3, 9, 27, 81, ?", opts:["243","162","324","216"], ans:0 },
    { q:"A man's salary is ₹12000. He spends 60% on expenses. His savings are:", opts:["₹4800","₹5000","₹4600","₹5200"], ans:0 },
    { q:"What is the LCM of 12 and 18?", opts:["36","24","48","60"], ans:0 },
    { q:"A car depreciates by 10% per year. Its value after 2 years if originally ₹1,00,000:", opts:["₹81,000","₹80,000","₹82,000","₹79,000"], ans:0 },
    { q:"The sum of interior angles of a hexagon is:", opts:["720°","540°","1080°","360°"], ans:0 },
    { q:"If x + y = 10 and x - y = 4, find x.", opts:["7","6","8","5"], ans:0 },
    { q:"What is 30% of 30% of 1000?", opts:["90","60","100","30"], ans:0 },
    { q:"A ladder 10m long leans against a wall at 60°. Height reached on wall:", opts:["5√3 m","5 m","10 m","8 m"], ans:0 },
    { q:"The median of 3, 7, 9, 5, 1, 11, 13 is:", opts:["7","9","5","8"], ans:0 },
    { q:"If cost price is ₹200 and selling price is ₹160, loss percentage is:", opts:["20%","15%","25%","10%"], ans:0 },
    { q:"A batsman scores 87 in the 17th innings. This raises his average by 3. New average:", opts:["42","45","39","48"], ans:0 },
    { q:"Find the value of √(0.0169).", opts:["0.13","0.013","1.3","0.0013"], ans:0 },
  ],
  Technical: [
    { q:"Which data structure uses LIFO (Last In First Out) principle?", opts:["Stack","Queue","Array","Linked List"], ans:0 },
    { q:"What is the time complexity of binary search?", opts:["O(log n)","O(n)","O(n²)","O(1)"], ans:0 },
    { q:"Which of the following is NOT a type of inheritance in OOP?", opts:["Circular","Single","Multiple","Hierarchical"], ans:0 },
    { q:"In SQL, which command is used to retrieve data?", opts:["SELECT","GET","FETCH","RETRIEVE"], ans:0 },
    { q:"What does RAM stand for?", opts:["Random Access Memory","Read Access Memory","Random Array Memory","Read Array Memory"], ans:0 },
    { q:"Which sorting algorithm has the best average-case time complexity?", opts:["Merge Sort","Bubble Sort","Insertion Sort","Selection Sort"], ans:0 },
    { q:"OSI model has how many layers?", opts:["7","5","4","6"], ans:0 },
    { q:"What is the output of: print(type([]))?", opts:["<class 'list'>","<class 'array'>","list","[]"], ans:0 },
    { q:"Which HTTP method is idempotent and used to update a resource?", opts:["PUT","POST","PATCH","DELETE"], ans:0 },
    { q:"In a binary tree, the maximum number of nodes at level i is:", opts:["2^i","2^(i-1)","i²","2i"], ans:0 },
    { q:"Which normal form eliminates partial dependencies?", opts:["2NF","1NF","3NF","BCNF"], ans:0 },
    { q:"What is a deadlock in operating systems?", opts:["Processes waiting indefinitely for resources","Slow CPU","Memory overflow","Disk failure"], ans:0 },
    { q:"What does DNS stand for?", opts:["Domain Name System","Dynamic Network Service","Data Name Server","Domain Network Security"], ans:0 },
    { q:"Which keyword is used to prevent a class from being subclassed in Java?", opts:["final","static","abstract","sealed"], ans:0 },
    { q:"What is the space complexity of a recursive Fibonacci function?", opts:["O(n)","O(1)","O(log n)","O(n²)"], ans:0 },
    { q:"In C, what does malloc() return if memory allocation fails?", opts:["NULL","0","-1","undefined"], ans:0 },
    { q:"Which data structure is best for implementing LRU cache?", opts:["HashMap + Doubly Linked List","Binary Tree","Stack","Priority Queue"], ans:0 },
    { q:"What is polymorphism in OOP?", opts:["Same interface for different data types","Multiple inheritance","Data hiding","Code reuse"], ans:0 },
    { q:"TCP is a __ protocol.", opts:["Connection-oriented","Connectionless","Stateless","Unreliable"], ans:0 },
    { q:"Which traversal of a BST gives sorted output?", opts:["Inorder","Preorder","Postorder","Level-order"], ans:0 },
    { q:"What is the purpose of 'virtual' keyword in C++?", opts:["Enable runtime polymorphism","Create abstract class","Allocate dynamic memory","Prevent inheritance"], ans:0 },
    { q:"Which ACID property ensures data consistency after a transaction?", opts:["Consistency","Atomicity","Isolation","Durability"], ans:0 },
    { q:"What is Big O notation used for?", opts:["Describe algorithm time complexity","Measure code size","Count bugs","Optimize database"], ans:0 },
    { q:"In Python, which is mutable?", opts:["List","Tuple","String","Integer"], ans:0 },
    { q:"The process of converting high-level code to machine code is called:", opts:["Compilation","Linking","Interpretation","Debugging"], ans:0 },
    { q:"What is the difference between '==' and 'equals()' in Java?", opts:["== compares references, equals() compares content","Both are the same","== compares content","No difference"], ans:0 },
    { q:"Which layer of the OSI model handles encryption?", opts:["Presentation","Session","Transport","Application"], ans:0 },
    { q:"What is a primary key in a relational database?", opts:["Uniquely identifies each row","Foreign key reference","Index column","Auto-increment only"], ans:0 },
    { q:"Quicksort's worst-case time complexity is:", opts:["O(n²)","O(n log n)","O(n)","O(log n)"], ans:0 },
    { q:"Which design pattern ensures only one instance of a class?", opts:["Singleton","Factory","Observer","Decorator"], ans:0 },
  ]
};

// ── State ──────────────────────────────────────────────────────────────
let ptState = {
  type: '',
  questions: [],
  currentIdx: 0,
  answers: [],     // null = unanswered, index = chosen option
  startTime: null,
  timerInterval: null,
  secondsLeft: 60,
  totalSeconds: 60,
  testEnded: false,
  resultChart: null,
};

// ── Shuffle helper ─────────────────────────────────────────────────────
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Screen switchers ───────────────────────────────────────────────────
function showPracticeScreen(id) {
  ['practice-home','practice-config','practice-test','practice-result'].forEach(s => {
    document.getElementById(s).style.display = s === id ? '' : 'none';
  });
}
function showPracticeHome() {
  clearTestTimer();
  showPracticeScreen('practice-home');
  renderPracticeHome();
}

// ── Render home screen ─────────────────────────────────────────────────
function renderPracticeHome() {
  const history = getData('ptHistory');

  // Stats
  const totalAttempts = history.length;
  const aptTests  = history.filter(h => h.type === 'Aptitude');
  const techTests = history.filter(h => h.type === 'Technical');
  const aptBest   = aptTests.length  ? Math.max(...aptTests.map(h => h.score))  : null;
  const techBest  = techTests.length ? Math.max(...techTests.map(h => h.score)) : null;
  const avgScore  = totalAttempts ? Math.round(history.reduce((s, h) => s + h.score, 0) / totalAttempts) : null;

  document.getElementById('ptTotalAttempts').textContent = totalAttempts;
  document.getElementById('ptAptBest').textContent  = aptBest  !== null ? aptBest  + '%' : '—';
  document.getElementById('ptTechBest').textContent = techBest !== null ? techBest + '%' : '—';
  document.getElementById('ptAvgScore').textContent  = avgScore !== null ? avgScore + '%' : '—';

  // History table
  const tbody = document.getElementById('ptHistoryBody');
  if (!history.length) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="5">No tests attempted yet. Start your first test!</td></tr>';
    return;
  }
  tbody.innerHTML = [...history].reverse().slice(0, 20).map(h => {
    const pct = h.score;
    const color = pct >= 70 ? 'var(--green)' : pct >= 50 ? 'var(--gold)' : 'var(--red)';
    const badgeCls = h.type === 'Aptitude' ? 'badge-test' : 'badge-interview';
    return `<tr>
      <td><span class="badge ${badgeCls}">${h.type}</span></td>
      <td><strong style="color:${color};">${pct}%</strong></td>
      <td style="color:var(--text2);">${h.correct}/${h.total} correct</td>
      <td style="color:var(--text3);font-size:13px;">${h.timeTaken}</td>
      <td style="color:var(--text3);font-size:13px;">${formatDate(h.date)}</td>
    </tr>`;
  }).join('');
}

// ── Config screen ──────────────────────────────────────────────────────
const APT_TOPICS  = ['Number Series','Percentages','Time & Work','Ratios','Averages','Probability','Simple Interest','Compound Interest','Speed & Distance','Profit & Loss'];
const TECH_TOPICS = ['Data Structures','Algorithms','OOP','DBMS','Operating Systems','Computer Networks','C/C++','Java','Python','System Design'];

function startTestConfig(type) {
  ptState.type = type;
  document.getElementById('ptConfigIcon').textContent  = type === 'Aptitude' ? '🔢' : '💻';
  document.getElementById('ptConfigTitle').textContent = `Configure ${type} Test`;
  document.getElementById('ptConfigDesc').textContent  = type === 'Aptitude'
    ? 'Sharpen your quantitative reasoning skills'
    : 'Test your computer science & programming knowledge';

  const topics = type === 'Aptitude' ? APT_TOPICS : TECH_TOPICS;
  document.getElementById('ptTopicFilter').innerHTML = `
    <label class="form-label" style="margin-bottom:10px;">Filter Topics (optional — leave all for random mix)</label>
    <div class="pt-topic-grid">${topics.map(t =>
      `<div class="pt-topic-chip" onclick="toggleTopic(this)">${t}</div>`
    ).join('')}</div>`;

  showPracticeScreen('practice-config');
}

function toggleTopic(el) { el.classList.toggle('selected'); }

// ── Launch test ────────────────────────────────────────────────────────
function launchTest() {
  const count    = parseInt(document.getElementById('ptQCount').value);
  const timePerQ = parseInt(document.getElementById('ptTimePerQ').value);
  const selectedTopics = [...document.querySelectorAll('.pt-topic-chip.selected')].map(c => c.textContent);

  let pool = [...QUESTION_BANK[ptState.type]];
  // Shuffle pool and pick count questions
  pool = shuffleArray(pool).slice(0, count);

  // For each question, shuffle options while keeping track of correct answer
  const questions = pool.map(q => {
    const optWithIdx = q.opts.map((o, i) => ({ text: o, correct: i === q.ans }));
    const shuffled   = shuffleArray(optWithIdx);
    return { q: q.q, opts: shuffled.map(o => o.text), ans: shuffled.findIndex(o => o.correct) };
  });

  ptState.questions   = questions;
  ptState.currentIdx  = 0;
  ptState.answers     = new Array(count).fill(null);
  ptState.startTime   = Date.now();
  ptState.testEnded   = false;
  ptState.totalSeconds = timePerQ;

  showPracticeScreen('practice-test');
  document.getElementById('ptTestLabel').textContent = ptState.type;
  document.getElementById('ptTestLabel').className   = `badge ${ptState.type === 'Aptitude' ? 'badge-test' : 'badge-interview'}`;
  renderQuestion();
  startTimer(timePerQ);
}

// ── Timer ──────────────────────────────────────────────────────────────
function startTimer(seconds) {
  clearTestTimer();
  ptState.secondsLeft = seconds;
  updateTimerDisplay();
  ptState.timerInterval = setInterval(() => {
    ptState.secondsLeft--;
    updateTimerDisplay();
    if (ptState.secondsLeft <= 0) {
      clearTestTimer();
      autoNextQuestion();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el  = document.getElementById('ptTimer');
  const s   = ptState.secondsLeft;
  const pct = s / ptState.totalSeconds;
  el.textContent = `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  el.className = 'pt-timer' + (pct <= 0.2 ? ' danger' : pct <= 0.4 ? ' warning' : '');
}

function clearTestTimer() {
  if (ptState.timerInterval) { clearInterval(ptState.timerInterval); ptState.timerInterval = null; }
}

function autoNextQuestion() {
  // Time ran out: mark as skipped (null) and move on
  nextQuestion(true);
}

// ── Render question ────────────────────────────────────────────────────
function renderQuestion() {
  const { questions, currentIdx, answers } = ptState;
  const q   = questions[currentIdx];
  const total = questions.length;

  document.getElementById('ptQNum').textContent       = `Question ${currentIdx + 1}`;
  document.getElementById('ptQProgress').textContent  = `Q ${currentIdx + 1} / ${total}`;
  document.getElementById('ptQText').textContent      = q.q;
  document.getElementById('ptProgressFill').style.width = `${((currentIdx) / total) * 100}%`;
  document.getElementById('ptAnsweredCount').textContent =
    `${answers.filter(a => a !== null).length} answered`;

  const isLast   = currentIdx === total - 1;
  const nextBtn  = document.getElementById('ptNextBtn');
  nextBtn.textContent = isLast ? 'Finish ✓' : 'Next →';
  nextBtn.disabled    = answers[currentIdx] === null;

  document.getElementById('ptOptions').innerHTML = q.opts.map((opt, i) => {
    const chosen = answers[currentIdx] === i;
    return `<div class="pt-option ${chosen ? 'selected' : ''}" onclick="selectOption(${i})">
      <div class="pt-option-label">${['A','B','C','D'][i]}</div>
      <span>${esc(opt)}</span>
    </div>`;
  }).join('');
}

function selectOption(idx) {
  if (ptState.testEnded) return;
  ptState.answers[ptState.currentIdx] = idx;
  document.getElementById('ptNextBtn').disabled = false;
  // Highlight selected option
  document.querySelectorAll('.pt-option').forEach((el, i) => {
    el.classList.toggle('selected', i === idx);
    const lbl = el.querySelector('.pt-option-label');
    if (lbl) lbl.style.background = i === idx ? 'var(--primary)' : '';
  });
  document.getElementById('ptAnsweredCount').textContent =
    `${ptState.answers.filter(a => a !== null).length} answered`;
}

function nextQuestion(autoSkip = false) {
  const { questions, currentIdx } = ptState;
  const isLast = currentIdx === questions.length - 1;
  if (isLast) { endTest(); return; }

  ptState.currentIdx++;
  renderQuestion();
  startTimer(ptState.totalSeconds);
}

// ── End test ───────────────────────────────────────────────────────────
function confirmEndTest() {
  const unanswered = ptState.answers.filter(a => a === null).length;
  if (unanswered > 0) {
    if (!confirm(`You have ${unanswered} unanswered question(s). End the test anyway?`)) return;
  }
  endTest();
}

function endTest() {
  clearTestTimer();
  ptState.testEnded = true;

  const { questions, answers, startTime, type } = ptState;
  const elapsed = Math.round((Date.now() - startTime) / 1000);
  const mm      = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss      = String(elapsed % 60).padStart(2, '0');
  const timeTaken = `${mm}:${ss}`;

  let correct = 0, wrong = 0, skipped = 0;
  answers.forEach((a, i) => {
    if (a === null) skipped++;
    else if (a === questions[i].ans) correct++;
    else wrong++;
  });

  const score = Math.round((correct / questions.length) * 100);

  // Save to history
  const history = getData('ptHistory');
  history.push({
    id: uid(), type, score, correct, wrong, skipped,
    total: questions.length, timeTaken,
    date: today(),
  });
  setData('ptHistory', history);

  // Also auto-log to prep sessions so it affects readiness score
  const prep = getData('prep');
  prep.push({ id: uid(), category: type, topic: `Practice Test (${questions.length}Q)`, score, date: today() });
  setData('prep', prep);

  showResult(score, correct, wrong, skipped, questions.length, timeTaken);
}

// ── Show result ────────────────────────────────────────────────────────
function showResult(score, correct, wrong, skipped, total, timeTaken) {
  showPracticeScreen('practice-result');

  const icon  = score >= 70 ? '🎉' : score >= 50 ? '💪' : '📖';
  const title = score >= 70 ? 'Excellent Work!' : score >= 50 ? 'Good Effort!' : 'Keep Practising!';
  document.getElementById('ptResultIcon').textContent  = icon;
  document.getElementById('ptResultTitle').textContent = title;
  document.getElementById('ptResultScore').textContent = score;
  document.getElementById('ptResCorrect').textContent  = correct;
  document.getElementById('ptResWrong').textContent    = wrong;
  document.getElementById('ptResSkipped').textContent  = skipped;
  document.getElementById('ptResTime').textContent     = timeTaken;

  const badge = document.getElementById('ptResultBadge');
  if (score >= 70) { badge.className = 'score-badge badge-high'; badge.textContent = 'High Score 🏆'; }
  else if (score >= 50) { badge.className = 'score-badge badge-mod'; badge.textContent = 'Moderate'; }
  else { badge.className = 'score-badge badge-low'; badge.textContent = 'Needs Improvement'; }

  // Score ring chart
  if (ptState.resultChart) { ptState.resultChart.destroy(); }
  const color = score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
  ptState.resultChart = new Chart(document.getElementById('ptResultChart'), {
    type: 'doughnut',
    data: { datasets: [{ data: [score, 100 - score], backgroundColor: [color, '#22222f'], borderWidth: 0, cutout: '78%' }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } } }
  });

  // Answer review
  const reviewEl = document.getElementById('ptResultReview');
  reviewEl.innerHTML = `
    <div style="font-family:var(--font-display);font-size:14px;font-weight:700;margin-bottom:12px;text-align:left;">Answer Review</div>
    ${ptState.questions.map((q, i) => {
      const userAns = ptState.answers[i];
      const isCorrect = userAns === q.ans;
      const isSkipped = userAns === null;
      const cls = isSkipped ? 'skipped' : isCorrect ? 'correct' : 'wrong';
      return `<div class="pt-review-item ${cls}">
        <div class="pt-review-q">${i+1}. ${esc(q.q)}</div>
        <div class="pt-review-ans">
          <span class="correct-ans">✓ Correct: ${esc(q.opts[q.ans])}</span>
          ${!isCorrect && !isSkipped ? ` &nbsp;·&nbsp; <span class="your-ans">✗ You: ${esc(q.opts[userAns])}</span>` : ''}
          ${isSkipped ? ' &nbsp;·&nbsp; <span style="color:var(--text3);">Skipped</span>' : ''}
        </div>
      </div>`;
    }).join('')}`;
}

function retakeTest() {
  launchTest();
}

