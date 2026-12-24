/* ==========================================================================
   Prostuti — Timed MCQ Exam Runner, Instant Scoring, Explanations & History
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const P = window.PROSTUTI;
  if (!P) return;

  P.initAppShell('exam');

  const params = new URLSearchParams(window.location.search);
  const subjSelect = document.getElementById('examSubjectSelect');
  if (params.get('subject') && subjSelect) {
    subjSelect.value = params.get('subject');
  }

  let selectedMode = 'timed';
  let activeExam = null;
  let timerInterval = null;
  const letters = ['ক', 'খ', 'গ', 'ঘ'];

  const views = {
    setup: document.getElementById('examSetupView'),
    runner: document.getElementById('examRunnerView'),
    result: document.getElementById('examResultView'),
    history: document.getElementById('examHistoryView')
  };

  function showView(key) {
    Object.entries(views).forEach(([k, el]) => {
      if (el) el.style.display = k === key ? 'block' : 'none';
    });
  }

  // Update available question bank count
  function updatePoolInfo() {
    const allQ = P.getAllQuestions();
    const subj = subjSelect.value;
    const filtered = subj === 'all' ? allQ : allQ.filter(q => q.subject === subj);
    document.getElementById('questionPoolInfo').textContent =
      `নির্বাচিত বিষয়ে ${P.toBnNum(filtered.length)}টি যাচাইকৃত প্রশ্ন প্রস্তুত আছে`;
  }
  subjSelect.addEventListener('change', updatePoolInfo);
  updatePoolInfo();

  // Render published model tests from Admin state
  function renderPublishedExams() {
    const listEl = document.getElementById('publishedExamsList');
    const published = (P.state.adminExams || []).filter(e => e.published);
    if (!published.length) {
      listEl.innerHTML = '<p class="muted" style="font-size:0.84rem;">কোনো প্রকাশিত মডেল টেস্ট নেই।</p>';
      return;
    }
    listEl.innerHTML = published.map(ex => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--canvas);">
        <div>
          <div style="font-weight:700;font-size:0.86rem;">${ex.title}</div>
          <div class="muted" style="font-size:0.76rem;">${ex.subject} · ${P.toBnNum(ex.questions)} প্রশ্ন · ${P.toBnNum(ex.duration)} মিনিট</div>
        </div>
        <button type="button" class="btn btn-soft btn-xs" data-quick-exam="${ex.subject.toLowerCase()}" data-quick-title="${ex.title}">শুরু</button>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-quick-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const map = { 'ict': 'ict', 'বাংলা': 'bangla', 'english': 'english', 'physics': 'physics' };
        const subjKey = map[btn.dataset.quickExam] || 'all';
        launchExam(subjKey, 5, 'timed', btn.dataset.quickTitle);
      });
    });
  }
  renderPublishedExams();

  // Top Tabs (Setup vs History)
  document.querySelectorAll('[data-exam-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (activeExam && timerInterval) {
        if (!confirm(window.PROSTUTI_I18N ? window.PROSTUTI_I18N.t('চলমান পরীক্ষাটি বাতিল করতে চান?') : 'চলমান পরীক্ষাটি বাতিল করতে চান?')) return;
        clearInterval(timerInterval);
        activeExam = null;
      }
      document.querySelectorAll('[data-exam-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.examTab === 'history') {
        renderHistory();
        showView('history');
      } else {
        showView('setup');
      }
    });
  });

  // Mode cards
  document.querySelectorAll('[data-exam-mode]').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('[data-exam-mode]').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedMode = card.dataset.examMode;
    });
  });

  // Start Exam button
  document.getElementById('startExamBtn').addEventListener('click', () => {
    const subj = subjSelect.value;
    const count = Number(document.getElementById('examCountSelect').value);
    const subjLabel = subjSelect.options[subjSelect.selectedIndex].text;
    launchExam(subj, count, selectedMode, subjLabel);
  });

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${P.toBnNum(String(m).padStart(2, '0'))}:${P.toBnNum(String(s).padStart(2, '0'))}`;
  }

  function launchExam(subjectKey, desiredCount, mode, title) {
    let pool = P.getAllQuestions();
    if (subjectKey !== 'all') {
      const subPool = pool.filter(q => q.subject === subjectKey);
      pool = subPool.length ? subPool : pool;
    }
    // Shuffle
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const questions = shuffled.slice(0, Math.min(desiredCount, shuffled.length));

    const totalSec = questions.length * 60;
    activeExam = {
      title,
      subjectKey,
      mode,
      questions,
      answers: {},
      flagged: new Set(),
      currentIndex: 0,
      totalSec,
      remainingSec: totalSec
    };

    document.getElementById('runnerModeBadge').textContent = mode === 'timed' ? '⏱ এক্সাম মোড' : '💡 প্র্যাকটিস মোড';
    document.getElementById('runnerExamTitle').textContent = title;

    clearInterval(timerInterval);
    const timerEl = document.getElementById('examTimerDisplay');
    timerEl.classList.remove('danger');
    timerEl.textContent = `⏱ ${formatTime(activeExam.remainingSec)}`;

    timerInterval = setInterval(() => {
      if (!activeExam) return;
      activeExam.remainingSec--;
      timerEl.textContent = `⏱ ${formatTime(Math.max(0, activeExam.remainingSec))}`;
      if (activeExam.remainingSec <= 60) timerEl.classList.add('danger');
      if (activeExam.remainingSec <= 0) {
        clearInterval(timerInterval);
        P.showToast('সময় শেষ! আপনার উত্তর স্বয়ংক্রিয়ভাবে জমা হয়েছে।', 'info');
        finishExam();
      }
    }, 1000);

    showView('runner');
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    if (!activeExam) return;
    const { questions, currentIndex, answers, flagged, mode } = activeExam;
    const q = questions[currentIndex];

    document.getElementById('runnerQuestionIndex').textContent =
      `প্রশ্ন ${P.toBnNum(currentIndex + 1)} / ${P.toBnNum(questions.length)}`;
    document.getElementById('runnerQuestionMeta').textContent =
      `${q.subject.toUpperCase()} · ${q.chapter} · ${q.topic}`;
    document.getElementById('runnerQuestionText').textContent = q.question;

    const optsEl = document.getElementById('runnerOptionsList');
    const feedbackEl = document.getElementById('practiceInstantFeedback');
    const picked = answers[q.id];

    optsEl.innerHTML = q.options.map((opt, idx) => {
      let cls = 'mcq-option';
      if (picked === idx) cls += ' selected';
      if (mode === 'practice' && picked !== undefined) {
        if (idx === q.correct) cls += ' correct';
        else if (idx === picked) cls += ' wrong';
      }
      return `
        <button type="button" class="${cls}" data-pick-opt="${idx}">
          <span class="mcq-letter">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `;
    }).join('');

    if (mode === 'practice' && picked !== undefined) {
      feedbackEl.innerHTML = `
        <div class="callout-box" style="margin:0;">
          <strong>${picked === q.correct ? '✓ সঠিক উত্তর!' : '✕ ভুল হয়েছে।'}</strong> ${q.explanation}
        </div>
      `;
    } else {
      feedbackEl.innerHTML = '';
    }

    optsEl.querySelectorAll('[data-pick-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        answers[q.id] = Number(btn.dataset.pickOpt);
        renderCurrentQuestion();
      });
    });

    // Flag button state
    const flagBtn = document.getElementById('flagQBtn');
    flagBtn.textContent = flagged.has(q.id) ? '🚩 ফ্ল্যাগ সরান' : '🚩 ফ্ল্যাগ করুন';

    // Prev / Next buttons
    document.getElementById('prevQBtn').disabled = currentIndex === 0;
    document.getElementById('nextQBtn').textContent =
      currentIndex === questions.length - 1 ? 'চূড়ান্ত জমা দিন ✓' : 'পরের প্রশ্ন →';

    // Render Palette
    const palEl = document.getElementById('examPaletteGrid');
    palEl.innerHTML = questions.map((item, idx) => {
      let cls = 'palette-btn';
      if (idx === currentIndex) cls += ' current';
      if (flagged.has(item.id)) cls += ' flagged';
      else if (answers[item.id] !== undefined) cls += ' answered';
      return `<button type="button" class="${cls}" data-jump-q="${idx}">${P.toBnNum(idx + 1)}</button>`;
    }).join('');

    palEl.querySelectorAll('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeExam.currentIndex = Number(btn.dataset.jumpQ);
        renderCurrentQuestion();
      });
    });

    const answeredCount = Object.keys(answers).length;
    document.getElementById('paletteAnsweredSummary').textContent =
      `উত্তর দেওয়া হয়েছে: ${P.toBnNum(answeredCount)} / ${P.toBnNum(questions.length)}`;
  }

  document.getElementById('prevQBtn').addEventListener('click', () => {
    if (activeExam && activeExam.currentIndex > 0) {
      activeExam.currentIndex--;
      renderCurrentQuestion();
    }
  });

  document.getElementById('nextQBtn').addEventListener('click', () => {
    if (!activeExam) return;
    if (activeExam.currentIndex < activeExam.questions.length - 1) {
      activeExam.currentIndex++;
      renderCurrentQuestion();
    } else {
      finishExam();
    }
  });

  document.getElementById('flagQBtn').addEventListener('click', () => {
    if (!activeExam) return;
    const qId = activeExam.questions[activeExam.currentIndex].id;
    if (activeExam.flagged.has(qId)) activeExam.flagged.delete(qId);
    else activeExam.flagged.add(qId);
    renderCurrentQuestion();
  });

  document.getElementById('finishExamBtn').addEventListener('click', finishExam);
  document.getElementById('submitExamEarlyBtn').addEventListener('click', () => {
    if (confirm(window.PROSTUTI_I18N ? window.PROSTUTI_I18N.t('আপনি কি নিশ্চিত যে পরীক্ষাটি এখনই জমা দিতে চান?') : 'আপনি কি নিশ্চিত যে পরীক্ষাটি এখনই জমা দিতে চান?')) finishExam();
  });

  function finishExam() {
    if (!activeExam) return;
    clearInterval(timerInterval);
    timerInterval = null;

    const { questions, answers, totalSec, remainingSec, title, subjectKey } = activeExam;
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) correct++;
    });

    const total = questions.length;
    const wrong = total - correct;
    const pct = Math.round((correct / total) * 100);
    const usedSec = Math.max(1, totalSec - remainingSec);
    const usedStr = formatTime(usedSec);

    // Save to Exam History
    P.state.examHistory.unshift({
      id: 'ex-' + Date.now(),
      title,
      subject: subjectKey === 'all' ? 'মিশ্র' : subjectKey.toUpperCase(),
      date: '২২ ডিসেম্বর ২০২৬',
      score: correct,
      total,
      percent: pct,
      durationUsed: usedStr
    });
    P.save();

    // Populate Result View
    document.getElementById('resultPctRing').textContent = `${P.toBnNum(pct)}%`;
    document.getElementById('resultHeadline').textContent =
      pct >= 80 ? 'অসাধারণ পারফরম্যান্স! 🎉' : pct >= 50 ? 'ভালো চেষ্টা! আরেকটু অনুশীলন করুন 👍' : 'চিন্তার কিছু নেই—ব্যাখ্যা পড়ে আবার দিন 💪';
    document.getElementById('resCorrectCount').textContent = P.toBnNum(correct);
    document.getElementById('resWrongCount').textContent = P.toBnNum(wrong);
    document.getElementById('resTimeUsed').textContent = usedStr;

    const reviewEl = document.getElementById('resultReviewList');
    reviewEl.innerHTML = questions.map((q, idx) => {
      const picked = answers[q.id];
      const isCorrect = picked === q.correct;
      return `
        <article class="panel panel-sm">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
            <strong>প্রশ্ন ${P.toBnNum(idx + 1)}: ${q.question}</strong>
            <span class="pill ${isCorrect ? 'pill-success' : 'pill-danger'}">${isCorrect ? '✓ সঠিক' : picked === undefined ? 'উত্তরহীন' : '✕ ভুল'}</span>
          </div>
          <div style="font-size:0.9rem;display:flex;flex-direction:column;gap:4px;">
            <div>আপনার উত্তর: <strong>${picked !== undefined ? `${letters[picked]}) ${q.options[picked]}` : 'দেওয়া হয়নি'}</strong></div>
            <div style="color:var(--success);">সঠিক উত্তর: <strong>${letters[q.correct]}) ${q.options[q.correct]}</strong></div>
          </div>
          <div class="callout-box" style="margin:10px 0 0;padding:10px 14px;font-size:0.86rem;">
            <strong>ব্যাখ্যা:</strong> ${q.explanation}
          </div>
        </article>
      `;
    }).join('');

    activeExam = null;
    showView('result');
  }

  document.getElementById('retakeNewExamBtn').addEventListener('click', () => showView('setup'));
  document.getElementById('historyStartNewBtn').addEventListener('click', () => {
    document.querySelector('[data-exam-tab="setup"]').click();
  });

  function renderHistory() {
    const tbody = document.getElementById('fullExamHistoryBody');
    const hist = P.state.examHistory || [];
    tbody.innerHTML = hist.map(h => `
      <tr>
        <td><strong>${h.title}</strong></td>
        <td><span class="pill pill-muted">${h.subject}</span></td>
        <td class="muted">${h.date}</td>
        <td><span class="pill ${h.percent >= 80 ? 'pill-success' : ''}">${P.toBnNum(h.score)}/${P.toBnNum(h.total)} (${P.toBnNum(h.percent)}%)</span></td>
        <td class="muted">${h.durationUsed}</td>
      </tr>
    `).join('');
  }
});
