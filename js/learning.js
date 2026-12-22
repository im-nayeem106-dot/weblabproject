/* ==========================================================================
   Prostuti — Student Dashboard, Subject Explorer, Focus Lesson Reader & Bookmarks
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const P = window.PROSTUTI;
  const D = window.PROSTUTI_DATA;
  if (!P || !D) return;

  const path = window.location.pathname.toLowerCase();

  function findAllTopics() {
    const list = [];
    D.subjects.forEach(subj => {
      subj.chapters.forEach(ch => {
        ch.topics.forEach(tp => {
          list.push({ subject: subj, chapter: ch, topic: tp });
        });
      });
    });
    return list;
  }

  // --------------------------------------------------------------------------
  // 1. DASHBOARD PAGE
  // --------------------------------------------------------------------------
  if (path.endsWith('dashboard.html') || document.getElementById('dashTaskList')) {
    P.initAppShell('dashboard');
    const u = P.state.user;
    const greetEl = document.getElementById('dashGreeting');
    const subEl = document.getElementById('dashSubGreeting');
    const streakEl = document.getElementById('dashStreakPill');
    const boardTag = document.getElementById('dashBoardTag');

    if (greetEl) greetEl.textContent = `চলুন, আরেকটু এগিয়ে যাই, ${u.name.split(' ')[0]} ☀`;
    if (subEl) subEl.textContent = `${u.classLevel} (${u.group}) · আজকের ছোট পদক্ষেপেই বড় স্বপ্নের প্রস্তুতি।`;
    if (streakEl) streakEl.textContent = `🔥 ${P.toBnNum(u.streak || 5)} দিন পড়েছেন`;
    if (boardTag) boardTag.textContent = u.board || 'ঢাকা বোর্ড';

    const renderTasks = () => {
      const tasks = P.state.tasks || [];
      const doneCount = tasks.filter(t => t.done).length;
      const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

      document.getElementById('missionPctText').textContent = `${P.toBnNum(pct)}%`;
      document.getElementById('missionCountText').textContent = `${P.toBnNum(doneCount)}/${P.toBnNum(tasks.length)}টি সম্পন্ন`;
      document.getElementById('missionProgressFill').style.width = `${pct}%`;

      const listEl = document.getElementById('dashTaskList');
      listEl.innerHTML = tasks.map(t => `
        <div class="task-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" class="task-check ${t.done ? 'done' : ''}" data-toggle-task="${t.id}" aria-label="সম্পন্ন চিহ্নিত করুন">
              ${t.done ? '✓' : ''}
            </button>
            <div>
              <div class="task-title ${t.done ? 'done' : ''}" style="font-weight:600;font-size:0.94rem;">${t.title}</div>
              <div class="muted" style="font-size:0.78rem;">${t.meta}</div>
            </div>
          </div>
          <a href="${t.link}" class="btn btn-secondary btn-xs">শুরু করি</a>
        </div>
      `).join('');

      listEl.querySelectorAll('[data-toggle-task]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = P.state.tasks.find(x => x.id === btn.dataset.toggleTask);
          if (item) {
            item.done = !item.done;
            P.save();
            renderTasks();
          }
        });
      });
    };
    renderTasks();

    // KPIs
    const hist = P.state.examHistory || [];
    const avg = hist.length ? Math.round(hist.reduce((a, b) => a + b.percent, 0) / hist.length) : 0;
    document.getElementById('kpiBookmarks').textContent = `${P.toBnNum(P.state.bookmarks.length)}টি`;
    document.getElementById('kpiExamCount').textContent = `${P.toBnNum(hist.length)}টি`;
    document.getElementById('kpiAvgScore').textContent = `${P.toBnNum(avg)}%`;

    // Subjects grid
    const subjGrid = document.getElementById('dashSubjectsGrid');
    if (subjGrid) {
      subjGrid.innerHTML = D.subjects.map(s => `
        <a href="subjects.html?subject=${s.id}" class="panel panel-sm" style="box-shadow:none;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="pill">${s.shortName}</span>
            <span style="font-size:0.82rem;font-weight:700;color:var(--primary-600);">${P.toBnNum(s.progress)}%</span>
          </div>
          <h4 style="margin-top:10px;font-size:0.98rem;">${s.name}</h4>
          <div class="progress-track" style="margin-top:10px;">
            <div class="progress-fill" style="width:${s.progress}%;"></div>
          </div>
        </a>
      `).join('');
    }

    // Recent exam history
    const histBody = document.getElementById('dashExamHistoryBody');
    if (histBody) {
      histBody.innerHTML = hist.slice(0, 5).map(h => `
        <tr>
          <td><strong>${h.title}</strong></td>
          <td class="muted">${h.date}</td>
          <td><span class="pill ${h.percent >= 80 ? 'pill-success' : ''}">${P.toBnNum(h.score)}/${P.toBnNum(h.total)} (${P.toBnNum(h.percent)}%)</span></td>
          <td class="muted">${h.durationUsed}</td>
        </tr>
      `).join('');
    }

    // Active 3-4 person Study Groups widget
    const roomsEl = document.getElementById('dashGroupRoomsList');
    if (roomsEl) {
      roomsEl.innerHTML = (P.state.rooms || []).slice(0, 3).map(r => `
        <a href="discussion.html?room=${r.id}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--canvas);">
          <div style="min-width:0;">
            <div style="font-size:0.88rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.name}</div>
            <div class="muted" style="font-size:0.76rem;">${P.toBnNum(r.members.length)}/${P.toBnNum(r.maxMembers)} জন সদস্য</div>
          </div>
          <span class="online-dot"></span>
        </a>
      `).join('');
    }
  }

  // --------------------------------------------------------------------------
  // 2. SUBJECTS EXPLORER PAGE
  // --------------------------------------------------------------------------
  if (document.getElementById('subjectsExplorerContainer')) {
    P.initAppShell('subjects');
    const params = new URLSearchParams(window.location.search);
    let activeSubject = params.get('subject') || 'all';
    let searchQuery = params.get('q') || '';

    const tabsEl = document.getElementById('subjectTabs');
    const searchInput = document.getElementById('topicSearchInput');
    const container = document.getElementById('subjectsExplorerContainer');

    if (searchInput && searchQuery) searchInput.value = searchQuery;

    const renderTabs = () => {
      tabsEl.innerHTML = `
        <button type="button" class="tab-btn ${activeSubject === 'all' ? 'active' : ''}" data-subj="all">সব বিষয়</button>
        ${D.subjects.map(s => `
          <button type="button" class="tab-btn ${activeSubject === s.id ? 'active' : ''}" data-subj="${s.id}">${s.shortName}</button>
        `).join('')}
      `;
      tabsEl.querySelectorAll('[data-subj]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSubject = btn.dataset.subj;
          renderTabs();
          renderExplorer();
        });
      });
    };

    const renderExplorer = () => {
      const q = (searchQuery || '').toLowerCase();
      const filteredSubjects = D.subjects.filter(s => activeSubject === 'all' || s.id === activeSubject);

      const html = filteredSubjects.map(subj => {
        const chaptersHtml = subj.chapters.map(ch => {
          const matchingTopics = ch.topics.filter(tp =>
            !q ||
            tp.title.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q) ||
            subj.name.toLowerCase().includes(q)
          );
          if (!matchingTopics.length) return '';

          return `
            <div class="panel" style="margin-top:14px;">
              <div class="panel-header" style="margin-bottom:14px;">
                <div>
                  <span class="pill">${subj.shortName} · অধ্যায় ${ch.number}</span>
                  <h3 style="margin-top:8px;">${ch.title}</h3>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                  <span class="muted" style="font-size:0.84rem;">⏱ ${ch.duration}</span>
                  <a href="exam.html?subject=${subj.id}" class="btn btn-soft btn-xs">অধ্যায় MCQ</a>
                </div>
              </div>
              <div class="task-list">
                ${matchingTopics.map(tp => {
                  const isBookmarked = P.state.bookmarks.includes(tp.id);
                  return `
                    <div class="task-row">
                      <div>
                        <a href="lesson.html?topic=${tp.id}" style="font-weight:700;font-size:0.96rem;">${tp.title}</a>
                        <div class="muted" style="font-size:0.82rem;margin-top:3px;">
                          ⏱ ${tp.duration} · 📄 Text ও PDF নোট · ⚡ ওয়ান শট
                        </div>
                      </div>
                      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                        <button type="button" class="btn btn-secondary btn-xs" data-bm-topic="${tp.id}">
                          ${isBookmarked ? '🔖 সংরক্ষিত' : 'বুকমার্ক'}
                        </button>
                        <a href="lesson.html?topic=${tp.id}" class="btn btn-primary btn-xs">পাঠ খুলুন →</a>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('');

        if (!chaptersHtml.trim()) return '';
        return `
          <section>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <h2>${subj.name}</h2>
                <p class="muted" style="font-size:0.9rem;">${subj.tagline}</p>
              </div>
              <span class="pill pill-success">${P.toBnNum(subj.progress)}% সম্পন্ন</span>
            </div>
            ${chaptersHtml}
          </section>
        `;
      }).join('');

      container.innerHTML = html || `
        <div class="empty-state">
          <h3>কোনো পাঠ পাওয়া যায়নি</h3>
          <p>অন্য শব্দ দিয়ে খুঁজে দেখুন বা সব বিষয় নির্বাচন করুন।</p>
        </div>
      `;

      container.querySelectorAll('[data-bm-topic]').forEach(btn => {
        btn.addEventListener('click', () => {
          P.toggleBookmark(btn.dataset.bmTopic);
          renderExplorer();
        });
      });
    };

    if (searchInput) {
      searchInput.addEventListener('input', e => {
        searchQuery = e.target.value;
        renderExplorer();
      });
    }

    renderTabs();
    renderExplorer();
  }

  // --------------------------------------------------------------------------
  // 3. FOCUS LESSON READER PAGE
  // --------------------------------------------------------------------------
  if (document.getElementById('lessonArticle')) {
    const params = new URLSearchParams(window.location.search);
    const topicId = params.get('topic') || 'ict-binary';
    const allTopics = findAllTopics();
    const current = allTopics.find(x => x.topic.id === topicId) || allTopics[0];
    const { subject, chapter, topic } = current;

    document.getElementById('lessonSubjectTag').textContent = `${subject.classLevel} · ${subject.shortName}`;
    document.getElementById('lessonChapterTitle').textContent = `অধ্যায় ${chapter.number}: ${chapter.title}`;
    document.getElementById('lessonDurationBadge').textContent = `⏱ ${topic.duration}`;
    document.getElementById('lessonTitle').textContent = topic.title;
    document.getElementById('lessonSummary').textContent = topic.summary;

    // Outline list
    const outlineEl = document.getElementById('lessonOutlineList');
    outlineEl.innerHTML = chapter.topics.map((tp, idx) => `
      <a href="lesson.html?topic=${tp.id}" class="outline-item ${tp.id === topic.id ? 'active' : ''}">
        <span>০${P.toBnNum(idx + 1)}</span>
        <span>${tp.title}</span>
      </a>
    `).join('');

    // Text pane
    document.getElementById('lessonTextPane').innerHTML = `
      ${topic.body.map(p => `<p style="margin-bottom:14px;">${p}</p>`).join('')}
      <div class="callout-box"><strong>গুরুত্বপূর্ণ নোট:</strong> ${topic.callout}</div>
      <div class="formula-box"><strong>মূল সূত্র / নিয়ম:</strong><div style="margin-top:6px;font-family:monospace;font-size:0.95rem;">${topic.formula}</div></div>
      <h3 style="margin:22px 0 12px;">সমাধানকৃত উদাহরণ (Worked Examples)</h3>
      ${topic.examples.map((ex, i) => `
        <div class="panel panel-sm" style="margin-bottom:12px;background:var(--canvas);box-shadow:none;">
          <div style="font-weight:700;">উদাহরণ ${P.toBnNum(i + 1)}: ${ex.q}</div>
          <div class="muted" style="margin-top:6px;"><strong>সমাধান:</strong> ${ex.a}</div>
        </div>
      `).join('')}
    `;

    // PDF pane
    document.getElementById('lessonPdfPane').innerHTML = `
      <div class="pdf-viewer-frame">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <strong>📄 ${topic.pdfName}</strong>
            <div class="muted" style="font-size:0.8rem;">প্রস্তুতি অফিশিয়াল লেকচার শিট · প্রিন্ট-ফ্রেন্ডলি</div>
          </div>
          <button type="button" class="btn btn-primary btn-xs" id="printPdfSheetBtn">🖨 প্রিন্ট / PDF সেভ</button>
        </div>
        <div class="pdf-sheet">
          <div style="display:flex;justify-content:space-between;border-bottom:2px solid #0ea5e9;padding-bottom:10px;margin-bottom:16px;">
            <strong>প্রস্তুতি (Prostuti) — লেকচার শিট</strong>
            <span>${subject.classLevel} · ${subject.shortName}</span>
          </div>
          <h2 style="color:#0f172a;">${topic.title}</h2>
          <p style="margin-top:10px;color:#334155;">${topic.summary}</p>
          <p style="margin-top:10px;color:#334155;">${topic.body[0]}</p>
          <div style="margin-top:14px;padding:12px;background:#f0f9ff;border-left:4px solid #0284c7;color:#0f172a;">
            <strong>সূত্র:</strong> ${topic.formula}
          </div>
          <ul style="margin-top:14px;color:#334155;">
            ${topic.oneShotPoints.map(pt => `<li style="margin-bottom:6px;">${pt}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    document.getElementById('printPdfSheetBtn')?.addEventListener('click', () => window.print());

    // One Shot pane
    document.getElementById('lessonOneShotPane').innerHTML = `
      <div class="panel panel-sm" style="background:var(--mission-bg);border-color:var(--mission-border);">
        <h3>⚡ ওয়ান শট রিভিশন পয়েন্টস</h3>
        <ul class="check-list" style="margin-top:14px;margin-bottom:0;">
          ${topic.oneShotPoints.map(pt => `<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>${pt}</span></li>`).join('')}
        </ul>
      </div>
    `;

    // Mode tabs
    document.querySelectorAll('[data-lesson-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-lesson-view]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.lessonView;
        document.getElementById('lessonTextPane').style.display = mode === 'text' ? 'block' : 'none';
        document.getElementById('lessonPdfPane').style.display = mode === 'pdf' ? 'block' : 'none';
        document.getElementById('lessonOneShotPane').style.display = mode === 'oneshot' ? 'block' : 'none';
      });
    });

    // Font size controls
    let fontSize = 16;
    const article = document.getElementById('lessonArticle');
    document.getElementById('fontIncreaseBtn').addEventListener('click', () => {
      fontSize = Math.min(21, fontSize + 1);
      article.style.fontSize = fontSize + 'px';
    });
    document.getElementById('fontDecreaseBtn').addEventListener('click', () => {
      fontSize = Math.max(14, fontSize - 1);
      article.style.fontSize = fontSize + 'px';
    });

    // Bookmark toggle
    const bmBtn = document.getElementById('lessonBookmarkBtn');
    const syncBm = () => {
      const saved = P.state.bookmarks.includes(topic.id);
      bmBtn.textContent = saved ? '🔖 বুকমার্ক করা আছে' : '🔖 বুকমার্ক করুন';
    };
    syncBm();
    bmBtn.addEventListener('click', () => {
      P.toggleBookmark(topic.id);
      syncBm();
    });

    // Quick Check MCQ
    const qc = topic.quickCheck;
    document.getElementById('quickCheckQuestion').textContent = qc.question;
    const qcOpts = document.getElementById('quickCheckOptions');
    const qcFeed = document.getElementById('quickCheckFeedback');
    const letters = ['ক', 'খ', 'গ', 'ঘ'];
    qcOpts.innerHTML = qc.options.map((opt, idx) => `
      <button type="button" class="mcq-option" data-qc-opt="${idx}">
        <span class="mcq-letter">${letters[idx]}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    qcOpts.querySelectorAll('[data-qc-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.qcOpt);
        qcOpts.querySelectorAll('[data-qc-opt]').forEach((b, i) => {
          b.classList.remove('correct', 'wrong');
          if (i === qc.correct) b.classList.add('correct');
          else if (i === picked) b.classList.add('wrong');
        });
        qcFeed.innerHTML = picked === qc.correct
          ? `<span style="color:var(--success);font-weight:700;">✓ সঠিক উত্তর!</span> ${qc.explanation}`
          : `<span style="color:var(--danger);font-weight:700;">✕ ভুল হয়েছে।</span> ${qc.explanation}`;
      });
    });

    // Personal Notes
    const noteEl = document.getElementById('lessonPersonalNote');
    noteEl.value = (P.state.notes && P.state.notes[topic.id]) || '';
    document.getElementById('saveLessonNoteBtn').addEventListener('click', () => {
      if (!P.state.notes) P.state.notes = {};
      P.state.notes[topic.id] = noteEl.value.trim();
      P.save();
      P.showToast('আপনার ব্যক্তিগত নোট সংরক্ষণ করা হয়েছে!', 'success');
    });
  }

  // --------------------------------------------------------------------------
  // 4. BOOKMARKS PAGE
  // --------------------------------------------------------------------------
  if (document.getElementById('bookmarksListContainer')) {
    P.initAppShell('bookmarks');
    const container = document.getElementById('bookmarksListContainer');
    const allTopics = findAllTopics();

    const renderBookmarks = () => {
      const saved = P.state.bookmarks || [];
      if (!saved.length) {
        container.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3>এখনো কোনো পাঠ বুকমার্ক করা হয়নি</h3>
            <p>পাঠ পড়ার সময় ‘বুকমার্ক করুন’ বাটনে ক্লিক করলে এখানে জমা থাকবে।</p>
            <a href="subjects.html" class="btn btn-primary btn-sm" style="margin-top:14px;">পাঠ এক্সপ্লোর করুন</a>
          </div>
        `;
        return;
      }

      container.innerHTML = saved.map(id => {
        const found = allTopics.find(x => x.topic.id === id);
        if (!found) return '';
        const note = (P.state.notes && P.state.notes[id]) || '';
        return `
          <article class="panel panel-sm" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="pill">${found.subject.shortName} · অধ্যায় ${found.chapter.number}</span>
                <button type="button" class="btn btn-ghost btn-xs" data-remove-bm="${id}">সরান ✕</button>
              </div>
              <h3 style="margin-top:10px;font-size:1.05rem;">${found.topic.title}</h3>
              <p class="muted" style="font-size:0.86rem;margin-top:6px;">${found.topic.summary}</p>
              ${note ? `<div class="callout-box" style="padding:10px 12px;margin:12px 0 0;font-size:0.83rem;"><strong>আমার নোট:</strong> ${note}</div>` : ''}
            </div>
            <div style="display:flex;gap:8px;">
              <a href="lesson.html?topic=${id}" class="btn btn-primary btn-xs" style="flex:1;">পাঠ পড়ুন</a>
              <a href="exam.html?subject=${found.subject.id}" class="btn btn-soft btn-xs" style="flex:1;">MCQ দিন</a>
            </div>
          </article>
        `;
      }).join('');

      container.querySelectorAll('[data-remove-bm]').forEach(btn => {
        btn.addEventListener('click', () => {
          P.toggleBookmark(btn.dataset.removeBm);
          renderBookmarks();
        });
      });
    };

    renderBookmarks();
  }
});
