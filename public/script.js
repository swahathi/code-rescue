const categories = ['Loops', 'Strings', 'Functions', 'Variables', 'Conditions', 'Arrays'];

const questionBank = {
  Loops: [
    {
      question: 'Which loop is best when you know exactly how many times to iterate?',
      options: ['while loop', 'for loop', 'do...while loop', 'if statement'],
      answer: 'for loop',
    },
    {
      question: 'What keyword exits a loop immediately?',
      options: ['continue', 'stop', 'break', 'return'],
      answer: 'break',
    },
    {
      question: 'What does continue do in a loop?',
      options: ['Ends the entire loop', 'Skips to the next iteration', 'Repeats current iteration forever', 'Restarts the program'],
      answer: 'Skips to the next iteration',
    },
  ],
  Strings: [
    {
      question: 'Which method converts a string to uppercase in JavaScript?',
      options: ['toCaps()', 'upper()', 'toUpperCase()', 'capitalize()'],
      answer: 'toUpperCase()',
    },
    {
      question: 'What is the length of the string "code"?',
      options: ['3', '4', '5', 'undefined'],
      answer: '4',
    },
    {
      question: 'Which symbol is used for template literals?',
      options: ['"', "'", '`', '#'],
      answer: '`',
    },
  ],
  Functions: [
    {
      question: 'What keyword defines a function declaration?',
      options: ['func', 'define', 'function', 'method'],
      answer: 'function',
    },
    {
      question: 'A function without a return statement returns:',
      options: ['null', '0', 'undefined', 'false'],
      answer: 'undefined',
    },
    {
      question: 'What is the name for values passed into a function?',
      options: ['Arguments', 'Returns', 'Operators', 'Indexes'],
      answer: 'Arguments',
    },
  ],
  Variables: [
    {
      question: 'Which keyword creates a block-scoped variable?',
      options: ['var', 'let', 'const and let', 'int'],
      answer: 'const and let',
    },
    {
      question: 'Which keyword does NOT allow reassignment?',
      options: ['let', 'var', 'const', 'value'],
      answer: 'const',
    },
    {
      question: 'What operator assigns a value to a variable?',
      options: ['==', '=', '===', '=>'],
      answer: '=',
    },
  ],
  Conditions: [
    {
      question: 'Which statement handles multiple conditions?',
      options: ['switch', 'loop', 'array', 'function'],
      answer: 'switch',
    },
    {
      question: 'What does === check in JavaScript?',
      options: ['Only value', 'Only type', 'Both value and type', 'Neither value nor type'],
      answer: 'Both value and type',
    },
    {
      question: 'Which keyword handles the "otherwise" path?',
      options: ['then', 'else', 'when', 'default'],
      answer: 'else',
    },
  ],
  Arrays: [
    {
      question: 'Which method adds an item to the end of an array?',
      options: ['push()', 'pop()', 'shift()', 'concat()'],
      answer: 'push()',
    },
    {
      question: 'Arrays in JavaScript are indexed starting at:',
      options: ['1', '-1', '0', 'depends on length'],
      answer: '0',
    },
    {
      question: 'Which method removes the last element of an array?',
      options: ['pop()', 'push()', 'slice()', 'splice(0,1)'],
      answer: 'pop()',
    },
  ],
};

const screens = {
  name: document.getElementById('name-screen'),
  wheel: document.getElementById('wheel-screen'),
  question: document.getElementById('question-screen'),
  summary: document.getElementById('summary-screen'),
};

const els = {
  playerName: document.getElementById('player-name'),
  startBtn: document.getElementById('start-btn'),
  welcomeTitle: document.getElementById('welcome-title'),
  wheel: document.getElementById('wheel'),
  spinBtn: document.getElementById('spin-btn'),
  selectedCategory: document.getElementById('selected-category'),
  questionCategory: document.getElementById('question-category'),
  questionProgress: document.getElementById('question-progress'),
  questionText: document.getElementById('question-text'),
  answerOptions: document.getElementById('answer-options'),
  feedback: document.getElementById('feedback'),
  scoreLine: document.getElementById('score-line'),
  performanceLine: document.getElementById('performance-line'),
  showLeaderboardBtn: document.getElementById('show-leaderboard-btn'),
  playAgainBtn: document.getElementById('play-again-btn'),
  leaderboard: document.getElementById('leaderboard'),
  leaderboardList: document.getElementById('leaderboard-list'),
};

