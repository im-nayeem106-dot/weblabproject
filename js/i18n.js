/* ==========================================================================
   Prostuti — Dual Language Engine (English Default ON | Bangla Toggle)
   Saves preference in localStorage ('prostuti_lang') and keeps original
   Bengali text safely in WeakMaps for instant, lossless EN ↔ BN switching.
   ========================================================================== */

(function () {
  const LANG_KEY = 'prostuti_lang';

  function getStoredLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'bn' || saved === 'en') return saved;
    } catch (e) {}
    // Default ON: English
    return 'en';
  }

  let currentLang = getStoredLang();
  document.documentElement.lang = currentLang;
  document.documentElement.dataset.lang = currentLang;

  // Digit conversion helpers
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  function bnToEnDigits(str) {
    return String(str).replace(/[০-৯]/g, d => String(BN_DIGITS.indexOf(d)));
  }
  function enToBnDigits(str) {
    return String(str).replace(/\d/g, d => BN_DIGITS[Number(d)]);
  }

  // Exact string dictionary: Bengali -> Crisp Natural English
  const EXACT = {
    // Brand & Global Header / Footer
    'প্রস্তুতি': 'Prostuti',
    'শিখি। বুঝি। এগিয়ে যাই।': 'Learn. Understand. Move Ahead.',
    'আপনার নিজের প্রস্তুতি': 'Your Personal Prep',
    'হোম': 'Home',
    'আমাদের গল্প': 'Our Story',
    'আমাদের বিষয়': 'Subjects',
    'কীভাবে শিখবেন': 'How It Works',
    'গ্রুপ ডিসকাশন': 'Group Study',
    'গ্রুপ ডিসকাশন (৩–৪ জন)': 'Group Study (3–4)',
    'ওয়ান শট বই': 'One-Shot Books',
    'ওয়ান শট বই (PDF)': 'One-Shot Books (PDF)',
    'প্ল্যানসমূহ': 'Pricing',
    'যোগাযোগ': 'Contact',
    'লগ ইন': 'Log In',
    'ফ্রি শুরু করুন': 'Start Free',
    'ড্যাশবোর্ড': 'Dashboard',
    'আমার ড্যাশবোর্ড': 'My Dashboard',
    'অ্যাডমিন প্যানেল': 'Admin Panel',
    'লগ ইন / ফ্রি শুরু করুন': 'Log In / Start Free',
    'থিম পরিবর্তন': 'Toggle theme',
    'মেনু খুলুন': 'Open menu',
    'লাইট মোড চালু করুন': 'Switch to light mode',
    'ডার্ক মোড চালু করুন': 'Switch to dark mode',
    'বন্ধ করুন': 'Close',
    'হোমে ফিরুন': 'Back to Home',
    '← হোমে ফিরুন': '← Back to Home',
    '← হোমে ফিরে যান': '← Back to Home',
    'ড্যাশবোর্ডে ফিরে যান →': 'Back to Dashboard →',
    'এড়িয়ে যান': 'Skip',
    'সাধারণ প্রশ্ন': 'FAQ',
    'গোপনীয়তা': 'Privacy',
    'শর্তাবলি': 'Terms',
    '© ২০২৬ প্রস্তুতি (Prostuti)': '© 2026 Prostuti',
    '© ২০২৬ প্রস্তুতি (Prostuti) · সর্বস্বত্ব সংরক্ষিত': '© 2026 Prostuti · All rights reserved',
    'বাংলাদেশের শিক্ষার্থীদের জন্য · HTML5 & CSS3 Phase 1 MVP': 'Built for students in Bangladesh · HTML5 & CSS3 Phase 1 MVP',
    'প্রস্তুতির সাথে': 'Platform',
    'জানতে চান?': 'Learn More',
    'অঙ্গীকার ও কন্ট্রোল': 'Trust & Control',
    'বিষয় ও পাঠসমূহ': 'Subjects & Lessons',
    'সময়বদ্ধ MCQ পরীক্ষা': 'Timed MCQ Exams',
    'আমাদের গল্প ও প্রজেক্ট': 'Our Story & Project',
    'প্ল্যানসমূহ (bKash/Nagad)': 'Pricing (bKash/Nagad)',
    'যোগাযোগ ও মতামত': 'Contact & Feedback',
    'গোপনীয়তা নীতি': 'Privacy Policy',
    'ব্যবহারের শর্ত': 'Terms of Service',
    'লগ ইন / রেজিস্ট্রেশন': 'Log In / Register',
    'শেখা হোক সহজ, প্রস্তুতি হোক নিজের মতো। আপনার প্রতিদিনের পড়াশোনা, MCQ অনুশীলন ও গ্রুপ ডিসকাশনের নির্ভরযোগ্য সঙ্গী।': 'Making learning simple and prep personal. Your reliable companion for daily study, MCQ practice, and small-group discussion.',

    // Document titles
    'প্রস্তুতি (Prostuti) — Web-Based Learning, MCQ Exam & Group Study Platform': 'Prostuti — Web-Based Learning, MCQ Exam & Group Study Platform',
    'আমাদের সম্পর্কে — প্রস্তুতি (Prostuti)': 'About Us — Prostuti',
    'যোগাযোগ — প্রস্তুতি (Prostuti)': 'Contact — Prostuti',
    'প্ল্যানসমূহ — প্রস্তুতি (Prostuti)': 'Pricing Plans — Prostuti',
    'ওয়ান শট বই — প্রস্তুতি (Prostuti)': 'One-Shot Books — Prostuti',
    'লগ ইন — প্রস্তুতি (Prostuti)': 'Log In — Prostuti',
    'অনবোর্ডিং — প্রস্তুতি (Prostuti)': 'Onboarding — Prostuti',
    'গোপনীয়তা নীতি — প্রস্তুতি (Prostuti)': 'Privacy Policy — Prostuti',
    'ব্যবহারের শর্তাবলি — প্রস্তুতি (Prostuti)': 'Terms of Service — Prostuti',
    'আমার ড্যাশবোর্ড — প্রস্তুতি (Prostuti)': 'My Dashboard — Prostuti',
    'আমার বিষয় ও অধ্যায় — প্রস্তুতি (Prostuti)': 'Subjects & Chapters — Prostuti',
    'পাঠ রিডার — প্রস্তুতি (Prostuti)': 'Lesson Reader — Prostuti',
    'সময়বদ্ধ MCQ পরীক্ষা — প্রস্তুতি (Prostuti)': 'Timed MCQ Exams — Prostuti',
    'গ্রুপ ডিসকাশন (৩–৪ জন) — প্রস্তুতি (Prostuti)': 'Group Study (3–4) — Prostuti',
    'বুকমার্ক ও নোটস — প্রস্তুতি (Prostuti)': 'Bookmarks & Notes — Prostuti',
    'অ্যাডমিন কন্ট্রোল প্যানেল — প্রস্তুতি (Prostuti)': 'Admin Control Panel — Prostuti',

    // Landing Page — Hero
    'আপনার স্বপ্নের পথে, প্রতিদিন · Phase 1 MVP': 'Towards your goals, every day · Phase 1 MVP',
    'প্রস্তুতি হোক স্মার্ট, পরীক্ষা হোক': 'Study smart, take exams with',
    'নিশ্চিন্ত।': 'confidence.',
    'গোছানো অধ্যায়ভিত্তিক পাঠ, PDF ও ওয়ান শট রিভিশন, সময়বদ্ধ MCQ পরীক্ষা এবং ৩–৪ জনের গ্রুপ ডিসকাশন—সব এক জায়গায়। নিজের গতিতে পড়ুন, বুঝুন, আত্মবিশ্বাস নিয়ে এগিয়ে যান।': 'Structured chapter-wise lessons, PDF & one-shot revision sheets, timed MCQ exams, and 3–4 person study rooms—all in one place. Learn at your own pace and move forward with confidence.',
    'ডেমো ঘুরে দেখুন': 'Explore Live Demo',
    'ক্রেডিট কার্ড লাগবে না': 'No credit card required',
    'বাংলা-ফ্রেন্ডলি মোবাইল-ফার্স্ট অভিজ্ঞতা': 'Bilingual mobile-first experience',
    'তাৎক্ষণিক MCQ ফলাফল ও ব্যাখ্যা': 'Instant MCQ scores & explanations',
    'আমি পড়ছি:': 'I am studying for:',
    'ক্লাস ৮': 'Class 8',
    'অনার্স / ভর্তি': 'Honours / Admission',
    'HSC বাংলা, ইংরেজি, ICT ও পদার্থবিজ্ঞান দিয়ে এখনই ডেমো শুরু করুন।': 'Start the demo now with HSC Bangla, English, ICT & Physics.',
    'ক্লাস ৮ গণিত, বিজ্ঞান ও ইংরেজির অধ্যায়ভিত্তিক পাঠ ও MCQ প্রস্তুতি।': 'Chapter-wise lessons & MCQ prep for Class 8 Math, Science & English.',
    'SSC বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষার বোর্ড-ভিত্তিক অনুশীলন ও মডেল টেস্ট।': 'Board-based practice & model tests for SSC Science, Arts & Commerce.',
    'বিশ্ববিদ্যালয় ভর্তি ও অনার্স প্রস্তুতির সময়বদ্ধ MCQ ও গ্রুপ ডিসকাশন।': 'Timed MCQs & group discussions for university admission & Honours prep.',
    'একটু একটু করেই, অনেকটা!': 'Small steps add up fast!',
    'আজ ২/৩ পাঠ সম্পন্ন': '2/3 lessons done today',
    'শেখার নতুন সকাল ☀': 'A fresh morning to learn ☀',
    'ব্রুস, আজ কী শিখব?': 'Bruce, what shall we learn?',
    'আজকের মিশন · ৬৭%': "Today's Mission · 67%",
    'সংখ্যা পদ্ধতি + ১০টি MCQ': 'Number Systems + 10 MCQs',
    'আজকের পাঠ তালিকা': "Today's Study List",
    'বাইনারি ও ডেসিমাল রূপান্তর': 'Binary & Decimal Conversion',
    'অপরিচিতা — ওয়ান শট PDF': 'Oporichita — One-Shot PDF',
    '১০ মিনিটের সময়বদ্ধ MCQ': '10-minute Timed MCQ',
    'পড়া': 'Study',
    'পরীক্ষা': 'Exams',
    'গ্রুপ চ্যাট': 'Group Chat',
    '৩–৪ জনের স্টাডি রুম': '3–4 Person Study Room',
    'মেসেজ, ছবি ও ভিডিও শেয়ার': 'Share text, images & videos',
    'প্রস্তুতি ওয়েব অ্যাপের নমুনা ইন্টারফেস': 'Preview of the Prostuti web app interface',
    'প্রস্তুতি মোবাইল ইন্টারফেস প্রিভিউ': 'Prostuti mobile interface preview',

    // Landing Page — Benefits
    'বাংলায় সহজ ও গোছানো পাঠ': 'Clear, structured bilingual lessons',
    'সময়বদ্ধ MCQ ও তাৎক্ষণিক স্কোর': 'Timed MCQs & instant scoring',
    '৩–৪ জনের গ্রুপ ডিসকাশন রুম': '3–4 person study group rooms',
    'মোবাইলেই পুরো প্রস্তুতি': 'Complete prep on mobile',

    // Landing Page — Subjects
    'আপনার পড়ার টেবিল': 'Your Study Desk',
    'ছোট্ট শুরু। বড় স্বপ্নের প্রস্তুতি।': 'Start small. Prepare for big goals.',
    'ছড়িয়ে থাকা PDF আর নোট খোঁজার ঝামেলা শেষ। Subject → Chapter → Topic কাঠামোয় টেক্সট পাঠ, উদাহরণ, ওয়ান শট ও বুকমার্ক—সব এক জায়গায়।': 'No more hunting through scattered PDFs and notes. Follow a clean Subject → Chapter → Topic flow with lessons, examples, one-shot sheets, and bookmarks.',
    'বাংলা ১ম ও ২য় পত্র': 'Bangla 1st & 2nd Paper',
    'ভাষায়, ভাবনায়, প্রকাশে — সাহিত্য পাঠ, সমাস, বানান ও বোর্ড MCQ অনুশীলন।': 'Literature readings, grammar, spelling rules, and board MCQ practice.',
    'ইংরেজি (English)': 'English',
    'Learn a little. Grow a lot. Right Form of Verbs, Modifiers এবং বোর্ড সমাধান।': 'Learn a little. Grow a lot. Right Form of Verbs, Modifiers & board solutions.',
    'তথ্য ও যোগাযোগ প্রযুক্তি': 'ICT (Info & Comm. Tech)',
    'প্রযুক্তি এবার সহজ হোক — সংখ্যা পদ্ধতি, লজিক গেট ও HTML-এর গোছানো পাঠ।': 'Make tech easy — Number Systems, Logic Gates & HTML explained step by step.',
    'অধ্যায় ও টপিকগুলো পড়ুন →': 'Explore chapters & topics →',

    // Landing Page — Features
    'পড়ার পুরো পথে, আপনার পাশে': 'With you at every step',
    'শুধু পড়া নয়। প্রস্তুতির সবকিছু।': 'More than reading. Complete exam prep.',
    'লগইন ও অনবোর্ডিং থেকে শুরু করে অধ্যায়ভিত্তিক পাঠ, সময়বদ্ধ MCQ পরীক্ষা, গ্রুপ ডিসকাশন এবং অ্যাডমিন কন্ট্রোল।': 'From login and onboarding to chapter lessons, timed MCQ exams, group study rooms, and admin controls.',
    'সহজ অ্যাক্সেস ও অনবোর্ডিং': 'Easy Access & Onboarding',
    'Google বা ইমেইল দিয়ে লগইন করে শ্রেণি, শিক্ষা বোর্ড ও বিভাগ নির্বাচন করে নিজের পড়ার পথ সাজান।': 'Sign in with Google or email, then pick your class, board, and group to personalize your path.',
    'টেক্সট, PDF ও ওয়ান শট পাঠ': 'Text, PDF & One-Shot Lessons',
    'Subject → Chapter → Topic অনুযায়ী গোছানো পাঠ, উদাহরণ, PDF নোট ও এক ক্লিকে বুকমার্ক।': 'Structured Subject → Chapter → Topic lessons with examples, PDF notes, and 1-click bookmarks.',
    'সময়বদ্ধ MCQ ও মডেল টেস্ট': 'Timed MCQs & Model Tests',
    'অধ্যায় বা টপিক অনুযায়ী টাইমারসহ MCQ পরীক্ষা দিন এবং শেষেই সঠিক উত্তর ও ব্যাখ্যা দেখুন।': 'Take timed chapter or topic quizzes with instant scoring and detailed answer explanations.',
    '৩–৪ জনের গ্রুপ ডিসকাশন': '3–4 Person Group Study',
    'বন্ধুদের সাথে ৩–৪ জনের স্টাডি রুম তৈরি করে মেসেজ, নোটের ছবি, শর্ট ভিডিও ও MCQ পোল শেয়ার করুন।': 'Create focused 3–4 friend study rooms to share messages, note photos, short videos & MCQ polls.',
    'অগ্রগতি ও পরীক্ষার ইতিহাস': 'Progress & Exam History',
    'আপনার সব পরীক্ষার স্কোর, সময় ও অধ্যায়ভিত্তিক অগ্রগতি ড্যাশবোর্ডে পরিষ্কারভাবে ট্র্যাক করুন।': 'Track your exam scores, time spent, and chapter progress clearly on your dashboard.',
    'বুকমার্ক ও ব্যক্তিগত নোট': 'Bookmarks & Personal Notes',
    'গুরুত্বপূর্ণ সূত্র বা কঠিন টপিক বুকমার্ক করে রাখুন, যাতে পরীক্ষার আগে দ্রুত রিভিশন দেওয়া যায়।': 'Save key formulas and tricky topics for rapid revision right before exams.',
    'অ্যাডমিন ও CSV প্রশ্ন ইমপোর্ট': 'Admin & CSV Question Import',
    'সহজ অ্যাডমিন প্যানেলে শিক্ষার্থী ব্যবস্থাপনা, কনটেন্ট এডিট ও যাচাইকৃত CSV প্রশ্নব্যাংক ইমপোর্ট সুবিধা।': 'Manage students, edit content, and bulk-import validated MCQ banks via CSV.',
    'bKash / Nagad ম্যানুয়াল প্ল্যান': 'bKash / Nagad Manual Plans',
    'Free, Standard ও Premium প্ল্যানে জটিলতা ছাড়াই bKash/Nagad TrxID যাচাইয়ের মাধ্যমে দ্রুত অ্যাক্টিভেশন।': 'Activate Free, Standard, or Premium plans simply with bKash/Nagad TrxID verification.',

    // Landing Page — 3-Step Flow
    'শুরুটা সহজই হোক': 'Simple to get started',
    'লগইন থেকে পরীক্ষার ইতিহাস—একটি পরিষ্কার পথ।': 'From login to exam history — one clear path.',
    'একটি একক রুট আপনার পড়াশোনার খোঁজ, অধ্যায় পাঠ, গ্রুপ ডিসকাশন, সময়বদ্ধ পরীক্ষা এবং ফলাফল ইতিহাসকে যুক্ত করে।': 'A single connected flow linking discovery, chapter reading, group discussions, timed exams, and results.',
    'আমার প্রস্তুতি সাজাই': 'Set Up My Prep',
    '০১': '01',
    '০২': '02',
    '০৩': '03',
    'আপনার শ্রেণি, বোর্ড ও বিভাগ জানান': 'Pick your class, board & group',
    'Google বা ইমেইল লগইনের পর ১ মিনিটের অনবোর্ডিংয়ে আপনার পাঠ্যসূচি সেট করুন।': 'Complete 1-minute onboarding after signing in to personalize your syllabus.',
    'অধ্যায় পড়ুন এবং গ্রুপে আলোচনা করুন': 'Study chapters & discuss with friends',
    'টেক্সট, PDF ও ওয়ান শট পড়ে ৩–৪ জন বন্ধুর সাথে ছবি ও ভিডিও শেয়ার করে ডাউট ক্লিয়ার করুন।': 'Read text, PDF & one-shot notes and clear doubts with 3–4 friends via images and videos.',
    'সময়বদ্ধ MCQ দিন ও অগ্রগতি দেখুন': 'Take timed MCQs & track growth',
    'তাৎক্ষণিক স্কোর, প্রতিটি প্রশ্নের ব্যাখ্যা এবং পরীক্ষার ইতিহাস দেখে দুর্বল টপিক শক্ত করুন।': 'Review instant scores, explanations, and past results to turn weak topics into strengths.',

    // Landing Page — Group Discussion Showcase
    'HSC বিজ্ঞান স্টাডি গ্রুপ': 'HSC Science Study Group',
    '৪/৪ জন সদস্য · ৩ জন অনলাইন': '4/4 members · 3 online',
    'লাইভ রুম': 'Live Room',
    'তানভীর · ICT গ্রুপ': 'Tanvir · ICT Group',
    'বাইনারিতে (10)₂ মানে কি দশ? নাকি দুই? 🤔': 'In binary, does (10)₂ mean ten or two? 🤔',
    'সাদিয়া · উত্তর ও ছবি শেয়ার করেছে': 'Sadia · Shared answer & photo',
    'রাফি · ভিডিও ক্লিপ পাঠিয়েছে': 'Rafi · Shared video clip',
    'নুসরাত · বাংলা ১ম পত্র': 'Nusrat · Bangla 1st Paper',
    '‘অপরিচিতা’ গল্পে অনুপমের মামা কী নিয়ে বিয়ের আসরে বসেন?': 'In the story "Oporichita", what did Anupam\'s uncle bring to the wedding?',
    'ব্রুস · MCQ পোল শেয়ার করেছে': 'Bruce · Shared MCQ poll',
    'স্যাকরা (গহনা যাচাইকারী) নিয়ে! চলো আমরা ৪ জন মিলে ১০ নম্বরের মডেল টেস্টটা একসাথে দিই।': 'A goldsmith to check the jewelry! Let us all take the 10-mark model test together.',
    'মাহিন · PDF নোট': 'Mahin · PDF Note',
    'আমার ওয়ান শট PDF শিটটা আপলোড করে দিলাম 📄': 'I just uploaded my one-shot PDF summary sheet 📄',
    'না! বাইনারি ভিত্তি ২, তাই (10)₂ = 1×2¹ + 0×2⁰ =': 'No! Binary is base-2, so (10)₂ = 1×2¹ + 0×2⁰ =',
    '। নিচে আমার নোটের ছবিটা দিয়ে দিলাম 📎': '. I attached a photo of my note below 📎',
    'আমি ২-এর পরিপূরকের ১ মিনিটের শর্ট ভিডিও ব্যাখ্যা আপলোড করলাম 🎬': 'I uploaded a 1-min short video explaining 2\'s complement 🎬',
    'নমুনা আলোচনা: ৩–৪ জনের স্টাডি রুম': 'Sample chat: 3–4 person study room',
    'আরেকটি উদাহরণ দেখি ↻': 'Show another example ↻',
    'একসাথে শিখুন, দ্রুত বুঝুন': 'Learn together, understand faster',
    '৩–৪ জন বন্ধু মিলে নিজের স্টাডি গ্রুপে আলোচনা করুন।': 'Collaborate in your own 3–4 friend study room.',
    'কোনো অঙ্ক বা কনসেপ্ট একা না বুঝলে ছোট ৩–৪ জনের ফোকাসড গ্রুপ রুমে প্রশ্ন করুন—কোনো বাড়তি ভিড় বা ডিস্ট্র্যাকশন ছাড়াই।': 'Stuck on a concept or problem? Ask inside a focused 3–4 person room with zero noise or distractions.',
    'গ্রুপ ডিসকাশন ঘুরে দেখুন →': 'Explore Group Study →',
    'মেসেজ, হ্যান্ডরিটেন নোটের': 'Share messages, handwritten note',
    'ছবি (Image)': 'images',
    'ও শর্ট': '& short',
    'ভিডিও (Video)': 'videos',
    'সরাসরি শেয়ার করুন': 'directly',
    'গ্রুপের ভেতরেই': 'Post',
    'PDF শিট ও MCQ পোল': 'PDF sheets & MCQ polls',
    'পোস্ট করে সবাই মিলে উত্তর যাচাই করুন': 'right inside the group to check answers together',
    'শেয়ার করা সব ছবি ও ভিডিও আলাদা': 'All shared photos and videos are organized in a dedicated',
    'মিডিয়া গ্যালারিতে': 'media gallery',
    'গুছিয়ে সংরক্ষিত থাকে': 'for easy review',

    // Landing Page — Books
    'ওয়ান শট রিভিশন': 'One-Shot Revision',
    'পরীক্ষার আগের রাতের নির্ভরযোগ্য সঙ্গী।': 'Your trusted companion the night before exams.',
    'সব বই ঘুরে দেখুন →': 'Browse all books →',
    'বাংলা ১ম ও ২য়': 'Bangla 1st & 2nd',
    '১২ অধ্যায় · PDF ও পাঠ': '12 chapters · PDF & Notes',
    'বাংলা ওয়ান শট বই': 'Bangla One-Shot Book',
    'সাহিত্য পাঠ, চরিত্র বিশ্লেষণ ও ব্যাকরণের শর্টকাট নিয়ম।': 'Literature summaries, character notes & grammar shortcuts.',
    'প্রিভিউ দেখুন': 'Preview',
    '১০ টপিক · Grammar Guide': '10 topics · Grammar Guide',
    'তথ্য ও প্রযুক্তি': 'ICT',
    '৬ অধ্যায় · বোর্ড MCQ': '6 chapters · Board MCQs',
    'HSC ICT ওয়ান শট': 'HSC ICT One-Shot',
    'সংখ্যা পদ্ধতি, লজিক গেট, HTML ও C প্রোগ্রামিং।': 'Number Systems, Logic Gates, HTML & C Programming.',
    'Right Form of Verbs, Connectors ও বোর্ড প্রশ্নের সমাধান।': 'Right Form of Verbs, Connectors & solved board questions.',

    // Landing Page — Mission Quote
    'ভালো ফলের আগে, ভালোভাবে বোঝা।': 'Understand deeply before chasing grades.',
    'প্রস্তুতি একটি বিশ্ববিদ্যালয় একাডেমিক প্রজেক্ট (Phase 1 MVP) যেখানে শিক্ষার্থীদের পড়াশোনা, সময়বদ্ধ MCQ পরীক্ষা এবং ৩–৪ জনের গ্রুপ স্টাডিকে এক ছাতার নিচে আনা হয়েছে।': 'Prostuti is a university academic project (Phase 1 MVP) uniting structured learning, timed MCQ exams, and 3–4 person study groups under one roof.',
    'আপনার মতামত দিন': 'Send Feedback',
    'অ্যাডমিন প্যানেল দেখুন': 'View Admin Panel',

    // Landing Page — FAQ
    'মনে প্রশ্ন আছে?': 'Have questions?',
    'জেনে নিন, নিশ্চিন্তে শুরু করুন।': 'Get answers, start with clarity.',
    'আরও কোনো প্রশ্ন থাকলে আমাদের সরাসরি জানান।': 'Have more questions? Reach out to us directly.',
    'আমাদের লিখুন →': 'Write to us →',
    'প্রস্তুতি কার জন্য তৈরি?': 'Who is Prostuti built for?',
    'ক্লাস ৮, SSC, HSC এবং অনার্স/ভর্তি পরীক্ষার্থীদের জন্য বাংলা-ফ্রেন্ডলি অধ্যায়ভিত্তিক পাঠ, সময়বদ্ধ MCQ পরীক্ষা এবং গ্রুপ স্টাডির প্ল্যাটফর্ম।': 'A bilingual chapter-wise learning, timed MCQ exam, and group study platform built for Class 8, SSC, HSC, and Honours/Admission students.',
    'গ্রুপ ডিসকাশনে কতজন একসাথে আলোচনা করতে পারবে?': 'How many students can join one study group?',
    'প্রতিটি ফোকাসড স্টাডি রুমে ৩ থেকে ৪ জন শিক্ষার্থী একসাথে টেক্সট মেসেজ, নোটের ছবি, শর্ট ভিডিও, PDF এবং MCQ পোল শেয়ার করে আলোচনা করতে পারবে।': 'Each focused study room supports 3 to 4 students sharing messages, note photos, short videos, PDFs, and interactive MCQ polls.',
    'পরীক্ষার স্কোর ও ব্যাখ্যা কীভাবে দেখা যায়?': 'How do exam scores and explanations work?',
    'সময়বদ্ধ MCQ পরীক্ষা জমা দেওয়ার সাথে সাথেই সঠিক ও ভুল উত্তরের বিস্তারিত ব্যাখ্যাসহ স্কোর পাওয়া যায় এবং তা ‘পরীক্ষার ইতিহাস’-এ সংরক্ষিত থাকে।': 'As soon as you submit a timed MCQ exam, you receive your score with detailed explanations and it is saved to your Exam History.',
    'Standard বা Premium প্ল্যান কীভাবে চালু করব?': 'How do I activate a Standard or Premium plan?',
    'কোনো জটিল পেমেন্ট গেটওয়ে ছাড়াই bKash বা Nagad-এ পেমেন্ট করে TrxID জমা দিলে অ্যাডমিন প্যানেল থেকে যাচাই করে প্ল্যান অ্যাক্টিভ করে দেওয়া হয়।': 'Send payment via bKash or Nagad and submit your TrxID—admins verify it manually and activate your plan quickly.',
    'শিক্ষক বা অ্যাডমিন কি CSV দিয়ে প্রশ্ন আপলোড করতে পারবেন?': 'Can teachers or admins upload questions via CSV?',
    'হ্যাঁ! অ্যাডমিন প্যানেলে ভ্যালিডেটেড CSV/Excel প্রশ্নব্যাংক ইমপোর্টার রয়েছে যা ফরম্যাট যাচাই করে সরাসরি প্রশ্নব্যাংকে MCQ যুক্ত করে।': 'Yes! The Admin Panel includes a validated CSV question bank importer that checks formatting and imports MCQs directly.',
    'মোবাইলে কি এটি ঠিকভাবে ব্যবহার করা যাবে?': 'Does it work well on mobile devices?',
    'অবশ্যই। প্রস্তুতি সম্পূর্ণ মোবাইল-ফার্স্ট রেসপন্সিভ HTML5 ও CSS3 দিয়ে তৈরি, তাই ফোন, ট্যাব ও ডেস্কটপ সব ডিভাইসেই সুন্দরভাবে কাজ করে।': 'Absolutely. Prostuti is built mobile-first with responsive HTML5 and CSS3 so it works smoothly on phones, tablets, and desktops.',

    // Final CTA
    'আজকের একটু চেষ্টা, আগামীকালের আত্মবিশ্বাস।': "Today's small effort builds tomorrow's confidence.",
    'আপনার প্রস্তুতি শুরু হোক আজই।': 'Start your preparation today.',
    'ড্যাশবোর্ড দেখুন': 'Open Dashboard',

    // About Page
    'বিশ্ববিদ্যালয় প্রজেক্ট · Phase 1 MVP': 'University Project · Phase 1 MVP',
    'শিক্ষার্থীদের শেখা ও অনুশীলনের একটি নির্ভরযোগ্য জায়গা।': 'A reliable home for student learning and practice.',
    'বিভিন্ন PDF, নোট ও গ্রুপে পড়াশোনার উপকরণ ছড়িয়ে থাকার কারণে শিক্ষার্থীরা গোছানো অনুশীলন করতে পারে না। প্রস্তুতি (Prostuti) সেই সমস্যার সমাধান করতে বাংলা-ফ্রেন্ডলি পাঠ, সময়বদ্ধ MCQ পরীক্ষা, ৩–৪ জনের গ্রুপ ডিসকাশন এবং সহজ অ্যাডমিন কন্ট্রোল একত্রে নিয়ে এসেছে।': 'With study materials scattered across PDFs, notes, and chat groups, students struggle to practice consistently. Prostuti brings together bilingual lessons, timed MCQ exams, 3–4 person study rooms, and simple admin controls in one place.',
    'প্রজেক্টের মূল আর্কিটেকচার (Technical Stack)': 'Core Project Architecture (Technical Stack)',
    'মোবাইল-ফার্স্ট রেসপন্সিভ ইন্টারফেস, Django Templates-এর জন্য সম্পূর্ণ প্রস্তুত।': 'Mobile-first responsive interface, fully ready for Django Templates.',
    'সেশন ম্যানেজমেন্ট, সার্ভার-সাইড MCQ স্কোরিং ও রোল-বেসড অ্যাক্সেস।': 'Session management, server-side MCQ scoring & role-based access.',
    'users, subjects, chapters, questions, exams, results এবং study_groups টেবিল।': 'Tables for users, subjects, chapters, questions, exams, results & study_groups.',
    '৫ সদস্যের ডেভেলপমেন্ট টিমের দায়িত্ব বিভাজন': '5-Member Development Team Roles',
    'সদস্য ০১ — UI/UX ও ল্যান্ডিং পেজ:': 'Member 01 — UI/UX & Landing Page:',
    'রেসপন্সিভ পাবলিক ওয়েবসাইট, থিম ও নেভিগেশন।': 'Responsive public website, themes, and navigation.',
    'সদস্য ০২ — ফ্রন্টএন্ড ইন্টারঅ্যাক্টিভিটি:': 'Member 02 — Frontend Interactivity:',
    'এক্সাম টাইমার, কুইজ UI, ড্যাশবোর্ড, বুকমার্ক ও গ্রুপ ডিসকাশন রুম।': 'Exam timer, quiz UI, dashboard, bookmarks & group discussion rooms.',
    'সদস্য ০৩ — ব্যাকএন্ড অথ ও কনটেন্ট:': 'Member 03 — Backend Auth & Content:',
    'লগইন, অনবোর্ডিং এবং Subject → Chapter → Topic ভিউ।': 'Login, onboarding, and Subject → Chapter → Topic views.',
    'সদস্য ০৪ — ব্যাকএন্ড এক্সাম ইঞ্জিন:': 'Member 04 — Backend Exam Engine:',
    'সময়বদ্ধ MCQ, সার্ভার-সাইড স্কোরিং, ব্যাখ্যা ও ইতিহাস।': 'Timed MCQs, server-side scoring, explanations & history.',
    'সদস্য ০৫ — ডাটাবেস ও অ্যাডমিন প্যানেল:': 'Member 05 — Database & Admin Panel:',
    'MySQL স্কিমা, CSV প্রশ্ন ইমপোর্ট ও bKash/Nagad ম্যানুয়াল প্ল্যান অ্যাক্টিভেশন।': 'MySQL schema, CSV question import & manual bKash/Nagad plan activation.',

    // Contact Page
    'সাপোর্ট ও মতামত': 'Support & Feedback',
    'আপনার প্রশ্ন বা পরামর্শ আমাদের জানান।': 'Share your questions or suggestions with us.',
    'সরাসরি যোগাযোগ': 'Direct Contact',
    'প্ল্যান অ্যাক্টিভেশন (bKash/Nagad), পাঠ্যসূচির অনুরোধ বা টেকনিক্যাল সহায়তার জন্য লিখুন।': 'Reach out for plan activation (bKash/Nagad), syllabus requests, or technical help.',
    'ইমেইল:': 'Email:',
    'হেল্পলাইন:': 'Helpline:',
    '+880 1700-112233 (সকাল ৯টা – রাত ৯টা)': '+880 1700-112233 (9 AM – 9 PM)',
    'অবস্থান:': 'Location:',
    'ঢাকা, বাংলাদেশ': 'Dhaka, Bangladesh',
    'bKash / Nagad পেমেন্ট যাচাই': 'bKash / Nagad Payment Verification',
    'প্ল্যান কেনার পর TrxID জমা দিতে সরাসরি': 'After purchasing a plan, submit your TrxID on the',
    'প্ল্যানসমূহ পেজে': 'Pricing page',
    'যান।': '.',
    'রিকোয়েস্ট জমা দিলে তা সরাসরি': 'Once submitted, your request appears in the',
    'অ্যাডমিন প্যানেলে': 'Admin Panel',
    'দেখা যাবে।': 'for review.',
    'বার্তা পাঠান': 'Send Message',
    'আপনার নাম': 'Your Name',
    'পূর্ণ নাম লিখুন': 'Enter your full name',
    'ইমেইল': 'Email',
    'বিষয়': 'Subject',
    'সাধারণ প্রশ্ন / মতামত': 'General Question / Feedback',
    'পাঠ বা MCQ প্রশ্ন সংশোধন': 'Lesson or MCQ Correction',
    'bKash / Nagad প্ল্যান অ্যাক্টিভেশন': 'bKash / Nagad Plan Activation',
    'গ্রুপ ডিসকাশন সংক্রান্ত সহায়তা': 'Group Study Support',
    'আপনার বার্তা': 'Your Message',
    'বিস্তারিত লিখুন...': 'Write your message here...',

    // Pricing Page
    'স্বচ্ছ ও সহজ প্ল্যান · bKash / Nagad ম্যানুয়াল ভেরিফিকেশন': 'Simple, Transparent Plans · bKash / Nagad Manual Verification',
    'প্রস্তুতির পথটা বেছে নিন।': 'Choose your preparation plan.',
    'কোনো অটো-চার্জ বা কার্ডের ঝামেলা নেই। Free দিয়ে শুরু করুন এবং প্রয়োজনে bKash/Nagad TrxID দিয়ে Standard বা Premium চালু করুন।': 'No auto-charges or credit cards. Start Free and upgrade anytime with bKash/Nagad TrxID verification.',
    'মাসিক প্ল্যান': 'Monthly',
    'বার্ষিক প্ল্যান (২ মাস ফ্রি)': 'Annual (2 Months Free)',
    'শুরুর জন্য': 'Starter',
    'ফ্রি (Free)': 'Free',
    'নিয়মিত পাঠ ও বেসিক MCQ অনুশীলনের জন্য।': 'For regular reading & basic MCQ practice.',
    '/ চিরকাল ফ্রি': '/ free forever',
    'নির্বাচিত অধ্যায়ের টেক্সট পাঠ': 'Selected chapter text lessons',
    'দিনে ২টি সময়বদ্ধ MCQ কুইজ': '2 timed MCQ quizzes per day',
    '১টি স্টাডি গ্রুপে যুক্ত হওয়া (৩–৪ জন)': 'Join 1 study group (3–4 members)',
    'বেসিক অগ্রগতি ড্যাশবোর্ড': 'Basic progress dashboard',
    'সবচেয়ে জনপ্রিয়': 'Most Popular',
    'স্ট্যান্ডার্ড (Standard)': 'Standard',
    'পূর্ণাঙ্গ অধ্যায়, PDF ও নিয়মিত মডেল টেস্টের জন্য।': 'For full chapters, PDFs & regular model tests.',
    '/ মাস': '/ month',
    '/ বছর (২ মাস ফ্রি)': '/ year (2 mo free)',
    'সকল বিষয় ও অধ্যায়ের টেক্সট + PDF পাঠ': 'All subjects & chapters (Text + PDF)',
    'আনলিমিটেড সময়বদ্ধ MCQ ও ব্যাখ্যা': 'Unlimited timed MCQs & explanations',
    '৩টি স্টাডি গ্রুপ (ছবি, ভিডিও ও PDF শেয়ার)': '3 study groups (images, videos & PDFs)',
    'আনলিমিটেড বুকমার্ক ও পরীক্ষার ইতিহাস': 'Unlimited bookmarks & exam history',
    'bKash / Nagad দিয়ে চালু করুন': 'Activate via bKash / Nagad',
    'সম্পূর্ণ প্রস্তুতি': 'Complete Prep',
    'প্রিমিয়াম (Premium)': 'Premium',
    'বোর্ড ও ভর্তি পরীক্ষার সর্বোচ্চ প্রস্তুতির জন্য।': 'For complete board & admission exam readiness.',
    'Standard প্ল্যানের সকল সুবিধা': 'Everything in Standard',
    'সকল ওয়ান শট রিভিশন বই (PDF ডাউনলোড)': 'All One-Shot Revision Books (PDF)',
    'আনলিমিটেড গ্রুপ ডিসকাশন রুম ও মিডিয়া স্টোরেজ': 'Unlimited study rooms & media storage',
    'অগ্রাধিকারমূলক ম্যানুয়াল সাপোর্ট ও রিনিউয়াল': 'Priority manual support & renewals',
    'এক নজরে সুবিধাগুলো': 'Compare Features',
    'সুবিধাসমূহ': 'Feature',
    'অধ্যায়ভিত্তিক টেক্সট ও PDF পাঠ': 'Chapter Text & PDF Lessons',
    'সীমিত নমুনা': 'Limited sample',
    'সকল অধ্যায়': 'All chapters',
    'সকল অধ্যায় + ডাউনলোড': 'All chapters + Downloads',
    'সময়বদ্ধ MCQ ও তাৎক্ষণিক ব্যাখ্যা': 'Timed MCQs & Explanations',
    'দিনে ২টি': '2 / day',
    'আনলিমিটেড': 'Unlimited',
    'আনলিমিটেড + বোর্ড স্পেশাল': 'Unlimited + Board Special',
    '৩–৪ জনের গ্রুপ ডিসকাশন (ছবি/ভিডিও)': '3–4 Person Study Rooms (Media)',
    '১টি রুম': '1 room',
    '৩টি রুম': '3 rooms',
    'আনলিমিটেড রুম': 'Unlimited rooms',
    'প্রিভিউ': 'Preview',
    'অনলাইন পাঠ': 'Online reader',
    'সম্পূর্ণ PDF অ্যাক্সেস': 'Full PDF access',
    'অ্যাক্টিভেশন পদ্ধতি': 'Activation Method',
    'তাৎক্ষণিক': 'Instant',
    'অ্যাডমিন bKash/Nagad যাচাই': 'Admin bKash/Nagad verification',
    'bKash / Nagad ম্যানুয়াল অ্যাক্টিভেশন': 'bKash / Nagad Manual Activation',
    'সেন্ড মানি করার পর আপনার TrxID জমা দিন—অ্যাডমিন যাচাই করে প্ল্যান চালু করবেন।': 'After sending money, submit your TrxID—an admin will verify and activate your plan.',
    'মার্চেন্ট / পার্সোনাল নম্বর:': 'Personal / Merchant Number:',
    'নির্বাচিত প্ল্যান': 'Selected Plan',
    'পেমেন্ট মাধ্যম': 'Payment Method',
    'bKash (বিকাশ)': 'bKash',
    'Nagad (নগদ)': 'Nagad',
    'প্রেরকের মোবাইল নম্বর': 'Sender Mobile Number',
    'যেমন: 01712-345678': 'e.g. 01712-345678',
    'যেমন: BKS8K92LMN': 'e.g. BKS8K92LMN',
    'ভেরিফিকেশন রিকোয়েস্ট জমা দিন': 'Submit Verification Request',
    'Standard (মাসিক)': 'Standard (Monthly)',
    'Premium (মাসিক)': 'Premium (Monthly)',
    'Premium (বার্ষিক)': 'Premium (Annual)',

    // Books Page
    'ওয়ান শট রিভিশন লাইব্রেরি': 'One-Shot Revision Library',
    'এক নজরে পুরো অধ্যায়—PDF ওয়ান শট বই।': 'Entire chapters at a glance — PDF One-Shot Books.',
    'সব বই': 'All Books',
    'ওয়ান শট বই প্রিভিউ': 'One-Shot Book Preview',
    'নমুনা PDF পৃষ্ঠা ১': 'Sample PDF Page 1',
    'সংক্ষিপ্ত মূলভাব ও পরীক্ষার ফোকাস': 'Key Highlights & Exam Focus',
    'প্রস্তুতি টিপস:': 'Prostuti Tip:',
    'প্রতিটি অধ্যায়ের ওয়ান শট রিভিশন শেষে ১০ মিনিটের সময়বদ্ধ MCQ দিলে মনে রাখার হার দ্বিগুণ হয়।': 'Taking a 10-minute timed MCQ right after a one-shot revision doubles your retention.',
    'সম্পূর্ণ পাঠ ও PDF খুলুন': 'Open Full Lesson & PDF',
    'PDF প্রিভিউ': 'PDF Preview',
    'পাঠ পড়ুন': 'Read Lesson',
    'পদার্থবিজ্ঞান ১ম পত্র': 'Physics 1st Paper',
    'সূত্র ও গাণিতিক ওয়ান শট': 'Formulas & Problem One-Shot',
    'ওয়ান শট রিভিশন বই': 'One-Shot Revision Book',
    'সাহিত্য + ব্যাকরণ + বোর্ড MCQ': 'Literature + Grammar + Board MCQs',
    'সংখ্যা পদ্ধতি + লজিক গেট + HTML + C': 'Number Systems + Logic Gates + HTML + C',
    'ভেক্টর + গতিবিদ্যা + শর্টকাট MCQ': 'Vectors + Kinematics + Shortcut MCQs',

    // Login Page
    'প্রতিদিন একটু, লক্ষ্যের একটু কাছে': 'A little every day, closer to your goal',
    'আপনার গল্পের পরের অধ্যায় এখান থেকেই।': 'The next chapter of your story starts here.',
    'অধ্যায়ভিত্তিক পাঠ, সময়বদ্ধ MCQ পরীক্ষা এবং ৩–৪ জন বন্ধুর সাথে গ্রুপ স্টাডি—সবকিছু এক অ্যাকাউন্টে।': 'Chapter lessons, timed MCQ exams, and 3–4 friend study rooms—all in one account.',
    'নতুন অ্যাকাউন্ট': 'Create Account',
    'ডেমো অ্যাকাউন্টে দ্রুত প্রবেশ করুন →': 'Quick Enter Demo Account →',
    'অথবা ইমেইল / Google দিয়ে': 'or continue with Email / Google',
    'ইমেইল ঠিকানা': 'Email Address',
    'পাসওয়ার্ড': 'Password',
    'কমপক্ষে ৮ অক্ষর': 'At least 8 characters',
    'যেমন: ব্রুস ওয়েন': 'e.g. Bruce Wayne',
    'ইমেইল দিয়ে লগ ইন করুন': 'Log In with Email',
    'অ্যাকাউন্ট তৈরি করুন': 'Create Account',
    'Google দিয়ে চালিয়ে যান': 'Continue with Google',
    'অ্যাডমিন হিসেবে প্রবেশ করতে চান?': 'Entering as an admin?',
    'অ্যাডমিন প্যানেল খুলুন': 'Open Admin Panel',

    // Onboarding
    '← আগের ধাপ': '← Previous',
    'পরের ধাপ →': 'Next Step →',
    'ড্যাশবোর্ডে প্রবেশ করুন →': 'Go to Dashboard →',
    'আপনাকে কী নামে ডাকব?': 'What should we call you?',
    'আপনার ড্যাশবোর্ড এবং গ্রুপ ডিসকাশনে এই নামটি দেখা যাবে।': 'This name will appear on your dashboard and in study groups.',
    'শিক্ষার্থীর পূর্ণ নাম': 'Full Name',
    'আপনি কোন শ্রেণিতে পড়ছেন?': 'Which class are you studying in?',
    'আপনার শ্রেণি অনুযায়ী পাঠ্যসূচি ও মডেল টেস্ট সাজানো হবে।': 'Your syllabus and model tests will be tailored to your class.',
    'অধ্যায়ভিত্তিক পাঠ ও MCQ': 'Chapter lessons & MCQs',
    'আপনার শিক্ষা বোর্ড নির্বাচন করুন': 'Select your education board',
    'বিগত বোর্ড প্রশ্ন ও সাজেশন ফিল্টার করতে এটি সাহায্য করবে।': 'Helps filter past board questions and suggestions.',
    'আপনার বিভাগ (Group) কোনটি?': 'Which academic group are you in?',
    'সঠিক বিষয় ও ৩–৪ জনের স্টাডি গ্রুপ সাজানোর জন্য বিভাগ বেছে নিন।': 'Helps recommend matching subjects and 3–4 person study rooms.',
    'সংশ্লিষ্ট বিষয় ও স্টাডি রুম': 'Relevant subjects & study rooms',
    'ঢাকা বোর্ড': 'Dhaka Board',
    'রাজশাহী বোর্ড': 'Rajshahi Board',
    'চট্টগ্রাম বোর্ড': 'Chattogram Board',
    'কুমিল্লা বোর্ড': 'Cumilla Board',
    'সিলেট বোর্ড': 'Sylhet Board',
    'যশোর বোর্ড': 'Jashore Board',
    'বিজ্ঞান': 'Science',
    'মানবিক': 'Humanities',
    'ব্যবসায় শিক্ষা': 'Business Studies',
    'সাধারণ': 'General',

    // Privacy & Terms
    'আমাদের অঙ্গীকার': 'Our Commitment',
    'গোপনীয়তা নীতি (Privacy Policy)': 'Privacy Policy',
    'ব্যবহারের শর্তাবলি (Terms of Service)': 'Terms of Service',
    'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬': 'Last updated: December 2026',
    '১. আমরা কী তথ্য সংগ্রহ করি': '1. Information We Collect',
    'অ্যাকাউন্ট তৈরি ও অনবোর্ডিংয়ের সময় শিক্ষার্থীর নাম, ইমেইল, শ্রেণি, শিক্ষা বোর্ড ও বিভাগ সংগ্রহ করা হয় যাতে প্রাসঙ্গিক পাঠ্যসূচি দেখানো যায়।': 'During sign-up and onboarding, we collect your name, email, class, board, and group to show relevant study content.',
    '২. পরীক্ষার ইতিহাস ও গ্রুপ ডিসকাশন ডেটা': '2. Exam History & Group Discussion Data',
    'আপনার MCQ স্কোর, বুকমার্ক এবং ৩–৪ জনের প্রাইভেট স্টাডি রুমে শেয়ার করা বার্তা, ছবি ও ভিডিও কেবল সংশ্লিষ্ট গ্রুপ সদস্যদের জন্য দৃশ্যমান থাকে।': 'Your MCQ scores, bookmarks, and messages/images/videos shared in private 3–4 person study rooms stay visible only to group members.',
    '৩. নিরাপত্তা ও ডেটা সুরক্ষা': '3. Security & Data Protection',
    'রোল-বেসড অ্যাক্সেস কন্ট্রোল, ইনপুট ভ্যালিডেশন এবং নিয়মিত ডাটাবেস ব্যাকআপের মাধ্যমে শিক্ষার্থীর তথ্য সুরক্ষিত রাখা হয়। আমরা কখনোই ব্যক্তিগত তথ্য তৃতীয় পক্ষের কাছে বিক্রি করি না।': 'Student data is protected through role-based access control, input validation, and regular backups. We never sell personal data to third parties.',
    '১. একাডেমিক ব্যবহারের নীতিমালা': '1. Academic Use Policy',
    'প্রস্তুতির সকল পাঠ, PDF ওয়ান শট ও MCQ প্রশ্নব্যাংক ব্যক্তিগত পড়াশোনা ও পরীক্ষার প্রস্তুতির জন্য প্রদত্ত। অনুমতি ছাড়া বাণিজ্যিক পুনঃবিতরণ নিষিদ্ধ।': 'All Prostuti lessons, one-shot PDFs, and MCQ banks are provided for personal study and exam prep. Unauthorized commercial redistribution is prohibited.',
    '২. গ্রুপ ডিসকাশন আচরণবিধি': '2. Study Group Code of Conduct',
    '৩–৪ জনের স্টাডি রুমে কেবল শিক্ষামূলক আলোচনা, নোটের ছবি, পাঠ-সংশ্লিষ্ট ভিডিও ও প্রশ্ন শেয়ার করতে হবে। অপ্রাসঙ্গিক বা ক্ষতিকর কনটেন্ট শেয়ার করলে অ্যাকাউন্ট স্থগিত করা হতে পারে।': 'Keep 3–4 person study rooms focused on learning, note photos, study clips, and questions. Irrelevant or harmful content may result in suspension.',
    '৩. ম্যানুয়াল প্ল্যান অ্যাক্টিভেশন (bKash/Nagad)': '3. Manual Plan Activation (bKash/Nagad)',
    'Standard ও Premium প্ল্যানের ক্ষেত্রে সঠিক TrxID যাচাই সাপেক্ষে অ্যাডমিন কর্তৃক সাবস্ক্রিপশন সক্রিয় বা নবায়ন করা হয়।': 'Standard and Premium subscriptions are activated or renewed by admins after verifying a valid bKash/Nagad TrxID.',

    // App Shell (Sidebar & Topbar)
    'প্রধান নেভিগেশন': 'Main Navigation',
    'আমার বিষয় ও পাঠ': 'Subjects & Lessons',
    'পরীক্ষা ও MCQ': 'Exams & MCQs',
    'বুকমার্ক ও নোটস': 'Bookmarks & Notes',
    'আরও রিসোর্স': 'More Resources',
    'ক্লাস ও বোর্ড পরিবর্তন': 'Change Class & Board',
    'সম্ভাবনা হোক সীমাহীন': 'Unlock Your Potential',
    'আনলিমিটেড মডেল টেস্ট ও ওয়ান শট PDF আনলক করুন।': 'Unlock unlimited model tests and one-shot PDFs.',
    'প্ল্যানগুলো দেখুন': 'View Plans',
    'টপিক, অধ্যায় বা পরীক্ষা খুঁজুন...': 'Search topics, chapters, or exams...',

    // Dashboard
    'ℹ️ প্রস্তুতি Phase 1 MVP · আপনার পাঠ, সময়বদ্ধ MCQ ও ৩–৪ জনের গ্রুপ স্টাডি সব এক জায়গায়।': 'ℹ️ Prostuti Phase 1 MVP · Lessons, timed MCQs & 3–4 person study groups in one place.',
    'গ্রুপ ডিসকাশনে যান →': 'Open Group Study →',
    'চলুন, আরেকটু এগিয়ে যাই ☀': "Let's keep moving forward ☀",
    'আজকের ছোট পদক্ষেপেই বড় স্বপ্নের প্রস্তুতি।': 'Small daily steps build big exam confidence.',
    '🎯 আপনার আজকের লক্ষ্য': "🎯 Today's Goal",
    'একটু পড়া। একটু অনুশীলন। অনেকটা আত্মবিশ্বাস।': 'A little reading. A little practice. Lasting confidence.',
    '৪৫ মিনিটের ছোট্ট মিশন, শুধু আপনার জন্য।': 'A focused 45-minute mission built just for you.',
    'সম্পন্ন': 'Done',
    'আজকের মিশন': "Today's Mission",
    '▶ পড়া শুরু করুন': '▶ Start Studying',
    'আজকের পড়ার তালিকা': "Today's Study List",
    'সব অধ্যায় দেখুন →': 'View all chapters →',
    'শুরু করি': 'Start',
    'সম্পন্ন চিহ্নিত করুন': 'Mark as complete',
    'সম্পন্ন পাঠ ও বুকমার্ক': 'Saved Bookmarks',
    'দ্রুত রিভিশনের জন্য সংরক্ষিত': 'Saved for quick revision',
    'মোট পরীক্ষা দিয়েছেন': 'Exams Taken',
    'গড় পরীক্ষার স্কোর': 'Average Score',
    'ধারাবাহিক উন্নতি হচ্ছে': 'Steady progress!',
    'আপনার বিষয়সমূহ': 'Your Subjects',
    'বিষয় এক্সপ্লোরার': 'Subject Explorer',
    'সাম্প্রতিক পরীক্ষার ফলাফল': 'Recent Exam Results',
    'নতুন পরীক্ষা দিন': 'Take New Exam',
    'তারিখ': 'Date',
    'স্কোর': 'Score',
    'সময়': 'Time',
    '🗓 বোর্ড কাউন্টডাউন': '🗓 Board Countdown',
    'দিন বাকি': 'days left',
    'প্রতিদিন ১টি অধ্যায় ও ১টি MCQ মডেল টেস্ট দিলে সিলেবাস সময়েই শেষ হবে।': 'Finish 1 chapter and 1 MCQ model test daily to complete the syllabus on time.',
    'এই সপ্তাহের পড়ার ছন্দ': 'Weekly Study Rhythm',
    'শনি': 'Sat',
    'রবি': 'Sun',
    'সোম': 'Mon',
    'মঙ্গল': 'Tue',
    'বুধ': 'Wed',
    'বৃহ': 'Thu',
    'শুক্র': 'Fri',
    'সক্রিয় স্টাডি গ্রুপ (৩–৪ জন)': 'Active Study Groups (3–4)',
    'সব রুম': 'All rooms',
    'গ্রুপ ডিসকাশনে যোগ দিন →': 'Join Group Study →',
    '💡 আজকের পড়াশোনার টিপস': '💡 Daily Study Tip',
    'একটি কঠিন টপিক পড়ার পর ৩–৪ জন বন্ধুর গ্রুপে নিজের ভাষায় বুঝিয়ে বললে তা দীর্ঘদিন মনে থাকে।': 'Explaining a tricky topic in your own words inside a 3–4 friend group boosts retention dramatically.',
    'গ্রুপ ডিসকাশন খুলুন': 'Open Group Study',

    // Subjects & Bookmarks
    'আমার বিষয় ও অধ্যায়সমূহ': 'My Subjects & Chapters',
    '🔖 বুকমার্কসমূহ': '🔖 Bookmarks',
    '⏱ অধ্যায়ভিত্তিক MCQ দিন': '⏱ Take Chapter MCQ',
    'অধ্যায় বা টপিক ফিল্টার করুন...': 'Filter chapters or topics...',
    'সব বিষয়': 'All Subjects',
    'বাংলা': 'Bangla',
    'অধ্যায় MCQ': 'Chapter MCQ',
    '🔖 সংরক্ষিত': '🔖 Saved',
    'বুকমার্ক': 'Bookmark',
    'পাঠ খুলুন →': 'Open Lesson →',
    'কোনো পাঠ পাওয়া যায়নি': 'No lessons found',
    'অন্য শব্দ দিয়ে খুঁজে দেখুন বা সব বিষয় নির্বাচন করুন।': 'Try a different keyword or select All Subjects.',
    'দ্রুত রিভিশন সংগ্রহ': 'Quick Revision Collection',
    'সংরক্ষিত বুকমার্ক ও নোটস': 'Saved Bookmarks & Notes',
    'আরও পাঠ খুঁজুন': 'Explore More Lessons',
    'এখনো কোনো পাঠ বুকমার্ক করা হয়নি': 'No lessons bookmarked yet',
    'পাঠ পড়ার সময় ‘বুকমার্ক করুন’ বাটনে ক্লিক করলে এখানে জমা থাকবে।': 'Click "Bookmark" while reading any lesson to save it here.',
    'পাঠ এক্সপ্লোর করুন': 'Explore Lessons',
    'MCQ দিন': 'Take MCQ',
    'আমার নোট:': 'My Note:',

    // Lesson Reader
    '← সব অধ্যায়': '← All Chapters',
    'ফন্ট ছোট করুন': 'Decrease font size',
    'ফন্ট বড় করুন': 'Increase font size',
    '🔖 বুকমার্ক করুন': '🔖 Bookmark',
    '🔖 বুকমার্ক করা আছে': '🔖 Bookmarked',
    'অধ্যায়ের টপিকসমূহ': 'Chapter Topics',
    '⏱ এই অধ্যায়ের MCQ দিন': '⏱ Take Chapter MCQ',
    '💬 গ্রুপে আলোচনা করুন': '💬 Discuss in Group',
    'বিস্তারিত পাঠ': 'Full Lesson',
    'PDF নোট': 'PDF Note',
    'ওয়ান শট সারসংক্ষেপ': 'One-Shot Summary',
    'পাঠ লোড হচ্ছে...': 'Loading lesson...',
    'দ্রুত যাচাই (Quick Check)': 'Quick Check',
    '📝 আমার ব্যক্তিগত নোট': '📝 Personal Notes',
    'নোট সংরক্ষণ করুন': 'Save Note',
    'এই টপিকের গুরুত্বপূর্ণ পয়েন্ট বা প্রশ্ন এখানে লিখে রাখুন...': 'Write down key takeaways or questions for this topic...',
    'গুরুত্বপূর্ণ নোট:': 'Key Note:',
    'মূল সূত্র / নিয়ম:': 'Core Formula / Rule:',
    'সমাধানকৃত উদাহরণ (Worked Examples)': 'Worked Examples',
    'সমাধান:': 'Solution:',
    'প্রস্তুতি অফিশিয়াল লেকচার শিট · প্রিন্ট-ফ্রেন্ডলি': 'Prostuti Official Lecture Sheet · Print-friendly',
    '🖨 প্রিন্ট / PDF সেভ': '🖨 Print / Save PDF',
    'প্রস্তুতি (Prostuti) — লেকচার শিট': 'Prostuti — Lecture Sheet',
    'সূত্র:': 'Formula:',
    '⚡ ওয়ান শট রিভিশন পয়েন্টস': '⚡ One-Shot Revision Points',
    '✓ সঠিক উত্তর!': '✓ Correct!',
    '✕ ভুল হয়েছে।': '✕ Not quite.',

    // Exam Engine
    'সময়বদ্ধ মূল্যায়ন ও ব্যাখ্যা': 'Timed Assessment & Explanations',
    'MCQ পরীক্ষা ও মডেল টেস্ট': 'MCQ Exams & Model Tests',
    'নতুন পরীক্ষা': 'New Exam',
    'পরীক্ষার ইতিহাস': 'Exam History',
    'নিজের পরীক্ষা সাজিয়ে নিন': 'Configure Your Exam',
    'বিষয়, প্রশ্ন সংখ্যা ও মোড নির্বাচন করে এখনই সময়বদ্ধ MCQ শুরু করুন।': 'Choose subject, question count, and mode to start a timed MCQ exam right away.',
    'বিষয় নির্বাচন': 'Select Subject',
    'সকল বিষয় (মিশ্র মডেল টেস্ট)': 'All Subjects (Mixed Model Test)',
    'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)': 'ICT (Information & Comm. Tech)',
    'প্রশ্ন সংখ্যা ও সময়': 'Questions & Duration',
    '৫টি প্রশ্ন · ৫ মিনিট': '5 Questions · 5 Min',
    '৮টি প্রশ্ন · ৮ মিনিট': '8 Questions · 8 Min',
    '১০টি প্রশ্ন · ১০ মিনিট': '10 Questions · 10 Min',
    '১২টি প্রশ্ন · ১২ মিনিট': '12 Questions · 12 Min',
    'পরীক্ষার মোড': 'Exam Mode',
    '⏱ এক্সাম মোড (সময়বদ্ধ)': '⏱ Exam Mode (Timed)',
    'কাউন্টডাউন টাইমার চলবে, জমা দেওয়ার পর পূর্ণাঙ্গ স্কোর ও ব্যাখ্যা দেখা যাবে।': 'Countdown runs continuously; full score & explanations appear after submit.',
    '💡 প্র্যাকটিস মোড': '💡 Practice Mode',
    'প্রতিটি প্রশ্নে উত্তর দেওয়ার সাথে সাথেই সঠিক উত্তর ও ব্যাখ্যা দেখুন।': 'See the correct answer and explanation immediately after each pick.',
    '▶ পরীক্ষা শুরু করুন': '▶ Start Exam',
    'প্রকাশিত মডেল টেস্টসমূহ': 'Published Model Tests',
    'অ্যাডমিন প্যানেল থেকে প্রকাশিত (Published) পরীক্ষাসমূহ:': 'Tests currently published from the Admin Panel:',
    'কোনো প্রকাশিত মডেল টেস্ট নেই।': 'No published model tests available.',
    'শুরু': 'Start',
    '📋 পরীক্ষার নিয়মাবলি': '📋 Exam Rules',
    'প্রতিটি সঠিক উত্তরের জন্য ১ নম্বর।': '1 mark for each correct answer.',
    'সন্দেহজনক প্রশ্ন ‘ফ্ল্যাগ’ করে পরে আবার দেখতে পারবেন।': 'Flag tricky questions to review before submitting.',
    'সময় শেষ হলে উত্তর স্বয়ংক্রিয়ভাবে জমা হবে।': 'Answers auto-submit when the timer runs out.',
    'এক্সাম মোড': 'Exam Mode',
    '⏱ এক্সাম মোড': '⏱ Exam Mode',
    'জমা দিন': 'Submit',
    '← আগের প্রশ্ন': '← Previous',
    '🚩 ফ্ল্যাগ করুন': '🚩 Flag',
    '🚩 ফ্ল্যাগ সরান': '🚩 Unflag',
    'পরের প্রশ্ন →': 'Next →',
    'প্রশ্ন নেভিগেটর': 'Question Navigator',
    'যেকোনো প্রশ্ন নম্বরে ক্লিক করে যেতে পারবেন।': 'Jump directly to any question number.',
    'চূড়ান্ত জমা দিন ✓': 'Final Submit ✓',
    '✓ মূল্যায়ন সম্পন্ন হয়েছে': '✓ Assessment Complete',
    'দারুণ চেষ্টা!': 'Great effort!',
    'অসাধারণ পারফরম্যান্স! 🎉': 'Outstanding performance! 🎉',
    'ভালো চেষ্টা! আরেকটু অনুশীলন করুন 👍': 'Good job! Keep practicing 👍',
    'চিন্তার কিছু নেই—ব্যাখ্যা পড়ে আবার দিন 💪': 'No worries — review the explanations & try again 💪',
    'আপনার স্কোর পরীক্ষার ইতিহাসে সংরক্ষিত হয়েছে।': 'Your score has been saved to your Exam History.',
    'সঠিক উত্তর': 'Correct',
    'ভুল / উত্তরহীন': 'Wrong / Skipped',
    'ব্যয়িত সময়': 'Time Used',
    'আরেকটি পরীক্ষা দিন': 'Take Another Exam',
    '💬 কঠিন প্রশ্ন গ্রুপে আলোচনা করুন': '💬 Discuss Hard Questions',
    'বিস্তারিত উত্তর ও ব্যাখ্যা (Answer Review)': 'Detailed Answer Review',
    '✓ সঠিক': '✓ Correct',
    'উত্তরহীন': 'Skipped',
    '✕ ভুল': '✕ Wrong',
    'দেওয়া হয়নি': 'Not answered',
    'ব্যাখ্যা:': 'Explanation:',
    'আমার সকল পরীক্ষার ইতিহাস': 'My Complete Exam History',
    '+ নতুন পরীক্ষা': '+ New Exam',
    'পরীক্ষার শিরোনাম': 'Exam Title',
    'মিশ্র': 'Mixed',

    // Discussion Page
    'স্টাডি গ্রুপসমূহ': 'Study Groups',
    'প্রতি রুমে ৩–৪ জন শিক্ষার্থী': '3–4 students per room',
    '+ নতুন': '+ New',
    'গ্রুপ খুঁজুন...': 'Search groups...',
    'স্টাডি গ্রুপ': 'Study Group',
    'প্রেরক:': 'Sender:',
    '💬 বন্ধুর রিপ্লাই': '💬 Peer Reply',
    'অন্য সদস্যের উত্তর দেখুন': 'Simulate a teammate reply',
    'সরান ✕': 'Remove ✕',
    'ছবি (Image) পাঠান': 'Send image',
    'ভিডিও (Video) পাঠান': 'Send video',
    'PDF / নোট ফাইল পাঠান': 'Send PDF / note file',
    'গ্রুপে MCQ পোল শেয়ার করুন': 'Share MCQ poll',
    'মেসেজ লিখুন বা ছবি/ভিডিও সংযুক্ত করুন...': 'Type a message or attach an image/video...',
    'পাঠান ➤': 'Send ➤',
    'সদস্যবৃন্দ': 'Members',
    'মিডিয়া ও ফাইল': 'Media & Files',
    'সদস্য তালিকা': 'Member List',
    'নতুন সদস্য যুক্ত করুন (সর্বোচ্চ ৪ জন)': 'Add Member (max 4)',
    'বন্ধুর নাম': "Friend's name",
    'যুক্ত': 'Add',
    'গ্রুপ ইনভাইট কোড': 'Group Invite Code',
    'কপি': 'Copy',
    'শেয়ার করা ছবি ও ভিডিও': 'Shared Photos & Videos',
    'শেয়ার করা PDF ও নোট': 'Shared PDFs & Notes',
    'এখনো কোনো ছবি বা ভিডিও শেয়ার করা হয়নি।': 'No photos or videos shared yet.',
    'কোনো PDF বা নোট ফাইল নেই।': 'No PDF or note files yet.',
    'নতুন স্টাডি গ্রুপ তৈরি করুন (৩–৪ জন)': 'Create New Study Group (3–4)',
    'ফোকাসড আলোচনার জন্য ৩ বা ৪ জন সদস্যের রুম তৈরি করুন।': 'Create a focused 3 or 4 member study room.',
    'গ্রুপের নাম': 'Group Name',
    'যেমন: HSC পদার্থবিজ্ঞান ভেক্টর গ্রুপ': 'e.g. HSC Physics Vector Squad',
    'সর্বোচ্চ সদস্য': 'Max Members',
    '৩ জন (Small Focus)': '3 Members (Small Focus)',
    '৪ জন (Standard Group)': '4 Members (Standard Group)',
    'বন্ধুদের নাম (কমা দিয়ে আলাদা করুন, ২–৩ জন)': 'Friends (comma-separated, 2–3 names)',
    'স্টাডি গ্রুপ তৈরি করুন': 'Create Study Group',
    'গ্রুপে MCQ প্রশ্ন শেয়ার করুন': 'Share an MCQ Poll',
    'সব সদস্য মিলে ভোট দিয়ে সঠিক উত্তর যাচাই করতে পারবে।': 'Everyone in the room can vote and check the right answer.',
    'প্রশ্ন': 'Question',
    'অপশন ক': 'Option A',
    'অপশন খ': 'Option B',
    'অপশন গ': 'Option C',
    'অপশন ঘ': 'Option D',
    'গ্রুপে পোস্ট করুন': 'Post to Group',
    'ছবি প্রিভিউ': 'Image Preview',
    'শেয়ার করা ছবি': 'Shared image',
    'ICT (তথ্য ও প্রযুক্তি)': 'ICT (Info & Tech)',
    'সম্মিলিত মডেল টেস্ট': 'Combined Model Test',
    'যেমন: তানভীর, সাদিয়া': 'e.g. Tanvir, Sadia',
    'যেমন: বাইনারি (1111)₂ এর দশমিক মান কত?': 'e.g. What is the decimal value of binary (1111)₂?',
    'ICT (তথ্য ও যোগাযোগ প্রযুক্তি)': 'ICT (Information & Comm. Tech)',
    'যেমন: সি প্রোগ্রামিং — লুপ ও কন্ডিশন': 'e.g. C Programming — Loops & Conditions',
    'যেমন: ICT অধ্যায় ৪ — HTML মডেল টেস্ট': 'e.g. ICT Ch 4 — HTML Model Test',
    'MCQ মডেল টেস্ট': 'MCQ Model Test',
    '↩ রিপ্লাই': '↩ Reply',
    'লাইক': 'Like',
    'রিপ্লাই দিন': 'Reply',
    'গ্রুপ MCQ পোল': 'Group MCQ Poll',
    'অনলাইন': 'Online',
    'অফলাইন': 'Offline',
    'গ্রুপ লিডার': 'Group Leader',
    'গ্রুপ ক্রিয়েটর': 'Group Creator',
    'অ্যাডমিন': 'Admin',
    'সদস্য': 'Member',
    'নতুন সদস্য': 'New Member',
    'আলোচনা শুরু করুন...': 'Start a conversation...',
    '🖼 ছবি পাঠিয়েছে': '🖼 Sent a photo',
    '🎬 ভিডিও পাঠিয়েছে': '🎬 Sent a video',

    // Admin Panel
    'শিক্ষার্থী অ্যাপে ফিরুন': 'Back to Student App',
    'শিক্ষার্থী, কনটেন্ট, পরীক্ষা ও প্ল্যান ব্যবস্থাপনা': 'Students, Content, Exams & Plan Management',
    'শিক্ষার্থী ব্যবস্থাপনা': 'Students',
    'কনটেন্ট ও CSV ইমপোর্ট': 'Content & CSV Import',
    'এক্সাম কন্ট্রোল': 'Exam Control',
    'ম্যানুয়াল প্ল্যান (bKash/Nagad)': 'Manual Plans (bKash/Nagad)',
    'নিবন্ধিত শিক্ষার্থী': 'Registered Students',
    'Active ও Suspended অ্যাকাউন্ট': 'Active & Suspended accounts',
    'মোট MCQ প্রশ্নব্যাংক': 'Total MCQ Bank',
    'CSV দিয়ে নতুন প্রশ্ন যুক্ত করা যাবে': 'Expandable via CSV import',
    'প্রকাশিত পরীক্ষা': 'Published Exams',
    'Publish / Unpublish কন্ট্রোল': 'Publish / Unpublish control',
    'পেন্ডিং প্ল্যান যাচাই': 'Pending Plan Reviews',
    'bKash / Nagad TrxID কিউ': 'bKash / Nagad TrxID queue',
    'নিবন্ধিত শিক্ষার্থী তালিকা': 'Registered Students List',
    'শিক্ষার্থীদের অ্যাকাউন্ট স্ট্যাটাস (Active / Suspended) এবং প্ল্যান পরিবর্তন করুন।': 'Manage student account status (Active / Suspended) and plans.',
    'নাম বা ইমেইল খুঁজুন...': 'Search name or email...',
    'আইডি': 'ID',
    'নাম ও ইমেইল': 'Name & Email',
    'শ্রেণি ও বোর্ড': 'Class & Board',
    'প্ল্যান': 'Plan',
    'স্ট্যাটাস': 'Status',
    'অ্যাকশন': 'Action',
    'Suspend করুন': 'Suspend',
    'Active করুন': 'Activate',
    'ভ্যালিডেটেড CSV / Excel প্রশ্নব্যাংক ইমপোর্ট': 'Validated CSV / Excel Question Importer',
    'CSV ফাইল আপলোড বা পেস্ট করুন—ভ্যালিডেশন শেষে প্রশ্নগুলো সরাসরি MCQ এক্সাম ইঞ্জিনে যুক্ত হবে।': 'Upload or paste CSV rows—validated questions go straight into the MCQ engine.',
    'নমুনা CSV লোড করুন': 'Load Sample CSV',
    '📄 .CSV ফাইল নির্বাচন করুন অথবা নিচে পেস্ট করুন': '📄 Choose a .CSV file or paste below',
    'প্রয়োজনীয় কলাম:': 'Required columns:',
    'CSV ফাইল আপলোড করুন': 'Upload CSV File',
    'CSV ডেটা এডিটর / প্রিভিউ': 'CSV Data Editor / Preview',
    "এখানে CSV কন্টেন্ট পেস্ট করুন বা 'নমুনা CSV লোড করুন' ক্লিক করুন...": "Paste CSV content here or click 'Load Sample CSV'...",
    '১. CSV যাচাই (Validate) করুন': '1. Validate CSV',
    '২. বৈধ প্রশ্নব্যাংকে ইমপোর্ট করুন': '2. Import Valid Questions',
    'দ্রুত নতুন পাঠ (Lesson) যুক্ত করুন': 'Quick Add Lesson',
    'Subject → Chapter → Topic কাঠামোয় নতুন টেক্সট/PDF পাঠ যোগ করুন।': 'Add a new text/PDF lesson to the Subject → Chapter → Topic tree.',
    'পাঠের শিরোনাম': 'Lesson Title',
    'PDF ফাইলের নাম': 'PDF Filename',
    'পাঠ সংরক্ষণ করুন': 'Save Lesson',
    'এক্সাম কন্ট্রোল (Publish / Unpublish)': 'Exam Control (Publish / Unpublish)',
    'প্রকাশিত পরীক্ষাগুলো তাৎক্ষণিকভাবে শিক্ষার্থী এক্সাম পেজে দৃশ্যমান হয়।': 'Published exams appear immediately on the student Exams page.',
    '+ নতুন পরীক্ষা তৈরি করুন': '+ Create New Exam',
    'শিরোনাম': 'Title',
    'বিষয় ও অধ্যায় ট্যাগ': 'Subject & Chapter Tag',
    'প্রশ্ন / সময়': 'Questions / Time',
    'অবস্থা': 'Status',
    'কন্ট্রোল': 'Control',
    'Publish করুন': 'Publish',
    'Unpublish করুন': 'Unpublish',
    'ম্যানুয়াল প্ল্যান অ্যাক্টিভেশন ও রিনিউয়াল (bKash / Nagad)': 'Manual Plan Activation & Renewals (bKash / Nagad)',
    'Free, Standard ও Premium টিয়ারের bKash/Nagad TrxID যাচাই করে অনুমোদন দিন।': 'Verify bKash/Nagad TrxIDs to approve Free, Standard & Premium tiers.',
    'পাবলিক প্রাইসিং পেজ দেখুন': 'View Public Pricing',
    'রিকোয়েস্ট': 'Request',
    'শিক্ষার্থী': 'Student',
    'প্ল্যান ও পরিমাণ': 'Plan & Amount',
    'মাধ্যম ও TrxID': 'Method & TrxID',
    'যাচাই অ্যাকশন': 'Review Action',
    '✓ যাচাই ও সক্রিয়': '✓ Verify & Activate',
    'বাতিল': 'Reject',
    'নতুন MCQ পরীক্ষা তৈরি করুন': 'Create New MCQ Exam',
    'বিষয় ট্যাগ': 'Subject Tag',
    'অধ্যায় ট্যাগ': 'Chapter Tag',
    'প্রশ্ন সংখ্যা': 'Question Count',
    'সময় (মিনিট)': 'Duration (min)',
    'সংরক্ষণ ও প্রকাশ করুন': 'Save & Publish',
    'সঠিক অপশন': 'Correct Option',

    // Common Data Strings / Names / Dates
    'ব্রুস ওয়েন': 'Bruce Wayne',
    'সাদিয়া আফরিন': 'Sadia Afrin',
    'তানভীর আহমেদ': 'Tanvir Ahmed',
    'নুসরাত জাহান': 'Nusrat Jahan',
    'রাফি ইসলাম': 'Rafi Islam',
    'ব্রুস': 'Bruce',
    'তানভীর': 'Tanvir',
    'সাদিয়া': 'Sadia',
    'রাফি': 'Rafi',
    'মাহিন': 'Mahin',
    'নুসরাত': 'Nusrat',
    'আরিফ': 'Arif',
    'তাসনিম': 'Tasnim',
    'জয়': 'Joy',
    'ব্রু': 'B',
    'তা': 'T',
    'সা': 'S',
    'রা': 'R',
    'মা': 'M',
    'নু': 'N',
    'আ': 'A',
    'ত': 'Ta',
    'জ': 'J',
    'অ্যা': 'Ad',
    'প্রযুক্তিকে সহজে বুঝি — সংখ্যা পদ্ধতি থেকে ওয়েব ডিজাইন': 'Making tech simple — from Number Systems to Web Design',
    'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস': 'Number Systems & Digital Devices',
    'বাইনারি ও ডেসিমাল সংখ্যা রূপান্তর': 'Binary & Decimal Number Conversion',
    'লজিক গেট ও সার্বজনীন গেট (NAND, NOR)': 'Logic Gates & Universal Gates (NAND, NOR)',
    'ওয়েব ডিজাইন পরিচিতি ও HTML': 'Intro to Web Design & HTML',
    'HTML ট্যাগ, হাইপারলিঙ্ক ও টেবিল গঠন': 'HTML Tags, Hyperlinks & Tables',
    'ভাষায়, ভাবনায়, প্রকাশে — সাহিত্য ও ব্যাকরণের গোছানো পাঠ': 'Structured lessons in Bangla literature & grammar',
    'সাহিত্য পাঠ: অপরিচিতা ও সোনার তরী': 'Literature: Oporichita & Sonar Tori',
    'অপরিচিতা — মূলভাব, চরিত্র ও গুরুত্বপূর্ণ তথ্য': 'Oporichita — Theme, Characters & Key Facts',
    'বাংলা ব্যাকরণ: সমাস ও বানান রীতি': 'Bangla Grammar: Somash & Spelling Rules',
    'সমাস চেনার সহজ কৌশল (দ্বন্দ্ব, তৎপুরুষ, বহুব্রীহি)': 'Easy Guide to Somash (Dwondo, Totpurush, Bohubrihi)',
    'ইংরেজি (English 1st & 2nd)': 'English (1st & 2nd Paper)',
    'পদার্থবিজ্ঞান ১ম পত্র (Physics)': 'Physics 1st Paper',
    'ভেক্টর, গতিবিদ্যা ও সূত্রের স্পষ্ট ধারণা': 'Clear concepts on Vectors, Kinematics & Formulas',
    'ভেক্টর (Vectors)': 'Vectors',
    'ডট গুণন, ক্রস গুণন ও লব্ধি নির্ণয়': 'Dot Product, Cross Product & Resultant',
    'চলমান পরীক্ষাটি বাতিল করতে চান?': 'Do you want to cancel the ongoing exam?',
    'আপনি কি নিশ্চিত যে পরীক্ষাটি এখনই জমা দিতে চান?': 'Are you sure you want to submit the exam now?',
    'ঢাকা · বিজ্ঞান': 'Dhaka · Science',
    'রাজশাহী · বিজ্ঞান': 'Rajshahi · Science',
    'চট্টগ্রাম · মানবিক': 'Chattogram · Humanities',
    'কুমিল্লা · ব্যবসায়': 'Cumilla · Commerce',
    'ICT ও পদার্থবিজ্ঞান': 'ICT & Physics',
    'বাংলা ও ইংরেজি': 'Bangla & English',
    'HSC বিজ্ঞান': 'HSC Science',
    'HSC মানবিক': 'HSC Humanities',
    'HSC ব্যবসায়': 'HSC Commerce',
    'HSC ঢাকা বোর্ড': 'HSC Dhaka Board',
    'ICT অধ্যায় ৩ ডিসকাশন (৩ জন)': 'ICT Ch 3 Discussion (3)',
    'বাংলা ও ইংরেজি প্র্যাকটিস রুম': 'Bangla & English Practice Room',
    'বাইনারি ও ডেসিমাল রূপান্তর পাঠ পড়ুন': 'Read Binary & Decimal Conversion lesson',
    'লজিক গেট ও সার্বজনীন গেট অনুশীলন': 'Practice Logic Gates & Universal Gates',
    '১০ নম্বরের সময়বদ্ধ MCQ মডেল টেস্ট দিন': 'Take a 10-mark timed MCQ model test',
    'স্টাডি গ্রুপে সংখ্যা পদ্ধতির নোট শেয়ার করুন': 'Share Number System notes in study group',
    'ICT · পড়া · ১৫ মিনিট': 'ICT · Reading · 15 min',
    'ICT · ওয়ান শট · ২০ মিনিট': 'ICT · One-Shot · 20 min',
    'পরীক্ষা · ১০ মিনিট': 'Exam · 10 min',
    'গ্রুপ ডিসকাশন · ৪ জন সদস্য': 'Group Study · 4 members',
    'ICT অধ্যায় ৩ — সংখ্যা পদ্ধতি MCQ': 'ICT Ch 3 — Number Systems MCQ',
    'বাংলা ১ম পত্র — অপরিচিতা দ্রুত যাচাই': 'Bangla 1st — Oporichita Quick Check',
    'ICT অধ্যায় ৩ — সংখ্যা পদ্ধতি পূর্ণাঙ্গ MCQ': 'ICT Ch 3 — Full Number Systems MCQ',
    'বাংলা ১ম পত্র — অপরিচিতা মডেল টেস্ট': 'Bangla 1st — Oporichita Model Test',
    'পদার্থবিজ্ঞান — ভেক্টর সাপ্তাহিক টেস্ট': 'Physics — Vectors Weekly Test',
    'সংখ্যা পদ্ধতি': 'Number Systems',
    'অপরিচিতা': 'Oporichita',
    'ভেক্টর গুণন': 'Vector Multiplication',
    'অধ্যায়ভিত্তিক': 'Chapter-wise',
    'পদার্থবিজ্ঞান': 'Physics',
    'ক': 'A',
    'খ': 'B',
    'গ': 'C',
    'ঘ': 'D',

    // Common Toasts
    'বুকমার্ক তালিকা থেকে সরানো হয়েছে।': 'Removed from bookmarks.',
    'পাঠটি বুকমার্কে সংরক্ষণ করা হয়েছে!': 'Lesson saved to bookmarks!',
    'আপনার ব্যক্তিগত নোট সংরক্ষণ করা হয়েছে!': 'Personal note saved!',
    'সঠিক মোবাইল নম্বর ও TrxID প্রদান করুন।': 'Please enter a valid mobile number and TrxID.',
    'আপনার bKash/Nagad ভেরিফিকেশন রিকোয়েস্ট জমা হয়েছে! অ্যাডমিন প্যানেলে যাচাই করা যাবে।': 'Your bKash/Nagad verification request was submitted! Review it in the Admin Panel.',
    'ইমেইল ঠিকানা লিখুন।': 'Please enter your email address.',
    'সফলভাবে লগ ইন হয়েছে! এগিয়ে যাওয়া হচ্ছে...': 'Logged in successfully! Redirecting...',
    'Google অ্যাকাউন্ট দিয়ে সাইন ইন সফল হয়েছে!': 'Signed in with Google successfully!',
    'আপনার প্রোফাইল ও পড়ার পরিকল্পনা প্রস্তুত হয়েছে!': 'Your profile and study plan are ready!',
    'আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব!': "Your message has been sent. We'll get back to you soon!",
    'সময় শেষ! আপনার উত্তর স্বয়ংক্রিয়ভাবে জমা হয়েছে।': "Time's up! Your answers were submitted automatically.",
    'এই গ্রুপে সর্বোচ্চ সদস্য সংখ্যা পূর্ণ হয়ে গেছে!': 'This study group has reached its maximum size!',
    'MCQ পোল গ্রুপে পোস্ট করা হয়েছে!': 'MCQ poll posted to the group!',
    'নতুন MCQ পরীক্ষা তৈরি ও প্রকাশিত হয়েছে!': 'New MCQ exam created and published!',
    '✓ দারুণ! আপনার উত্তর সঠিক হয়েছে।': '✓ Nice! Your answer is correct.',
    'ভোট গৃহীত হয়েছে! সঠিক উত্তরটি ✓ দিয়ে চিহ্নিত আছে।': 'Vote recorded! The correct answer is marked with ✓.',
    'আগে CSV ডেটা পেস্ট করুন বা নমুনা লোড করুন।': 'Please paste CSV data or load the sample first.',
    'CSV ফাইলে হেডারসহ কমপক্ষে ১টি প্রশ্ন সারি থাকতে হবে।': 'CSV must include a header row and at least 1 question row.',
    'নমুনা CSV ডেটা লোড হয়েছে! এখন "CSV যাচাই করুন" ক্লিক করুন।': 'Sample CSV loaded! Click "Validate CSV" next.'
  };

  // Dynamic Regex replacement rules (order matters)
  const PATTERNS = [
    [/^ধাপ\s+([০-৯\d]+)\s*\/\s*([০-৯\d]+)$/, (_, a, b) => `Step ${bnToEnDigits(a)} / ${bnToEnDigits(b)}`],
    [/^প্রশ্ন\s+([০-৯\d]+)\s*\/\s*([০-৯\d]+)$/, (_, a, b) => `Question ${bnToEnDigits(a)} / ${bnToEnDigits(b)}`],
    [/^প্রশ্ন\s+([০-৯\d]+):/, (_, a) => `Question ${bnToEnDigits(a)}:`],
    [/^উদাহরণ\s+([০-৯\d]+):/, (_, a) => `Example ${bnToEnDigits(a)}:`],
    [/^উত্তর দেওয়া হয়েছে:\s*([০-৯\d]+)\s*\/\s*([০-৯\d]+)$/, (_, a, b) => `Answered: ${bnToEnDigits(a)} / ${bnToEnDigits(b)}`],
    [/^নির্বাচিত বিষয়ে\s*([০-৯\d]+)টি যাচাইকৃত প্রশ্ন প্রস্তুত আছে$/, (_, a) => `${bnToEnDigits(a)} verified questions ready in this subject`],
    [/^প্রশ্নব্যাংকে\s*([০-৯\d]+)টি যাচাইকৃত প্রশ্ন প্রস্তুত আছে$/, (_, a) => `${bnToEnDigits(a)} verified questions ready in question bank`],
    [/^([০-৯\d]+)\/([০-৯\d]+)টি সম্পন্ন$/, (_, a, b) => `${bnToEnDigits(a)}/${bnToEnDigits(b)} completed`],
    [/^([০-৯\d]+)% সম্পন্ন$/, (_, a) => `${bnToEnDigits(a)}% complete`],
    [/^🔥\s*([০-৯\d]+) দিন পড়েছেন$/, (_, a) => `🔥 ${bnToEnDigits(a)}-day streak`],
    [/^([০-৯\d]+)\s*রুম$/, (_, a) => `${bnToEnDigits(a)} rooms`],
    [/^([০-৯\d]+)\s*\/\s*([০-৯\d]+)\s*জন সদস্য(\s*·\s*([০-৯\d]+)\s*জন অনলাইন)?$/, (_, a, b, _c, d) =>
      `${bnToEnDigits(a)}/${bnToEnDigits(b)} members` + (d ? ` · ${bnToEnDigits(d)} online` : '')],
    [/^(.+?)\s*·\s*([০-৯\d]+)\/([০-৯\d]+)\s*জন সদস্য\s*·\s*([০-৯\d]+)\s*জন অনলাইন$/, (_, s, a, b, d) =>
      `${translateText(s.trim())} · ${bnToEnDigits(a)}/${bnToEnDigits(b)} members · ${bnToEnDigits(d)} online`],
    [/^([০-৯\d]+)\s*\/\s*([০-৯\d]+)\s*জন$/, (_, a, b) => `${bnToEnDigits(a)} / ${bnToEnDigits(b)} members`],
    [/^([০-৯\d]+)টি$/, (_, a) => `${bnToEnDigits(a)}`],
    [/^([০-৯\d]+)\s*মিনিট$/, (_, a) => `${bnToEnDigits(a)} min`],
    [/^⏱\s*([০-৯\d]+)\s*মিনিট$/, (_, a) => `⏱ ${bnToEnDigits(a)} min`],
    [/^([০-৯\d]+)\s*পৃষ্ঠা$/, (_, a) => `${bnToEnDigits(a)} pages`],
    [/^([০-৯\d]+)\s*অধ্যায়$/, (_, a) => `${bnToEnDigits(a)} chapters`],
    [/^([০-৯\d]+)\s*টপিক$/, (_, a) => `${bnToEnDigits(a)} topics`],
    [/^([০-৯\d]+)\s*ভোট$/, (_, a) => `${bnToEnDigits(a)} votes`],
    [/^মোট ভোট:\s*([০-৯\d]+)$/, (_, a) => `Total votes: ${bnToEnDigits(a)}`],
    [/^(.+?)\s*·\s*অধ্যায়\s*([০-৯\d]+)$/, (_, s, n) => `${translateText(s.trim())} · Chapter ${bnToEnDigits(n)}`],
    [/^অধ্যায়\s*([০-৯\d]+):\s*(.+)$/, (_, n, t) => `Chapter ${bnToEnDigits(n)}: ${t}`],
    [/^অধ্যায়\s*([০-৯\d]+)$/, (_, n) => `Chapter ${bnToEnDigits(n)}`],
    [/^([০-৯\d]+)\s*প্রশ্ন\s*·\s*([০-৯\d]+)\s*মিনিট$/, (_, q, m) => `${bnToEnDigits(q)} Qs · ${bnToEnDigits(m)} min`],
    [/^(.+?)\s*·\s*([০-৯\d]+)\s*প্রশ্ন\s*·\s*([০-৯\d]+)\s*মিনিট$/, (_, s, q, m) => `${translateText(s.trim())} · ${bnToEnDigits(q)} Qs · ${bnToEnDigits(m)} min`],
    [/^চলুন, আরেকটু এগিয়ে যাই,\s*(.+?)\s*☀$/, (_, name) => `Let's keep going, ${translateText(name.trim())} ☀`],
    [/^(.+?)\s*\((.+?)\)\s*·\s*আজকের ছোট পদক্ষেপেই বড় স্বপ্নের প্রস্তুতি।$/, (_, c, g) => `${translateText(c.trim())} (${translateText(g.trim())}) · Small daily steps build big exam confidence.`],
    [/^(.+?)\s*\(আপনি\)$/, (_, n) => `${translateText(n.trim())} (You)`],
    [/^(.+?)\s*লিখছেন\.\.\.$/, (_, n) => `${translateText(n.trim())} is typing...`],
    [/^([০-৯\d]+)\s*ডিসেম্বর\s*([০-৯\d]+)$/, (_, d, y) => `Dec ${bnToEnDigits(d)}, ${bnToEnDigits(y)}`],
    [/^✓ বৈধ প্রশ্ন:\s*([০-৯\d]+)টি$/, (_, n) => `✓ Valid questions: ${bnToEnDigits(n)}`],
    [/^✕ ত্রুটিপূর্ণ সারি:\s*([০-৯\d]+)টি$/, (_, n) => `✕ Invalid rows: ${bnToEnDigits(n)}`],
    [/^([০-৯\d]+)টি নতুন MCQ সফলভাবে প্রশ্নব্যাংকে ইমপোর্ট হয়েছে!$/, (_, n) => `${bnToEnDigits(n)} new MCQs imported into the question bank!`],
    [/^ইনভাইট কোড "(.+?)" কপি হয়েছে!$/, (_, code) => `Invite code "${code}" copied!`],
    [/^(.+?)\s*স্টাডি গ্রুপে যুক্ত হয়েছেন!$/, (_, n) => `${translateText(n.trim())} joined the study group!`],
    [/^"(.+?)"\s*স্টাডি গ্রুপ তৈরি হয়েছে!$/, (_, n) => `Study group "${n}" created!`],
    [/^"(.+?)"\s*লোড হয়েছে!$/, (_, f) => `"${f}" loaded!`],
    [/^নতুন পাঠ\s*"(.+?)"\s*কনটেন্ট তালিকায় সংরক্ষিত হয়েছে!$/, (_, t) => `New lesson "${t}" saved to content list!`],
    [/^"(.+?)"\s*(প্রকাশ \(Published\)|অপ্রকাশিত \(Draft\))\s*করা হয়েছে।$/, (_, t, st) => `"${t}" marked as ${st.includes('Published') ? 'Published' : 'Draft'}.`],
    [/^(.+?)-এর স্ট্যাটাস\s*"(.+?)"\s*করা হয়েছে।$/, (_, n, st) => `${translateText(n.trim())}'s status changed to "${st}".`],
    [/^রিকোয়েস্ট\s*(.+?)\s*"(.+?)"\s*হিসেবে হালনাগাদ হয়েছে!$/, (_, id, st) => `Request ${id} updated to "${st}"!`],
    [/^(.+?)\s*·\s*পাঠাতে প্রস্তুত$/, (_, s) => `${bnToEnDigits(s)} · Ready to send`],
    [/^ভিডিও \((.+?)\)\s*·\s*পাঠাতে প্রস্তুত$/, (_, s) => `Video (${bnToEnDigits(s)}) · Ready to send`],
    [/^ডকুমেন্ট \((.+?)\)\s*·\s*পাঠাতে প্রস্তুত$/, (_, s) => `Document (${bnToEnDigits(s)}) · Ready to send`],
    [/^([০-৯\d:\.]+)\s*·\s*স্টাডি ডকুমেন্ট$/, (_, s) => `${s} · Study Document`],
    [/^(.+?)\s*·\s*(.+?)\s*·\s*(.+)$/, (_, a, b, c) => `${translateText(a.trim())} · ${translateText(b.trim())} · ${translateText(c.trim())}`],
    [/^(.+?)\s*·\s*(.+)$/, (_, a, b) => {
      const ta = translateText(a.trim());
      const tb = translateText(b.trim());
      return (ta !== a.trim() || tb !== b.trim()) ? `${ta} · ${tb}` : `${a} · ${b}`;
    }],
    [/^([০-৯\d:]+)\s*(AM|PM)$/, (_, t, ap) => `${bnToEnDigits(t)} ${ap}`],
    [/^৳([০-৯,\d]+)$/, (_, n) => `৳${bnToEnDigits(n)}`],
    [/^⏱\s*([০-৯\d]+):([০-৯\d]+)$/, (_, m, s) => `⏱ ${bnToEnDigits(m)}:${bnToEnDigits(s)}`],
    [/^([০-৯\d]+):([০-৯\d]+)$/, (_, m, s) => `${bnToEnDigits(m)}:${bnToEnDigits(s)}`],
    [/^([০-৯\d]+)%$/, (_, n) => `${bnToEnDigits(n)}%`],
    [/^([০-৯\d]+)\/([০-৯\d]+)\s*\(([০-৯\d]+)%\)$/, (_, a, b, p) => `${bnToEnDigits(a)}/${bnToEnDigits(b)} (${bnToEnDigits(p)}%)`],
    [/^([০-৯\d]+)$/, (_, n) => bnToEnDigits(n)]
  ];

  // Normalized lookup map so NFC/NFD Bengali variants (e.g., য় vs য+়) always match
  const EXACT_NORM = new Map();
  Object.keys(EXACT).forEach(key => {
    EXACT_NORM.set(key.normalize('NFC'), EXACT[key]);
  });

  // Translate single string
  function translateText(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;

    const leading = raw.match(/^\s*/)[0];
    const trailing = raw.match(/\s*$/)[0];

    const exactHit = EXACT[trimmed] || EXACT_NORM.get(trimmed.normalize('NFC'));
    if (exactHit) {
      return leading + exactHit + trailing;
    }

    for (const [re, repl] of PATTERNS) {
      if (re.test(trimmed)) {
        const res = trimmed.replace(re, repl);
        if (res !== trimmed) return leading + res + trailing;
      }
    }

    if (/[০-৯]/.test(trimmed) && !/[\u0980-\u0984\u0985-\u09DF]/.test(trimmed)) {
      return leading + bnToEnDigits(trimmed) + trailing;
    }

    return raw;
  }

  // WeakMaps to store original Bengali text/attributes and last applied values
  // so our own DOM writes never overwrite the true original text.
  const origTextMap = new WeakMap();
  const appliedTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  const appliedAttrMap = new WeakMap();
  let origDocTitle = document.title;
  let isApplying = false;

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA']);
  const ATTR_LIST = ['placeholder', 'title', 'aria-label', 'alt'];
  const OBSERVER_OPTS = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTR_LIST
  };

  function shouldSkipNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    if (SKIP_TAGS.has(parent.tagName)) return true;
    if (parent.closest('.lang-toggle')) return true;
    if (parent.closest('[data-no-i18n]')) return true;
    return false;
  }

  function applyToTextNode(node, lang) {
    if (shouldSkipNode(node)) return;
    const current = node.nodeValue;
    if (!origTextMap.has(node)) {
      origTextMap.set(node, current);
    } else if (appliedTextMap.has(node) && current !== appliedTextMap.get(node)) {
      // A script genuinely changed this text node externally
      origTextMap.set(node, current);
    }
    const orig = origTextMap.get(node);
    const next = lang === 'en' ? translateText(orig) : orig;
    if (current !== next) {
      node.nodeValue = next;
    }
    appliedTextMap.set(node, next);
  }

  function applyToElementAttrs(el, lang) {
    if (!el || el.nodeType !== 1 || el.closest?.('.lang-toggle')) return;
    let origMap = origAttrMap.get(el);
    if (!origMap) {
      origMap = {};
      origAttrMap.set(el, origMap);
    }
    let lastMap = appliedAttrMap.get(el);
    if (!lastMap) {
      lastMap = {};
      appliedAttrMap.set(el, lastMap);
    }
    ATTR_LIST.forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      const current = el.getAttribute(attr);
      if (!(attr in origMap) || (attr in lastMap && current !== lastMap[attr])) {
        origMap[attr] = current;
      }
      const next = lang === 'en' ? translateText(origMap[attr]) : origMap[attr];
      if (current !== next) {
        el.setAttribute(attr, next);
      }
      lastMap[attr] = next;
    });
  }

  function applyLanguageToSubtree(root, lang) {
    if (!root) return;
    isApplying = true;
    try {
      if (root === document.body) {
        if (!origDocTitle) origDocTitle = document.title;
        document.title = lang === 'en' ? translateText(origDocTitle) : origDocTitle;
      }

      if (root.nodeType === 3) {
        applyToTextNode(root, lang);
        return;
      }

      if (root.nodeType === 1) {
        applyToElementAttrs(root, lang);
      }

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeType === 3) {
          applyToTextNode(node, lang);
        } else if (node.nodeType === 1) {
          applyToElementAttrs(node, lang);
        }
      }
    } finally {
      // Flush mutation records generated synchronously by our own writes
      if (observer) observer.takeRecords();
      isApplying = false;
    }
  }

  // Create Dual Language Switcher Pill (EN | বাং)
  function createLangToggleEl() {
    const wrap = document.createElement('div');
    wrap.className = 'lang-toggle';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language switcher');
    wrap.innerHTML = `
      <button type="button" class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-set-lang="en" title="Switch to English">EN</button>
      <button type="button" class="lang-btn ${currentLang === 'bn' ? 'active' : ''}" data-set-lang="bn" title="বাংলায় পরিবর্তন করুন">বাং</button>
    `;
    return wrap;
  }

  function syncToggleButtons() {
    document.querySelectorAll('.lang-toggle .lang-btn').forEach(btn => {
      const active = btn.dataset.setLang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function injectLangToggles() {
    // 1. Public header actions
    document.querySelectorAll('.public-actions').forEach(container => {
      if (!container.querySelector('.lang-toggle')) {
        const themeBtn = container.querySelector('[data-theme-toggle]');
        const toggle = createLangToggleEl();
        if (themeBtn) container.insertBefore(toggle, themeBtn);
        else container.prepend(toggle);
      }
    });

    // 2. Student App topbar right
    document.querySelectorAll('.topbar-right').forEach(container => {
      if (!container.querySelector('.lang-toggle')) {
        const themeBtn = container.querySelector('[data-theme-toggle]');
        const toggle = createLangToggleEl();
        if (themeBtn) container.insertBefore(toggle, themeBtn);
        else container.prepend(toggle);
      }
    });

    // 3. Admin topbar right cluster
    document.querySelectorAll('.admin-topbar').forEach(topbar => {
      if (!topbar.querySelector('.lang-toggle')) {
        const themeBtn = topbar.querySelector('[data-theme-toggle]');
        const toggle = createLangToggleEl();
        if (themeBtn && themeBtn.parentElement) themeBtn.parentElement.insertBefore(toggle, themeBtn);
        else topbar.appendChild(toggle);
      }
    });

    // 4. Focus lesson topbar
    document.querySelectorAll('.focus-topbar').forEach(topbar => {
      if (!topbar.querySelector('.lang-toggle')) {
        const themeBtn = topbar.querySelector('[data-theme-toggle]');
        const toggle = createLangToggleEl();
        if (themeBtn && themeBtn.parentElement) themeBtn.parentElement.insertBefore(toggle, themeBtn);
        else topbar.appendChild(toggle);
      }
    });

    // 5. Login split panel top bar
    document.querySelectorAll('.auth-panel').forEach(panel => {
      if (!panel.querySelector('.lang-toggle')) {
        const themeBtn = panel.querySelector('[data-theme-toggle]');
        if (themeBtn && themeBtn.parentElement) {
          const holder = document.createElement('div');
          holder.style.cssText = 'display:flex;align-items:center;gap:8px;';
          themeBtn.parentElement.insertBefore(holder, themeBtn);
          holder.appendChild(createLangToggleEl());
          holder.appendChild(themeBtn);
        }
      }
    });

    syncToggleButtons();
  }

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'bn') return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    if (window.PROSTUTI && window.PROSTUTI.state) {
      window.PROSTUTI.state.lang = lang;
    }

    syncToggleButtons();
    if (document.body) {
      applyLanguageToSubtree(document.body, lang);
    }

    document.dispatchEvent(new CustomEvent('prostuti:langchange', { detail: { lang } }));

    if (window.PROSTUTI && typeof window.PROSTUTI.showToast === 'function') {
      window.PROSTUTI.showToast(
        lang === 'en' ? 'Language switched to English' : 'ভাষা বাংলায় পরিবর্তন করা হয়েছে',
        'info'
      );
    }
  }

  // Click delegation for toggle buttons
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-set-lang]');
    if (btn) {
      setLanguage(btn.dataset.setLang);
    }
  });

  // Watch dynamic DOM changes (tabs, modals, chat, exams, toasts)
  let observer = null;
  function startObserver() {
    if (observer || !document.body) return;
    observer = new MutationObserver(mutations => {
      if (isApplying) return;
      mutations.forEach(m => {
        if (m.type === 'childList') {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1 || node.nodeType === 3) {
              if (currentLang === 'en') {
                applyLanguageToSubtree(node, 'en');
              }
            }
          });
          if (document.querySelector('.topbar-right') && !document.querySelector('.topbar-right .lang-toggle')) {
            injectLangToggles();
          }
        } else if (m.type === 'characterData' && m.target) {
          if (shouldSkipNode(m.target)) return;
          // Ignore mutations caused by our own previous write
          if (appliedTextMap.has(m.target) && m.target.nodeValue === appliedTextMap.get(m.target)) {
            return;
          }
          origTextMap.set(m.target, m.target.nodeValue);
          if (currentLang === 'en') {
            isApplying = true;
            try {
              const next = translateText(m.target.nodeValue);
              if (m.target.nodeValue !== next) m.target.nodeValue = next;
              appliedTextMap.set(m.target, next);
            } finally {
              if (observer) observer.takeRecords();
              isApplying = false;
            }
          } else {
            appliedTextMap.set(m.target, m.target.nodeValue);
          }
        } else if (m.type === 'attributes' && m.target && m.attributeName) {
          const el = m.target;
          const attr = m.attributeName;
          if (!el.hasAttribute(attr) || el.closest?.('.lang-toggle')) return;
          const current = el.getAttribute(attr);
          const lastMap = appliedAttrMap.get(el);
          if (lastMap && attr in lastMap && current === lastMap[attr]) return;
          isApplying = true;
          try {
            applyToElementAttrs(el, currentLang);
          } finally {
            if (observer) observer.takeRecords();
            isApplying = false;
          }
        }
      });
    });
    observer.observe(document.body, OBSERVER_OPTS);
  }

  function init() {
    injectLangToggles();
    if (currentLang === 'en') {
      applyLanguageToSubtree(document.body, 'en');
    }
    startObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(init, 0);
    });
  } else {
    setTimeout(init, 0);
  }

  window.PROSTUTI_I18N = {
    getLang: () => currentLang,
    setLang: setLanguage,
    t: str => (currentLang === 'en' ? translateText(str) : str),
    bnToEnDigits,
    enToBnDigits,
    apply: () => applyLanguageToSubtree(document.body, currentLang),
    injectToggles: injectLangToggles
  };
})();
