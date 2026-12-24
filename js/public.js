/* ==========================================================================
   Prostuti — Public Website, Pricing, Books, Login, Onboarding & Contact Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const P = window.PROSTUTI;
  if (!P) return;

  // 1. Landing Page Hero Class Selector Pills
  const classPills = document.querySelectorAll('[data-class-pill]');
  const classNote = document.getElementById('heroClassNote');
  const classNotesMap = {
    'ক্লাস ৮': 'ক্লাস ৮ গণিত, বিজ্ঞান ও ইংরেজির অধ্যায়ভিত্তিক পাঠ ও MCQ প্রস্তুতি।',
    'SSC': 'SSC বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষার বোর্ড-ভিত্তিক অনুশীলন ও মডেল টেস্ট।',
    'HSC': 'HSC বাংলা, ইংরেজি, ICT ও পদার্থবিজ্ঞান দিয়ে এখনই ডেমো শুরু করুন।',
    'অনার্স / ভর্তি': 'বিশ্ববিদ্যালয় ভর্তি ও অনার্স প্রস্তুতির সময়বদ্ধ MCQ ও গ্রুপ ডিসকাশন।'
  };
  classPills.forEach(btn => {
    btn.addEventListener('click', () => {
      classPills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const level = btn.dataset.classPill;
      if (classNote) classNote.textContent = classNotesMap[level] || '';
    });
  });

  // 2. Landing Page Interactive Group Discussion Preview Switcher
  const switchPreviewBtn = document.getElementById('switchChatSampleBtn');
  const previewContainer = document.getElementById('landingChatPreviewBody');
  if (switchPreviewBtn && previewContainer) {
    const samples = [
      `
        <div class="preview-bubble other">
          <div style="font-size:0.78rem;font-weight:700;color:var(--primary-600);margin-bottom:3px;">তানভীর · ICT গ্রুপ</div>
          বাইনারিতে (10)₂ মানে কি দশ? নাকি দুই? 🤔
        </div>
        <div class="preview-bubble me">
          <div style="font-size:0.78rem;font-weight:700;color:var(--primary-600);margin-bottom:3px;">সাদিয়া · উত্তর ও ছবি শেয়ার করেছে</div>
          না! বাইনারি ভিত্তি ২, তাই (10)₂ = 1×2¹ + 0×2⁰ = <strong>২</strong>। নিচে আমার নোটের ছবিটা দিয়ে দিলাম 📎 <em>Binary_Note.png</em>
        </div>
        <div class="preview-bubble other">
          <div style="font-size:0.78rem;font-weight:700;color:var(--accent-green);margin-bottom:3px;">রাফি · ভিডিও ক্লিপ পাঠিয়েছে</div>
          আমি ২-এর পরিপূরকের ১ মিনিটের শর্ট ভিডিও ব্যাখ্যা আপলোড করলাম 🎬 <em>2s_Complement_Demo.mp4</em>
        </div>
      `,
      `
        <div class="preview-bubble other">
          <div style="font-size:0.78rem;font-weight:700;color:var(--accent-pink);margin-bottom:3px;">নুসরাত · বাংলা ১ম পত্র</div>
          ‘অপরিচিতা’ গল্পে অনুপমের মামা কী নিয়ে বিয়ের আসরে বসেন?
        </div>
        <div class="preview-bubble me">
          <div style="font-size:0.78rem;font-weight:700;color:var(--primary-600);margin-bottom:3px;">ব্রুস · MCQ পোল শেয়ার করেছে</div>
          স্যাকরা (গহনা যাচাইকারী) নিয়ে! চলো আমরা ৪ জন মিলে ১০ নম্বরের মডেল টেস্টটা একসাথে দিই।
        </div>
        <div class="preview-bubble other">
          <div style="font-size:0.78rem;font-weight:700;color:var(--accent-purple);margin-bottom:3px;">মাহিন · PDF নোট</div>
          আমার ওয়ান শট PDF শিটটা আপলোড করে দিলাম 📄 <em>Oporichita_Summary.pdf</em>
        </div>
      `
    ];
    let idx = 0;
    switchPreviewBtn.addEventListener('click', () => {
      idx = (idx + 1) % samples.length;
      previewContainer.innerHTML = samples[idx];
    });
  }

  // 3. Pricing Page Monthly / Annual Toggle & bKash/Nagad Modal
  const billingBtns = document.querySelectorAll('[data-billing-cycle]');
  billingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      billingBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cycle = btn.dataset.billingCycle;
      document.querySelectorAll('[data-price-monthly]').forEach(el => {
        el.textContent = cycle === 'annual' ? el.dataset.priceAnnual : el.dataset.priceMonthly;
      });
      document.querySelectorAll('[data-period-label]').forEach(el => {
        el.textContent = cycle === 'annual' ? '/ বছর (২ মাস ফ্রি)' : '/ মাস';
      });
    });
  });

  const planModal = document.getElementById('planPaymentModal');
  const selectedPlanLabel = document.getElementById('selectedPlanLabel');
  const planPaymentForm = document.getElementById('planPaymentForm');
  document.querySelectorAll('[data-select-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (selectedPlanLabel) selectedPlanLabel.value = btn.dataset.selectPlan;
      if (planModal) planModal.classList.add('open');
    });
  });

  if (planPaymentForm) {
    planPaymentForm.addEventListener('submit', e => {
      e.preventDefault();
      const plan = document.getElementById('selectedPlanLabel').value;
      const method = document.getElementById('payMethod').value;
      const phone = document.getElementById('payPhone').value.trim();
      const trxId = document.getElementById('payTrxId').value.trim().toUpperCase();
      if (!phone || !trxId) {
        P.showToast('সঠিক মোবাইল নম্বর ও TrxID প্রদান করুন।', 'error');
        return;
      }
      const req = {
        id: 'REQ-' + Math.floor(600 + Math.random() * 399),
        studentName: P.state.user.name,
        email: P.state.user.email,
        plan,
        method,
        phone,
        trxId,
        amount: plan.includes('Premium') ? '৳২৯৯' : '৳১৯৯',
        status: 'Pending',
        date: '২২ ডিসেম্বর ২০২৬'
      };
      P.state.planRequests.unshift(req);
      P.save();
      planPaymentForm.reset();
      if (planModal) planModal.classList.remove('open');
      P.showToast('আপনার bKash/Nagad ভেরিফিকেশন রিকোয়েস্ট জমা হয়েছে! অ্যাডমিন প্যানেলে যাচাই করা যাবে।', 'success');
    });
  }

  // Modal Close buttons
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.classList.remove('open');
    });
  });

  // 4. Books Page Filter & Preview Modal
  const booksContainer = document.getElementById('booksGridContainer');
  if (booksContainer && window.PROSTUTI_DATA) {
    let activeClassFilter = 'all';
    const renderBooks = () => {
      const books = window.PROSTUTI_DATA.oneShotBooks.filter(b =>
        activeClassFilter === 'all' || b.classLevel === activeClassFilter
      );
      booksContainer.innerHTML = books.map(book => `
        <article class="book-showcase-card" style="text-align:left;">
          <div class="book-cover ${book.coverClass} book-cover-small" style="margin: 0 auto 8px;">
            <div class="book-top"><span>প্রস্তুতি</span><span>${book.classLevel}</span></div>
            <div class="book-mid">
              <h3>${book.title}</h3>
              <p>${book.subtitle}</p>
            </div>
            <div class="book-bottom">${book.chaptersCount}</div>
          </div>
          <div>
            <span class="pill">${book.classLevel} · ${book.pages}</span>
            <h3 style="margin-top:10px;">${book.title}</h3>
            <p class="muted" style="font-size:0.88rem;margin-top:6px;">${book.tag}</p>
          </div>
          <div style="display:flex;gap:10px;margin-top:auto;">
            <button type="button" class="btn btn-soft btn-sm" style="flex:1;" data-preview-book="${book.id}">PDF প্রিভিউ</button>
            <a href="subjects.html?subject=${book.subject}" class="btn btn-primary btn-sm" style="flex:1;">পাঠ পড়ুন</a>
          </div>
        </article>
      `).join('');

      booksContainer.querySelectorAll('[data-preview-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          const b = window.PROSTUTI_DATA.oneShotBooks.find(x => x.id === btn.dataset.previewBook);
          const modal = document.getElementById('bookPreviewModal');
          if (b && modal) {
            document.getElementById('bookPreviewTitle').textContent = `${b.title} — ${b.subtitle}`;
            document.getElementById('bookPreviewMeta').textContent = `${b.classLevel} · ${b.pages} · ${b.chaptersCount}`;
            document.getElementById('bookPreviewExcerpt').textContent = b.previewExcerpt;
            modal.classList.add('open');
          }
        });
      });
    };

    document.querySelectorAll('[data-book-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-book-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeClassFilter = btn.dataset.bookFilter;
        renderBooks();
      });
    });

    renderBooks();
  }

  // 5. Login / Register Page
  const authForm = document.getElementById('authForm');
  const googleAuthBtn = document.getElementById('googleAuthBtn');
  const demoAuthBtn = document.getElementById('demoAuthBtn');
  const authTabs = document.querySelectorAll('[data-auth-mode]');
  let authMode = 'login';

  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      authMode = tab.dataset.authMode;
      const nameGroup = document.getElementById('registerNameGroup');
      const submitBtn = document.getElementById('authSubmitBtn');
      if (nameGroup) nameGroup.style.display = authMode === 'register' ? 'flex' : 'none';
      if (submitBtn) submitBtn.textContent = authMode === 'register' ? 'অ্যাকাউন্ট তৈরি করুন' : 'ইমেইল দিয়ে লগ ইন করুন';
    });
  });

  if (authForm) {
    authForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('authEmail').value.trim();
      const nameInput = document.getElementById('authName')?.value.trim();
      if (!email) {
        P.showToast('ইমেইল ঠিকানা লিখুন।', 'error');
        return;
      }
      P.state.user.email = email;
      if (authMode === 'register' && nameInput) {
        P.state.user.name = nameInput;
      }
      P.state.user.loggedIn = true;
      P.save();
      P.showToast('সফলভাবে লগ ইন হয়েছে! এগিয়ে যাওয়া হচ্ছে...', 'success');
      setTimeout(() => {
        window.location.href = authMode === 'register' ? 'onboarding.html' : 'dashboard.html';
      }, 650);
    });
  }

  if (googleAuthBtn) {
    googleAuthBtn.addEventListener('click', () => {
      P.state.user.loggedIn = true;
      P.save();
      P.showToast('Google অ্যাকাউন্ট দিয়ে সাইন ইন সফল হয়েছে!', 'success');
      setTimeout(() => (window.location.href = 'onboarding.html'), 600);
    });
  }

  if (demoAuthBtn) {
    demoAuthBtn.addEventListener('click', () => {
      P.state.user.loggedIn = true;
      P.save();
      window.location.href = 'dashboard.html';
    });
  }

  // 6. Onboarding 4-Step Wizard
  const onboardingWizard = document.getElementById('onboardingWizard');
  if (onboardingWizard) {
    let step = 1;
    const totalSteps = 4;
    const draft = {
      name: P.state.user.name || 'ব্রুস ওয়েন',
      classLevel: P.state.user.classLevel || 'HSC',
      board: P.state.user.board || 'ঢাকা বোর্ড',
      group: P.state.user.group || 'বিজ্ঞান'
    };

    const renderStep = () => {
      const pct = Math.round((step / totalSteps) * 100);
      document.getElementById('obStepLabel').textContent = `ধাপ ${P.toBnNum(step)} / ${P.toBnNum(totalSteps)}`;
      document.getElementById('obPctLabel').textContent = `${P.toBnNum(pct)}%`;
      document.getElementById('obProgressFill').style.width = `${pct}%`;

      const body = document.getElementById('obStepBody');
      if (step === 1) {
        body.innerHTML = `
          <h2 style="margin-top:8px;">আপনাকে কী নামে ডাকব?</h2>
          <p class="muted" style="margin-top:6px;">আপনার ড্যাশবোর্ড এবং গ্রুপ ডিসকাশনে এই নামটি দেখা যাবে।</p>
          <div class="form-group" style="margin-top:20px;">
            <label class="form-label" for="obNameInput">শিক্ষার্থীর পূর্ণ নাম</label>
            <input class="input" id="obNameInput" value="${draft.name}" placeholder="যেমন: ব্রুস ওয়েন" />
          </div>
        `;
      } else if (step === 2) {
        const classes = ['ক্লাস ৮', 'SSC', 'HSC', 'অনার্স / ভর্তি'];
        body.innerHTML = `
          <h2 style="margin-top:8px;">আপনি কোন শ্রেণিতে পড়ছেন?</h2>
          <p class="muted" style="margin-top:6px;">আপনার শ্রেণি অনুযায়ী পাঠ্যসূচি ও মডেল টেস্ট সাজানো হবে।</p>
          <div class="option-grid">
            ${classes.map(c => `
              <button type="button" class="option-tile ${draft.classLevel === c ? 'selected' : ''}" data-ob-pick="classLevel" data-val="${c}">
                <strong>${c}</strong>
                <div class="muted" style="font-size:0.82rem;margin-top:4px;">অধ্যায়ভিত্তিক পাঠ ও MCQ</div>
              </button>
            `).join('')}
          </div>
        `;
      } else if (step === 3) {
        const boards = ['ঢাকা বোর্ড', 'রাজশাহী বোর্ড', 'চট্টগ্রাম বোর্ড', 'কুমিল্লা বোর্ড', 'সিলেট বোর্ড', 'যশোর বোর্ড'];
        body.innerHTML = `
          <h2 style="margin-top:8px;">আপনার শিক্ষা বোর্ড নির্বাচন করুন</h2>
          <p class="muted" style="margin-top:6px;">বিগত বোর্ড প্রশ্ন ও সাজেশন ফিল্টার করতে এটি সাহায্য করবে।</p>
          <div class="option-grid">
            ${boards.map(b => `
              <button type="button" class="option-tile ${draft.board === b ? 'selected' : ''}" data-ob-pick="board" data-val="${b}">
                <strong>${b}</strong>
              </button>
            `).join('')}
          </div>
        `;
      } else {
        const groups = ['বিজ্ঞান', 'মানবিক', 'ব্যবসায় শিক্ষা', 'সাধারণ'];
        body.innerHTML = `
          <h2 style="margin-top:8px;">আপনার বিভাগ (Group) কোনটি?</h2>
          <p class="muted" style="margin-top:6px;">সঠিক বিষয় ও ৩–৪ জনের স্টাডি গ্রুপ সাজানোর জন্য বিভাগ বেছে নিন।</p>
          <div class="option-grid">
            ${groups.map(g => `
              <button type="button" class="option-tile ${draft.group === g ? 'selected' : ''}" data-ob-pick="group" data-val="${g}">
                <strong>${g}</strong>
                <div class="muted" style="font-size:0.82rem;margin-top:4px;">সংশ্লিষ্ট বিষয় ও স্টাডি রুম</div>
              </button>
            `).join('')}
          </div>
        `;
      }

      body.querySelectorAll('[data-ob-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          draft[btn.dataset.obPick] = btn.dataset.val;
          renderStep();
        });
      });

      document.getElementById('obPrevBtn').style.visibility = step === 1 ? 'hidden' : 'visible';
      document.getElementById('obNextBtn').textContent = step === totalSteps ? 'ড্যাশবোর্ডে প্রবেশ করুন →' : 'পরের ধাপ →';
    };

    document.getElementById('obPrevBtn').addEventListener('click', () => {
      if (step > 1) {
        step--;
        renderStep();
      }
    });

    document.getElementById('obNextBtn').addEventListener('click', () => {
      if (step === 1) {
        const val = document.getElementById('obNameInput')?.value.trim();
        if (val) draft.name = val;
      }
      if (step < totalSteps) {
        step++;
        renderStep();
      } else {
        Object.assign(P.state.user, draft);
        P.save();
        P.showToast('আপনার প্রোফাইল ও পড়ার পরিকল্পনা প্রস্তুত হয়েছে!', 'success');
        setTimeout(() => (window.location.href = 'dashboard.html'), 600);
      }
    });

    renderStep();
  }

  // 7. Contact Support Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      contactForm.reset();
      P.showToast('আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব!', 'success');
    });
  }
});
