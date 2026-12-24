/* ==========================================================================
   Prostuti — Shared LocalStorage State & Global UI Helpers
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'prostuti_mvp_state_v1';

  const defaultState = {
    theme: 'light',
    user: {
      name: 'ব্রুস ওয়েন',
      email: 'bruce@student.edu.bd',
      classLevel: 'HSC',
      board: 'ঢাকা বোর্ড',
      group: 'বিজ্ঞান',
      plan: 'Standard',
      streak: 5,
      loggedIn: true
    },
    bookmarks: ['ict-binary', 'bn-oporichita'],
    notes: {
      'ict-binary': 'দশমিক থেকে বাইনারি করতে ২ দিয়ে ভাগ করে নিচ থেকে উপরে লিখতে হয়।'
    },
    tasks: null,
    examHistory: null,
    customQuestions: [],
    rooms: null,
    adminStudents: null,
    adminExams: null,
    planRequests: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return seedDefaults(structuredClone(defaultState));
      const parsed = JSON.parse(raw);
      return seedDefaults({ ...defaultState, ...parsed, user: { ...defaultState.user, ...(parsed.user || {}) } });
    } catch (e) {
      return seedDefaults(structuredClone(defaultState));
    }
  }

  function seedDefaults(st) {
    const D = window.PROSTUTI_DATA || {};
    if (!st.tasks && D.initialTasks) st.tasks = structuredClone(D.initialTasks);
    if (!st.examHistory && D.initialExamHistory) st.examHistory = structuredClone(D.initialExamHistory);
    if (!st.rooms && D.initialRooms) st.rooms = structuredClone(D.initialRooms);
    if (!st.adminStudents && D.adminStudents) st.adminStudents = structuredClone(D.adminStudents);
    if (!st.adminExams && D.adminExams) st.adminExams = structuredClone(D.adminExams);
    if (!st.planRequests && D.planRequests) st.planRequests = structuredClone(D.planRequests);
    return st;
  }

  function saveState(st) {
    try {
      // Avoid exceeding localStorage quota with giant base64 videos
      const safe = structuredClone(st);
      if (safe.rooms) {
        safe.rooms.forEach(room => {
          room.messages = room.messages.map(m => {
            if (m.mediaUrl && m.mediaUrl.startsWith('blob:')) {
              return { ...m, mediaExpiredNote: true };
            }
            return m;
          });
        });
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    } catch (e) {
      console.warn('Could not persist full state to localStorage:', e);
    }
  }

  const state = loadState();

  // Apply saved theme immediately
  if (state.theme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    saveState(state);
    updateThemeButtons();
    if (window.PROSTUTI_I18N) {
      window.PROSTUTI_I18N.injectToggles();
      window.PROSTUTI_I18N.apply();
    }
  }

  function updateThemeButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন');
      btn.innerHTML = state.theme === 'dark'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }

  function toBnNum(val) {
    const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(val).replace(/\d/g, d => map[Number(d)]);
  }

  function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = (window.PROSTUTI_I18N && typeof window.PROSTUTI_I18N.t === 'function')
      ? window.PROSTUTI_I18N.t(message)
      : message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function getAllQuestions() {
    const base = (window.PROSTUTI_DATA && window.PROSTUTI_DATA.questions) ? window.PROSTUTI_DATA.questions : [];
    return [...base, ...(state.customQuestions || [])];
  }

  function toggleBookmark(topicId) {
    const idx = state.bookmarks.indexOf(topicId);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      saveState(state);
      showToast('বুকমার্ক তালিকা থেকে সরানো হয়েছে।', 'info');
      return false;
    } else {
      state.bookmarks.push(topicId);
      saveState(state);
      showToast('পাঠটি বুকমার্কে সংরক্ষণ করা হয়েছে!', 'success');
      return true;
    }
  }

  // Hydrate App Shell (Sidebar + Topbar) on student app pages
  function initAppShell(activeKey) {
    const sidebar = document.getElementById('app-sidebar');
    const topbar = document.getElementById('app-topbar');
    const u = state.user;
    const initials = (u.name || 'শ').trim().slice(0, 1);
    const totalRooms = (state.rooms || []).length;

    if (sidebar) {
      sidebar.innerHTML = `
        <a href="index.html" class="brand" style="padding: 4px 6px 12px;">
          <span class="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          </span>
          <span class="brand-text">
            <span class="brand-name">প্রস্তুতি</span>
            <span class="brand-sub">শিখি। বুঝি। এগিয়ে যাই।</span>
          </span>
        </a>

        <div class="sidebar-section-label">প্রধান নেভিগেশন</div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" class="nav-item ${activeKey === 'dashboard' ? 'active' : ''}">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              আমার ড্যাশবোর্ড
            </span>
          </a>
          <a href="subjects.html" class="nav-item ${activeKey === 'subjects' ? 'active' : ''}">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              আমার বিষয় ও পাঠ
            </span>
          </a>
          <a href="exam.html" class="nav-item ${activeKey === 'exam' ? 'active' : ''}">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              পরীক্ষা ও MCQ
            </span>
          </a>
          <a href="discussion.html" class="nav-item ${activeKey === 'discussion' ? 'active' : ''}">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              গ্রুপ ডিসকাশন
            </span>
            <span class="nav-badge">${toBnNum(totalRooms)} রুম</span>
          </a>
          <a href="bookmarks.html" class="nav-item ${activeKey === 'bookmarks' ? 'active' : ''}">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              বুকমার্ক ও নোটস
            </span>
            <span class="nav-badge">${toBnNum(state.bookmarks.length)}</span>
          </a>
        </nav>

        <div class="sidebar-section-label">আরও রিসোর্স</div>
        <nav class="sidebar-nav">
          <a href="books.html" class="nav-item">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              ওয়ান শট বই (PDF)
            </span>
          </a>
          <a href="onboarding.html" class="nav-item">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              ক্লাস ও বোর্ড পরিবর্তন
            </span>
          </a>
          <a href="admin.html" class="nav-item">
            <span class="nav-item-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              অ্যাডমিন প্যানেল
            </span>
            <span class="nav-badge">Admin</span>
          </a>
        </nav>

        <div class="sidebar-upgrade">
          <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 4px;">সম্ভাবনা হোক সীমাহীন</div>
          <p class="muted" style="font-size: 0.78rem; margin-bottom: 10px;">আনলিমিটেড মডেল টেস্ট ও ওয়ান শট PDF আনলক করুন।</p>
          <a href="pricing.html" class="btn btn-primary btn-xs" style="width: 100%;">প্ল্যানগুলো দেখুন</a>
        </div>

        <a href="onboarding.html" class="sidebar-account">
          <span class="avatar avatar-sm">${initials}</span>
          <div style="min-width: 0;">
            <div style="font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${u.name}</div>
            <div class="muted" style="font-size: 0.74rem;">${u.classLevel} · ${u.group}</div>
          </div>
        </a>
      `;
    }

    if (topbar) {
      topbar.innerHTML = `
        <div class="topbar-left">
          <button type="button" class="btn-icon sidebar-toggle-btn" id="sidebarToggleBtn" aria-label="মেনু খুলুন">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <div class="topbar-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="globalSearchInput" placeholder="টপিক, অধ্যায় বা পরীক্ষা খুঁজুন..." />
          </div>
        </div>
        <div class="topbar-right">
          <span class="pill">🎓 ${u.classLevel} · ${u.group}</span>
          <button type="button" class="btn-icon" data-theme-toggle aria-label="থিম পরিবর্তন"></button>
          <a href="discussion.html" class="btn-icon" title="গ্রুপ ডিসকাশন">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </a>
          <a href="login.html" class="avatar avatar-sm" title="${u.name} (${u.plan})">${initials}</a>
        </div>
      `;
    }

    // Mobile sidebar drawer wiring
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    if (toggleBtn && sidebar && backdrop) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('open');
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('open');
        backdrop.classList.remove('open');
      });
    }

    // Quick search enter -> subjects page
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) {
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && searchInput.value.trim()) {
          window.location.href = `subjects.html?q=${encodeURIComponent(searchInput.value.trim())}`;
        }
      });
    }

    updateThemeButtons();
    if (window.PROSTUTI_I18N) {
      window.PROSTUTI_I18N.injectToggles();
      window.PROSTUTI_I18N.apply();
    }
  }

  // Global bindings on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', e => {
      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) toggleTheme();
    });

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobilePublicNav');
    if (mobileMenuBtn && mobileNav) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
      });
    }

    updateThemeButtons();
    if (window.PROSTUTI_I18N) {
      window.PROSTUTI_I18N.injectToggles();
      window.PROSTUTI_I18N.apply();
    }
  });

  window.PROSTUTI = {
    state,
    save: () => saveState(state),
    toggleTheme,
    toBnNum,
    showToast,
    getAllQuestions,
    toggleBookmark,
    initAppShell
  };
})();
