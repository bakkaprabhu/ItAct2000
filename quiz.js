/* =========================================================
   CYBERLEX — QUIZ ENGINE
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Elements ── */
  const quizStart   = document.getElementById('quiz-start');
  const quizGame    = document.getElementById('quiz-game');
  const quizResult  = document.getElementById('quiz-result');
  const startBtn    = document.getElementById('quiz-start-btn');
  const modeBtns    = document.querySelectorAll('.qmode-btn');

  const qCurrent    = document.getElementById('q-current');
  const qTotal      = document.getElementById('q-total');
  const quizTimer   = document.getElementById('quiz-timer');
  const timerCircle = document.getElementById('timer-ring-circle');
  const quizScore   = document.getElementById('quiz-score-live');
  const progFill    = document.getElementById('quiz-prog-fill');
  const qText       = document.getElementById('quiz-q-text');
  const qOptions    = document.getElementById('quiz-options');
  const qFeedback   = document.getElementById('quiz-feedback');

  /* ── State ── */
  let mode = 'easy', questions = [], currentIdx = 0, score = 0;
  let timerInterval = null, timeLeft = 30, answered = false;
  let correct = 0, wrong = 0;

  const CONFIG = {
    easy:   { count: 8,  time: 40, label: 'EASY'   },
    medium: { count: 12, time: 30, label: 'MEDIUM'  },
    hard:   { count: 15, time: 20, label: 'HARD'    }
  };

  /* ── Mode Selection ── */
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.dataset.mode;
    });
  });

  /* ── Shuffle ── */
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ── Start Quiz ── */
  startBtn.addEventListener('click', () => {
    const cfg = CONFIG[mode];
    questions = shuffle(QUIZ_QUESTIONS).slice(0, cfg.count);
    currentIdx = 0; score = 0; correct = 0; wrong = 0;

    qTotal.textContent = cfg.count;
    quizScore.textContent = '0';

    quizStart.style.display  = 'none';
    quizResult.style.display = 'none';
    quizGame.style.display   = 'block';

    loadQuestion();
  });

  /* ── Load Question ── */
  function loadQuestion() {
    clearInterval(timerInterval);
    answered = false;
    qFeedback.className = 'quiz-feedback';
    qFeedback.innerHTML = '';

    const q = questions[currentIdx];
    const cfg = CONFIG[mode];

    qCurrent.textContent = currentIdx + 1;
    qText.textContent = q.q;
    progFill.style.width = ((currentIdx / questions.length) * 100) + '%';

    // Render options
    qOptions.innerHTML = '';
    const letters = ['A','B','C','D'];
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${opt}`;
      btn.addEventListener('click', () => handleAnswer(i, q));
      qOptions.appendChild(btn);
    });

    // Timer
    timeLeft = cfg.time;
    quizTimer.textContent = timeLeft;
    updateTimerRing(timeLeft, cfg.time);

    timerInterval = setInterval(() => {
      timeLeft--;
      quizTimer.textContent = timeLeft;
      updateTimerRing(timeLeft, cfg.time);

      if (timeLeft <= 5) {
        quizTimer.style.color = 'var(--red)';
      } else {
        quizTimer.style.color = 'var(--cyan)';
      }

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        if (!answered) {
          answered = true;
          showTimeOut(q);
        }
      }
    }, 1000);
  }

  /* ── Timer Ring ── */
  function updateTimerRing(left, total) {
    const circumference = 138;
    const offset = circumference * (1 - left / total);
    timerCircle.style.strokeDashoffset = offset;
    if (left / total < 0.3) {
      timerCircle.style.stroke = 'var(--red)';
    } else if (left / total < 0.6) {
      timerCircle.style.stroke = 'var(--amber)';
    } else {
      timerCircle.style.stroke = 'var(--cyan)';
    }
  }

  /* ── Handle Answer ── */
  function handleAnswer(idx, q) {
    if (answered) return;
    answered = true;
    clearInterval(timerInterval);

    const btns = qOptions.querySelectorAll('.quiz-opt');
    btns.forEach(b => b.disabled = true);

    const isCorrect = idx === q.ans;

    // Highlight
    btns[q.ans].classList.add('correct');
    if (!isCorrect) btns[idx].classList.add('wrong');

    if (isCorrect) {
      const bonus = Math.ceil(timeLeft / 5);
      score += 10 + bonus;
      correct++;
      quizScore.textContent = score;
      quizScore.classList.add('score-pop');
      setTimeout(() => quizScore.classList.remove('score-pop'), 400);
      qFeedback.className = 'quiz-feedback correct';
      qFeedback.innerHTML = `✅ Correct! +${10 + bonus} points  — ${q.exp}`;
    } else {
      wrong++;
      qFeedback.className = 'quiz-feedback wrong';
      qFeedback.innerHTML = `❌ Wrong. The correct answer is: <strong>${q.opts[q.ans]}</strong><br><small>${q.exp}</small>`;
    }

    // Next question after delay
    setTimeout(() => {
      currentIdx++;
      if (currentIdx < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }, 2200);
  }

  /* ── Timeout Handler ── */
  function showTimeOut(q) {
    wrong++;
    const btns = qOptions.querySelectorAll('.quiz-opt');
    btns.forEach(b => b.disabled = true);
    btns[q.ans].classList.add('correct');
    qFeedback.className = 'quiz-feedback wrong';
    qFeedback.innerHTML = `⏰ Time's up! Answer: <strong>${q.opts[q.ans]}</strong><br><small>${q.exp}</small>`;

    setTimeout(() => {
      currentIdx++;
      if (currentIdx < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }, 2200);
  }

  /* ── Show Result ── */
  function showResult() {
    quizGame.style.display  = 'none';
    quizResult.style.display = 'block';

    const pct = Math.round((correct / questions.length) * 100);
    let grade, gradeColor, msg;

    if (pct >= 90) {
      grade = 'S'; gradeColor = 'var(--cyan)';
      msg = '🏆 CYBER LAW MASTER! Outstanding performance.';
    } else if (pct >= 75) {
      grade = 'A'; gradeColor = 'var(--green)';
      msg = '🌟 Excellent! You have strong knowledge of IT Act.';
    } else if (pct >= 60) {
      grade = 'B'; gradeColor = 'var(--amber)';
      msg = '👍 Good work! Review the missed sections.';
    } else if (pct >= 40) {
      grade = 'C'; gradeColor = 'var(--red)';
      msg = '📚 Keep studying! Review the offences database.';
    } else {
      grade = 'F'; gradeColor = 'var(--red)';
      msg = '💡 Don\'t give up! Use the flashcards to revise.';
    }

    quizResult.innerHTML = `
      <div class="qr-grade" style="color:${gradeColor}">${grade}</div>
      <div class="qr-msg">${msg}</div>
      <div class="qr-stats">
        <div class="qr-stat">
          <div class="qr-stat-n" style="color:var(--cyan)">${score}</div>
          <div class="qr-stat-l">SCORE</div>
        </div>
        <div class="qr-stat">
          <div class="qr-stat-n" style="color:var(--green)">${correct}</div>
          <div class="qr-stat-l">CORRECT</div>
        </div>
        <div class="qr-stat">
          <div class="qr-stat-n" style="color:var(--red)">${wrong}</div>
          <div class="qr-stat-l">WRONG</div>
        </div>
        <div class="qr-stat">
          <div class="qr-stat-n" style="color:var(--amber)">${pct}%</div>
          <div class="qr-stat-l">ACCURACY</div>
        </div>
      </div>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn-primary" id="quiz-retry-btn">
          <span>RETRY QUIZ</span><div class="btn-glow"></div>
        </button>
        <button class="btn-secondary" onclick="document.getElementById('flashcards').scrollIntoView({behavior:'smooth'})">
          REVIEW FLASHCARDS
        </button>
      </div>
    `;

    document.getElementById('quiz-retry-btn').addEventListener('click', () => {
      quizResult.style.display = 'none';
      quizStart.style.display  = 'flex';
    });
  }
});