const state = {
  playerName: '',
  selectedCategory: '',
  questions: [],
  currentIndex: 0,
  score: 0,
  spinning: false,
  baseRotation: 0,
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function switchScreen(screenName) {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  screens[screenName].classList.add('active');
}

function startGame() {
  const playerName = els.playerName.value.trim();
  if (!playerName) {
    alert('Please enter your name to start.');
    return;
  }

  state.playerName = playerName;
  els.welcomeTitle.textContent = `Welcome, ${state.playerName}!`;
  switchScreen('wheel');
}

function chooseCategoryAndSpin() {
  if (state.spinning) {
    return;
  }

  state.spinning = true;
  els.spinBtn.disabled = true;
  els.selectedCategory.textContent = 'Spinning...';

  const randomIndex = Math.floor(Math.random() * categories.length);
  const category = categories[randomIndex];

  const segmentAngle = 360 / categories.length;
  const pointerAngle = 0;
  const categoryCenterAngle = randomIndex * segmentAngle + segmentAngle / 2;
  const normalizeToPointer = 360 - categoryCenterAngle + pointerAngle;
  const extraSpins = 6 * 360;

  state.baseRotation += extraSpins + normalizeToPointer;
  els.wheel.style.transform = `rotate(${state.baseRotation}deg)`;

  setTimeout(() => {
    state.selectedCategory = category;
    els.selectedCategory.textContent = `Selected: ${category}`;
    state.spinning = false;
    els.spinBtn.disabled = false;
    beginQuestionRound();
  }, 4300);
}

function beginQuestionRound() {
  state.questions = [...questionBank[state.selectedCategory]];
  state.currentIndex = 0;
  state.score = 0;
  switchScreen('question');
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];

  els.questionCategory.textContent = `${state.selectedCategory} Challenge`;
  els.questionProgress.textContent = `Question ${state.currentIndex + 1} of 3`;
  els.questionText.textContent = q.question;
  els.feedback.textContent = '';
  els.feedback.className = 'feedback';

  els.answerOptions.innerHTML = '';
  q.options.forEach((option) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.type = 'button';
    button.textContent = option;
    button.addEventListener('click', () => handleAnswer(option));
    els.answerOptions.appendChild(button);
  });
}

async function handleAnswer(selectedOption) {
  const q = state.questions[state.currentIndex];
  const isCorrect = selectedOption === q.answer;

  Array.from(els.answerOptions.children).forEach((button) => {
    button.disabled = true;
  });

  if (isCorrect) {
    state.score += 1;
    els.feedback.textContent = 'Correct ✅';
    els.feedback.classList.add('correct');
  } else {
    els.feedback.textContent = `Incorrect ❌ Correct answer: ${q.answer}`;
    els.feedback.classList.add('incorrect');
  }

  await delay(900);

  state.currentIndex += 1;
  if (state.currentIndex < 3) {
    renderQuestion();
    return;
  }

  await endRound();
}

async function endRound() {
  const performance =
    state.score === 3 ? 'Perfect round! Amazing work.' : state.score >= 2 ? 'Great job! Keep it up.' : 'Nice attempt! Practice and spin again.';

  els.scoreLine.textContent = `${state.playerName}, your score is ${state.score}/3.`;
  els.performanceLine.textContent = performance;
  els.leaderboard.classList.add('hidden');

  switchScreen('summary');

  try {
    await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: state.playerName, score: state.score }),
    });
  } catch (_error) {
    // no-op: leaderboard remains available when backend is reachable
  }
}

async function loadLeaderboard() {
  els.leaderboardList.innerHTML = '<li>Loading...</li>';
  els.leaderboard.classList.remove('hidden');

  try {
    const response = await fetch('/api/leaderboard');
    if (!response.ok) {
      throw new Error('Failed to load leaderboard.');
    }

    const data = await response.json();

    if (!data.length) {
      els.leaderboardList.innerHTML = '<li>No scores yet. Be the first!</li>';
      return;
    }

    els.leaderboardList.innerHTML = data
      .map((entry) => `<li><strong>${entry.name}</strong> — ${entry.score}/3</li>`)
      .join('');
  } catch (_error) {
    els.leaderboardList.innerHTML = '<li>Leaderboard unavailable right now.</li>';
  }
}

function resetForReplay() {
  state.selectedCategory = '';
  state.questions = [];
  state.currentIndex = 0;
  state.score = 0;
  els.selectedCategory.textContent = 'Press spin to begin!';
  switchScreen('wheel');
}

els.startBtn.addEventListener('click', startGame);
els.playerName.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    startGame();
  }
});
els.spinBtn.addEventListener('click', chooseCategoryAndSpin);
els.showLeaderboardBtn.addEventListener('click', loadLeaderboard);
els.playAgainBtn.addEventListener('click', resetForReplay);
