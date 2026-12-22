/* ==========================================================================
   Prostuti — Admin Control Panel Logic
   Student Management, Validated CSV MCQ Importer, Exam Publish/Unpublish,
   and Manual Plan Access (bKash / Nagad TrxID Verification)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const P = window.PROSTUTI;
  const D = window.PROSTUTI_DATA;
  if (!P || !D) return;

  let studentSearch = '';
  let validatedCsvRows = [];

  // Tabs Switching
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.adminTab;
      ['students', 'content', 'exams', 'plans'].forEach(k => {
        const el = document.getElementById('adminTab-' + k);
        if (el) el.style.display = k === key ? 'block' : 'none';
      });
    });
  });

  function updateStats() {
    document.getElementById('statTotalStudents').textContent = P.toBnNum(P.state.adminStudents.length);
    document.getElementById('statTotalQuestions').textContent = P.toBnNum(P.getAllQuestions().length);
    const pub = P.state.adminExams.filter(e => e.published).length;
    document.getElementById('statPublishedExams').textContent = P.toBnNum(pub);
    const pending = P.state.planRequests.filter(r => r.status === 'Pending').length;
    document.getElementById('statPendingPlans').textContent = P.toBnNum(pending);
  }

  // --------------------------------------------------------------------------
  // 1. STUDENT MANAGEMENT
  // --------------------------------------------------------------------------
  function renderStudents() {
    const tbody = document.getElementById('adminStudentsBody');
    const q = studentSearch.toLowerCase();
    const list = P.state.adminStudents.filter(s =>
      !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    );

    tbody.innerHTML = list.map(s => `
      <tr>
        <td><code>${s.id}</code></td>
        <td>
          <strong>${s.name}</strong>
          <div class="muted" style="font-size:0.78rem;">${s.email}</div>
        </td>
        <td>${s.classLevel} · <span class="muted">${s.board}</span></td>
        <td><span class="pill ${s.plan === 'Premium' ? 'pill-purple' : s.plan === 'Standard' ? '' : 'pill-muted'}">${s.plan}</span></td>
        <td><span class="pill ${s.status === 'Active' ? 'pill-success' : 'pill-danger'}">${s.status}</span></td>
        <td>
          <button type="button" class="btn btn-secondary btn-xs" data-toggle-status="${s.id}">
            ${s.status === 'Active' ? 'Suspend করুন' : 'Active করুন'}
          </button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-toggle-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const stu = P.state.adminStudents.find(x => x.id === btn.dataset.toggleStatus);
        if (!stu) return;
        stu.status = stu.status === 'Active' ? 'Suspended' : 'Active';
        P.save();
        P.showToast(`${stu.name}-এর স্ট্যাটাস "${stu.status}" করা হয়েছে।`, 'info');
        renderStudents();
      });
    });
  }

  document.getElementById('studentSearchInput').addEventListener('input', e => {
    studentSearch = e.target.value;
    renderStudents();
  });

  // --------------------------------------------------------------------------
  // 2. VALIDATED CSV QUESTION BANK IMPORTER & ADD LESSON
  // --------------------------------------------------------------------------
  const csvTextarea = document.getElementById('csvRawTextarea');
  const csvFileInput = document.getElementById('csvFileInput');
  const csvOutput = document.getElementById('csvValidationOutput');
  const importCsvBtn = document.getElementById('importCsvBtn');

  document.getElementById('loadSampleCsvBtn').addEventListener('click', () => {
    csvTextarea.value = D.sampleCsv;
    P.showToast('নমুনা CSV ডেটা লোড হয়েছে! এখন "CSV যাচাই করুন" ক্লিক করুন।', 'info');
  });

  document.getElementById('pickCsvFileBtn').addEventListener('click', () => csvFileInput.click());
  csvFileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      csvTextarea.value = reader.result;
      P.showToast(`"${file.name}" লোড হয়েছে!`, 'success');
    };
    reader.readAsText(file);
  });

  document.getElementById('validateCsvBtn').addEventListener('click', () => {
    const raw = csvTextarea.value.trim();
    if (!raw) {
      P.showToast('আগে CSV ডেটা পেস্ট করুন বা নমুনা লোড করুন।', 'error');
      return;
    }

    const lines = raw.split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) {
      P.showToast('CSV ফাইলে হেডারসহ কমপক্ষে ১টি প্রশ্ন সারি থাকতে হবে।', 'error');
      return;
    }

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const required = ['subject', 'chapter', 'topic', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'correct', 'explanation'];
    const missing = required.filter(r => !headers.includes(r));
    if (missing.length) {
      csvOutput.innerHTML = `<div class="callout-box" style="border-left-color:var(--danger);background:var(--danger-soft);"><strong>ফরম্যাট ত্রুটি:</strong> প্রয়োজনীয় কলাম অনুপস্থিত: <code>${missing.join(', ')}</code></div>`;
      importCsvBtn.disabled = true;
      return;
    }

    validatedCsvRows = [];
    const errors = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim());
      const row = {};
      headers.forEach((h, idx) => (row[h] = cols[idx] || ''));
      const corrIdx = Number(row.correct);

      if (!row.question || !row.option_a || !row.option_b || !row.option_c || !row.option_d || isNaN(corrIdx) || corrIdx < 0 || corrIdx > 3) {
        errors.push(`সারি ${i + 1}: অসম্পূর্ণ প্রশ্ন বা সঠিক উত্তর ইনডেক্স (0–3 হতে হবে)`);
      } else {
        validatedCsvRows.push({
          id: 'csv-q-' + Date.now() + '-' + i,
          subject: row.subject.toLowerCase(),
          chapter: row.chapter,
          topic: row.topic,
          difficulty: 'মাধ্যম',
          question: row.question,
          options: [row.option_a, row.option_b, row.option_c, row.option_d],
          correct: corrIdx,
          explanation: row.explanation || 'অ্যাডমিন CSV প্রশ্নব্যাংক থেকে সংযুক্ত।'
        });
      }
    }

    csvOutput.innerHTML = `
      <div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <span class="pill pill-success">✓ বৈধ প্রশ্ন: ${P.toBnNum(validatedCsvRows.length)}টি</span>
        ${errors.length ? `<span class="pill pill-danger">✕ ত্রুটিপূর্ণ সারি: ${P.toBnNum(errors.length)}টি</span>` : ''}
      </div>
      ${errors.length ? `<div class="muted" style="font-size:0.82rem;color:var(--danger);margin-bottom:10px;">${errors.join('<br/>')}</div>` : ''}
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>বিষয়</th><th>প্রশ্ন</th><th>সঠিক অপশন</th></tr></thead>
          <tbody>
            ${validatedCsvRows.map(r => `<tr><td><span class="pill">${r.subject.toUpperCase()}</span></td><td>${r.question}</td><td>${r.options[r.correct]}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;

    importCsvBtn.disabled = validatedCsvRows.length === 0;
  });

  importCsvBtn.addEventListener('click', () => {
    if (!validatedCsvRows.length) return;
    P.state.customQuestions.push(...validatedCsvRows);
    P.save();
    P.showToast(`${P.toBnNum(validatedCsvRows.length)}টি নতুন MCQ সফলভাবে প্রশ্নব্যাংকে ইমপোর্ট হয়েছে!`, 'success');
    validatedCsvRows = [];
    importCsvBtn.disabled = true;
    csvOutput.innerHTML = '<div class="callout-box">✓ প্রশ্নগুলো যুক্ত হয়েছে! এখন <a href="exam.html" class="text-primary" style="text-decoration:underline;font-weight:700;">MCQ পরীক্ষা পেজে</a> গিয়ে নতুন প্রশ্নগুলো পরীক্ষা করতে পারবেন।</div>';
    updateStats();
  });

  document.getElementById('addLessonForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('newLessonTitle').value.trim();
    if (!title) return;
    document.getElementById('addLessonForm').reset();
    P.showToast(`নতুন পাঠ "${title}" কনটেন্ট তালিকায় সংরক্ষিত হয়েছে!`, 'success');
  });

  // --------------------------------------------------------------------------
  // 3. EXAM CONTROL (PUBLISH / UNPUBLISH)
  // --------------------------------------------------------------------------
  function renderExams() {
    const tbody = document.getElementById('adminExamsBody');
    tbody.innerHTML = P.state.adminExams.map(ex => `
      <tr>
        <td><strong>${ex.title}</strong></td>
        <td><span class="pill">${ex.subject}</span> <span class="muted">${ex.chapter} · ${ex.topic}</span></td>
        <td class="muted">${P.toBnNum(ex.questions)} প্রশ্ন · ${P.toBnNum(ex.duration)} মিনিট</td>
        <td><span class="pill ${ex.published ? 'pill-success' : 'pill-muted'}">${ex.published ? 'Published' : 'Draft'}</span></td>
        <td>
          <button type="button" class="btn btn-soft btn-xs" data-toggle-exam="${ex.id}">
            ${ex.published ? 'Unpublish করুন' : 'Publish করুন'}
          </button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-toggle-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ex = P.state.adminExams.find(x => x.id === btn.dataset.toggleExam);
        if (!ex) return;
        ex.published = !ex.published;
        P.save();
        P.showToast(`"${ex.title}" ${ex.published ? 'প্রকাশ (Published)' : 'অপ্রকাশিত (Draft)'} করা হয়েছে।`, 'success');
        renderExams();
        updateStats();
      });
    });
  }

  const newExamModal = document.getElementById('newExamModal');
  document.getElementById('openNewExamModalBtn').addEventListener('click', () => newExamModal.classList.add('open'));
  document.getElementById('createAdminExamForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('exTitle').value.trim();
    const subject = document.getElementById('exSubj').value;
    const chapter = document.getElementById('exChapter').value.trim();
    const questions = Number(document.getElementById('exCount').value);
    const duration = Number(document.getElementById('exDuration').value);

    P.state.adminExams.unshift({
      id: 'EXM-' + Math.floor(10 + Math.random() * 89),
      title,
      subject,
      chapter,
      topic: 'অধ্যায়ভিত্তিক',
      questions,
      duration,
      published: true
    });
    P.save();
    newExamModal.classList.remove('open');
    document.getElementById('createAdminExamForm').reset();
    P.showToast('নতুন MCQ পরীক্ষা তৈরি ও প্রকাশিত হয়েছে!', 'success');
    renderExams();
    updateStats();
  });

  // --------------------------------------------------------------------------
  // 4. MANUAL PLAN ACCESS (bKash / Nagad TrxID Verification)
  // --------------------------------------------------------------------------
  function renderPlans() {
    const tbody = document.getElementById('adminPlansBody');
    tbody.innerHTML = P.state.planRequests.map(req => `
      <tr>
        <td><code>${req.id}</code><div class="muted" style="font-size:0.74rem;">${req.date}</div></td>
        <td>
          <strong>${req.studentName}</strong>
          <div class="muted" style="font-size:0.78rem;">${req.email}</div>
        </td>
        <td>
          <strong>${req.plan}</strong>
          <div class="muted" style="font-size:0.8rem;">${req.amount}</div>
        </td>
        <td>
          <span class="pill ${req.method === 'bKash' ? 'pill-danger' : 'pill-warning'}">${req.method}</span>
          <div style="font-family:monospace;font-weight:700;margin-top:4px;">${req.trxId}</div>
          <div class="muted" style="font-size:0.74rem;">${req.phone}</div>
        </td>
        <td>
          <span class="pill ${req.status === 'Verified' ? 'pill-success' : req.status === 'Rejected' ? 'pill-danger' : 'pill-warning'}">${req.status}</span>
        </td>
        <td>
          ${req.status === 'Pending' ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-success btn-xs" data-plan-act="Verified" data-plan-id="${req.id}">✓ যাচাই ও সক্রিয়</button>
              <button type="button" class="btn btn-danger btn-xs" data-plan-act="Rejected" data-plan-id="${req.id}">বাতিল</button>
            </div>
          ` : '<span class="muted" style="font-size:0.8rem;">সম্পন্ন</span>'}
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-plan-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const req = P.state.planRequests.find(x => x.id === btn.dataset.planId);
        if (!req) return;
        req.status = btn.dataset.planAct;
        if (req.status === 'Verified') {
          const stu = P.state.adminStudents.find(s => s.email === req.email);
          if (stu) stu.plan = req.plan.includes('Premium') ? 'Premium' : 'Standard';
        }
        P.save();
        P.showToast(`রিকোয়েস্ট ${req.id} "${req.status}" হিসেবে হালনাগাদ হয়েছে!`, req.status === 'Verified' ? 'success' : 'info');
        renderPlans();
        renderStudents();
        updateStats();
      });
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('.modal-backdrop')?.classList.remove('open'));
  });

  updateStats();
  renderStudents();
  renderExams();
  renderPlans();
});
