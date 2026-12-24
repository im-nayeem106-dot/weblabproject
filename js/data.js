/* ==========================================================================
   Prostuti — Core Seed Data
   Subjects -> Chapters -> Topics (Text/PDF/One Shot), MCQs, Group Rooms (3-4),
   Admin Students, Exam Configs, bKash/Nagad Manual Plan Requests
   ========================================================================== */

// Crisp SVG Diagram encoded as Data URL for sample image shared in Group Discussion
const SAMPLE_BINARY_DIAGRAM = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="320" viewBox="0 0 560 320">
  <rect width="560" height="320" rx="16" fill="#f0f9ff"/>
  <rect x="18" y="18" width="524" height="284" rx="12" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
  <text x="40" y="56" font-family="Inter, sans-serif" font-size="18" font-weight="700" fill="#0369a1">HSC ICT — Decimal (13)₁₀ → Binary (1101)₂</text>
  <line x1="40" y1="72" x2="520" y2="72" stroke="#e2e8f0" stroke-width="1.5"/>
  <g font-family="Inter, sans-serif" font-size="15" fill="#0f172a">
    <text x="44" y="108">13 ÷ 2 = 6</text><text x="220" y="108" fill="#0284c7" font-weight="700">ভাগশেষ = 1 (LSB)</text>
    <text x="44" y="142">6  ÷ 2 = 3</text><text x="220" y="142" fill="#0284c7" font-weight="700">ভাগশেষ = 0</text>
    <text x="44" y="176">3  ÷ 2 = 1</text><text x="220" y="176" fill="#0284c7" font-weight="700">ভাগশেষ = 1</text>
    <text x="44" y="210">1  ÷ 2 = 0</text><text x="220" y="210" fill="#0284c7" font-weight="700">ভাগশেষ = 1 (MSB)</text>
  </g>
  <rect x="40" y="236" width="480" height="44" rx="10" fill="#e0f2fe"/>
  <text x="58" y="264" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="#0369a1">নিচ থেকে উপরে (MSB → LSB): (13)₁₀ = (1101)₂ ✓</text>
</svg>
`);

const SAMPLE_LOGIC_DIAGRAM = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="300" viewBox="0 0 560 300">
  <rect width="560" height="300" rx="16" fill="#f5f3ff"/>
  <rect x="18" y="18" width="524" height="264" rx="12" fill="#ffffff" stroke="#ddd6fe" stroke-width="2"/>
  <text x="40" y="54" font-family="Inter, sans-serif" font-size="18" font-weight="700" fill="#5b21b6">Universal Gates — NAND &amp; NOR Quick Note</text>
  <rect x="40" y="78" width="225" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="60" y="110" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#0f172a">NAND Gate: Y = (A · B)'</text>
  <text x="60" y="142" font-family="monospace" font-size="14" fill="#475569">0, 0 → 1</text>
  <text x="60" y="168" font-family="monospace" font-size="14" fill="#475569">0, 1 → 1</text>
  <text x="60" y="194" font-family="monospace" font-size="14" fill="#475569">1, 0 → 1</text>
  <text x="60" y="220" font-family="monospace" font-size="14" fill="#dc2626" font-weight="700">1, 1 → 0</text>
  <rect x="295" y="78" width="225" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="315" y="110" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#0f172a">NOR Gate: Y = (A + B)'</text>
  <text x="315" y="142" font-family="monospace" font-size="14" fill="#16a34a" font-weight="700">0, 0 → 1</text>
  <text x="315" y="168" font-family="monospace" font-size="14" fill="#475569">0, 1 → 0</text>
  <text x="315" y="194" font-family="monospace" font-size="14" fill="#475569">1, 0 → 0</text>
  <text x="315" y="220" font-family="monospace" font-size="14" fill="#475569">1, 1 → 0</text>
</svg>
`);

window.PROSTUTI_DATA = {
  subjects: [
    {
      id: 'ict',
      name: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
      shortName: 'ICT',
      tagline: 'প্রযুক্তিকে সহজে বুঝি — সংখ্যা পদ্ধতি থেকে ওয়েব ডিজাইন',
      classLevel: 'HSC',
      tintClass: 'tint-ict',
      coverClass: 'ict',
      iconColor: 'indigo',
      progress: 68,
      chapters: [
        {
          id: 'ict-ch3',
          number: '০৩',
          title: 'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস',
          duration: '৪৫ মিনিট',
          topics: [
            {
              id: 'ict-binary',
              title: 'বাইনারি ও ডেসিমাল সংখ্যা রূপান্তর',
              duration: '১৫ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_ICT_Ch3_Number_System_OneShot.pdf',
              summary: 'কম্পিউটার কেবল ০ ও ১ বোঝে—এই দুই অঙ্কের পদ্ধতিই বাইনারি। দশমিক সংখ্যাকে ২ দিয়ে ক্রমাগত ভাগ করে ভাগশেষগুলো নিচ থেকে উপরে সাজালেই বাইনারি পাওয়া যায়।',
              body: [
                'সংখ্যা পদ্ধতি হলো কোনো সংখ্যাকে প্রকাশ করার সুনির্দিষ্ট নিয়ম। পজিশনাল সংখ্যা পদ্ধতি চার প্রকার: ডেসিমাল (ভিত্তি ১০), বাইনারি (ভিত্তি ২), অক্টাল (ভিত্তি ৮) এবং হেক্সাডেসিমাল (ভিত্তি ১৬)।',
                'ডেসিমাল পূর্ণসংখ্যাকে বাইনারিতে রূপান্তর করতে সংখ্যাটিকে ২ দিয়ে ভাগ করতে হয় এবং প্রতিবার ভাগশেষ সংরক্ষণ করতে হয়। ভাগফল শূন্য না হওয়া পর্যন্ত এই প্রক্রিয়া চলে। এরপর সবচেয়ে শেষের ভাগশেষ (MSB) থেকে প্রথম ভাগশেষ (LSB) পর্যন্ত লিখলে বাইনারি মান পাওয়া যায়।'
              ],
              callout: 'মনে রাখুন: বাইনারিতে (10)₂ মানে দশ নয়—এর দশমিক মান হলো (1×2¹ + 0×2⁰) = 2।',
              formula: '(D)₁₀ → ২ দিয়ে ভাগ → ভাগশেষ নিচ থেকে উপরে (MSB → LSB) | যেমন: (13)₁₀ = (1101)₂',
              examples: [
                { q: '(25)₁₀ কে বাইনারিতে রূপান্তর কর।', a: '25÷2=12 (ভাগশেষ 1), 12÷2=6 (0), 6÷2=3 (0), 3÷2=1 (1), 1÷2=0 (1) ⇒ উত্তর: (11001)₂' },
                { q: '(1011)₂ কে ডেসিমালে রূপান্তর কর।', a: '1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = (11)₁₀' }
              ],
              oneShotPoints: [
                'বাইনারি ভিত্তি ২ (অঙ্ক: 0, 1); অক্টাল ভিত্তি ৮ (0–7); হেক্সাডেসিমাল ভিত্তি ১৬ (0–9, A–F)।',
                'অক্টাল থেকে বাইনারি করতে প্রতিটি অঙ্ককে ৩-বিট এবং হেক্সাডেসিমালকে ৪-বিট বাইনারিতে লিখতে হয়।',
                '২-এর পরিপূরক (2\'s Complement) পদ্ধতিতে বিয়োগকে যোগের মাধ্যমে সম্পন্ন করা হয়।'
              ],
              quickCheck: {
                question: 'বাইনারি (1010)₂ এর দশমিক মান কত?',
                options: ['৮', '১০', '১২', '১৪'],
                correct: 1,
                explanation: '1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 8 + 0 + 2 + 0 = 10।'
              }
            },
            {
              id: 'ict-logic',
              title: 'লজিক গেট ও সার্বজনীন গেট (NAND, NOR)',
              duration: '২০ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_ICT_Ch3_Logic_Gates_Notes.pdf',
              summary: 'বুলিয়ান অ্যালজেব্রার ব্যবহারিক প্রয়োগই লজিক গেট। NAND এবং NOR গেট দিয়ে যেকোনো মৌলিক গেট তৈরি করা যায় বলে এদের সার্বজনীন গেট বলে।',
              body: [
                'মৌলিক গেট তিনটি: AND (গুণ), OR (যোগ) এবং NOT (পূরক)। যেসব গেট মৌলিক গেটের সমন্বয়ে গঠিত তাদের যৌগিক গেট বলে, যেমন NAND, NOR, XOR, XNOR।',
                'ডি-মরগ্যানের উপপাদ্য অনুযায়ী: (A + B)\' = A\' · B\' এবং (A · B)\' = A\' + B\'। লজিক সার্কিট সরলীকরণে এই দুটি সূত্র সবচেয়ে বেশি ব্যবহৃত হয়।'
              ],
              callout: 'বোর্ড পরীক্ষার টিপস: NAND ও NOR গেটকে সার্বজনীন (Universal) গেট বলা হয় কারণ কেবল এদের মাধ্যমেই AND, OR ও NOT গেট বাস্তবায়ন সম্ভব।',
              formula: "De Morgan's Law: (A + B)' = A' · B'  এবং  (A · B)' = A' + B'",
              examples: [
                { q: 'AND গেটে ইনপুট A=1, B=0 হলে আউটপুট কত?', a: 'Y = A · B = 1 · 0 = 0।' },
                { q: 'XOR গেটে ইনপুট দুটি সমান (1,1) হলে আউটপুট কত?', a: 'ইনপুট সমান হলে XOR এর আউটপুট সর্বদা 0 হয়।' }
              ],
              oneShotPoints: [
                'মৌলিক গেট ৩টি: AND, OR, NOT।',
                'সার্বজনীন গেট ২টি: NAND, NOR।',
                'বিশেষ গেট ২টি: XOR (বিজোড় সংখ্যক ১ থাকলে আউটপুট ১), XNOR।'
              ],
              quickCheck: {
                question: 'নিচের কোনটি সার্বজনীন (Universal) লজিক গেট?',
                options: ['XOR', 'AND', 'NAND', 'XNOR'],
                correct: 2,
                explanation: 'NAND এবং NOR হলো সার্বজনীন গেট।'
              }
            }
          ]
        },
        {
          id: 'ict-ch4',
          number: '০৪',
          title: 'ওয়েব ডিজাইন পরিচিতি ও HTML',
          duration: '৩৫ মিনিট',
          topics: [
            {
              id: 'ict-html',
              title: 'HTML ট্যাগ, হাইপারলিঙ্ক ও টেবিল গঠন',
              duration: '১৮ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_ICT_Ch4_HTML_Cheatsheet.pdf',
              summary: 'ওয়েব পেজের কাঠামো তৈরির মার্কআপ ভাষা হলো HTML। ট্যাগ, অ্যাট্রিবিউট, টেবিল ও লিংক সঠিকভাবে লিখলে পরিচ্ছন্ন ওয়েবপেজ তৈরি হয়।',
              body: [
                'HTML (HyperText Markup Language) কোনো প্রোগ্রামিং ভাষা নয়, এটি একটি মার্কআপ ভাষা। প্রতিটি HTML ডকুমেন্ট <!DOCTYPE html> দিয়ে শুরু হয় এবং এর ভেতরে <head> ও <body> অংশ থাকে।',
                'হাইপারলিঙ্ক তৈরিতে <a href="URL">ট্যাগ এবং ছবি যুক্ত করতে <img src="file.jpg" alt="বিবরণ"> এম্পটি ট্যাগ ব্যবহার করা হয়।'
              ],
              callout: 'এম্পটি ট্যাগ (যেমন <br>, <hr>, <img>) এর কোনো ক্লোজিং ট্যাগ থাকে না।',
              formula: '<a href="https://prostuti.edu.bd">প্রস্তুতি</a> | <table><tr><th>শিরোনাম</th></tr></table>',
              examples: [
                { q: 'নতুন ট্যাবে লিংক খোলার অ্যাট্রিবিউট কী?', a: 'target="_blank" অ্যাট্রিবিউট ব্যবহার করতে হয়।' }
              ],
              oneShotPoints: [
                'হেডিং ট্যাগ ৬টি: <h1> সবচেয়ে বড় এবং <h6> সবচেয়ে ছোট।',
                'টেবিলে সারি তৈরি করে <tr>, হেডার <th> এবং ডেটা সেল <td>।',
                'rowspan দিয়ে একাধিক সারি এবং colspan দিয়ে একাধিক কলাম একত্র করা হয়।'
              ],
              quickCheck: {
                question: 'HTML-এ নিচের কোনটি এম্পটি (Empty) ট্যাগ?',
                options: ['<p>', '<table>', '<br>', '<h1>'],
                correct: 2,
                explanation: '<br> ট্যাগের কোনো ক্লোজিং ট্যাগ নেই, তাই এটি এম্পটি ট্যাগ।'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'bangla',
      name: 'বাংলা ১ম ও ২য় পত্র',
      shortName: 'বাংলা',
      tagline: 'ভাষায়, ভাবনায়, প্রকাশে — সাহিত্য ও ব্যাকরণের গোছানো পাঠ',
      classLevel: 'HSC',
      tintClass: 'tint-bangla',
      coverClass: 'bangla',
      iconColor: 'pink',
      progress: 54,
      chapters: [
        {
          id: 'bn-ch1',
          number: '০১',
          title: 'সাহিত্য পাঠ: অপরিচিতা ও সোনার তরী',
          duration: '৪০ মিনিট',
          topics: [
            {
              id: 'bn-oporichita',
              title: 'অপরিচিতা — মূলভাব, চরিত্র ও গুরুত্বপূর্ণ তথ্য',
              duration: '২০ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_Bangla_Oporichita_OneShot.pdf',
              summary: 'রবীন্দ্রনাথ ঠাকুরের ‘অপরিচিতা’ গল্পে যৌতুক প্রথার বিরুদ্ধে পিতা শম্ভুনাথ সেন ও কন্যা কল্যাণীর আত্মমর্যাদাবোধ ফুটে উঠেছে।',
              body: [
                '‘অপরিচিতা’ গল্পটি প্রথম প্রকাশিত হয় ১৩২১ বঙ্গাব্দের (১৯১৪ খ্রি.) কার্তিক সংখ্যা ‘সবুজপত্র’ পত্রিকায়। গল্পের কথক অনুপমের বয়স গল্প বলার সময় সাতাশ বছর, আর বিয়ের আসরের ঘটনা যখন ঘটে তখন ছিল তেইশ বছর।',
                'অনুপমের মামা যৌতুক হিসেবে গহনা যাচাই করতে স্যাকরা নিয়ে বিয়ের আসরে বসেন। এই অপমান সহ্য না করে শম্ভুনাথ সেন অনুপমের হাতে কন্যা সমর্পণ করতে অস্বীকার করেন।'
              ],
              callout: 'গুরুত্বপূর্ণ চরিত্র: অনুপম, কল্যাণী, শম্ভুনাথ সেন, মামা, হরিশ (কানপুরে কাজ করে), বিনুদাদা।',
              formula: 'প্রথম প্রকাশ: সবুজপত্র (কার্তিক ১৩২১) | কথক: অনুপম (উত্তম পুরুষে রচিত)',
              examples: [
                { q: '‘অপরিচিতা’ গল্পে কন্যাকে আশীর্বাদ করতে গিয়েছিলেন কে?', a: 'বিনুদাদা (অনুপমের পিসতুতো ভাই)।' }
              ],
              oneShotPoints: [
                'কল্যাণীর পিতার নাম শম্ভুনাথ সেন; তিনি পেশায় ডাক্তার ছিলেন।',
                'অনুপমের মামা ভাগ্যের দেবতার প্রধান এজেন্ট হিসেবে বর্ণিত।',
                'কল্যাণী শেষ পর্যন্ত দেশমাতৃকার সেবায় নিজেকে উৎসর্গ করে।'
              ],
              quickCheck: {
                question: '‘অপরিচিতা’ গল্পটি কোন পত্রিকায় প্রথম প্রকাশিত হয়?',
                options: ['ভারতী', 'সবুজপত্র', 'বঙ্গদর্শন', 'কল্লোল'],
                correct: 1,
                explanation: '১৩২১ বঙ্গাব্দের কার্তিক সংখ্যা ‘সবুজপত্র’ পত্রিকায় এটি প্রথম প্রকাশিত হয়।'
              }
            }
          ]
        },
        {
          id: 'bn-ch2',
          number: '০২',
          title: 'বাংলা ব্যাকরণ: সমাস ও বানান রীতি',
          duration: '৩০ মিনিট',
          topics: [
            {
              id: 'bn-shomash',
              title: 'সমাস চেনার সহজ কৌশল (দ্বন্দ্ব, তৎপুরুষ, বহুব্রীহি)',
              duration: '১৫ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_Bangla_2nd_Shomash_Guide.pdf',
              summary: 'অর্থসম্বন্ধ আছে এমন একাধিক পদের এক পদে পরিণত হওয়াকে সমাস বলে। প্রতিটি সমাসের প্রধান পদ চিনতে পারলেই MCQ নির্ভুল হয়।',
              body: [
                'সমাস মূলত ছয় প্রকার: দ্বন্দ্ব, কর্মধারয়, তৎপুরুষ, বহুব্রীহি, দ্বিগু ও অব্যয়ীভাব।',
                'দ্বন্দ্ব সমাসে উভয় পদের অর্থ প্রাধান্য পায় (যেমন: মা ও বাবা = মা-বাবা), আর বহুব্রীহি সমাসে পূর্বপদ বা পরপদ কোনোটির অর্থ না বুঝিয়ে তৃতীয় কোনো অর্থ বোঝায় (যেমন: নীল কণ্ঠ যার = নীলকণ্ঠ)।'
              ],
              callout: 'শর্টকাট: উভয় পদ প্রধান = দ্বন্দ্ব | পরপদ প্রধান = তৎপুরুষ, কর্মধারয়, দ্বিগু | পূর্বপদ প্রধান = অব্যয়ীভাব | তৃতীয় অর্থ প্রধান = বহুব্রীহি।',
              formula: 'ব্যাসবাক্য → সমস্তপদ | পূর্বপদ + পরপদ = সমস্যমান পদ',
              examples: [
                { q: '‘হাতেখড়ি’ কোন সমাস?', a: 'ব্যধিকরণ বহুব্রীহি সমাস (হাতে খড়ি দেওয়া হয় যে অনুষ্ঠানে)।' }
              ],
              oneShotPoints: [
                'সংখ্যাবাচক শব্দ পূর্বে বসে সমাহার বোঝালে দ্বিগু সমাস হয় (যেমন: ত্রিফলা)।',
                'বিভক্তি লোপ পেলে তৎপুরুষ সমাস হয় (যেমন: রথকে দেখা = রথদেখা)।'
              ],
              quickCheck: {
                question: 'কোন সমাসে তৃতীয় কোনো অর্থ প্রাধান্য পায়?',
                options: ['দ্বন্দ্ব', 'দ্বিগু', 'বহুব্রীহি', 'অব্যয়ীভাব'],
                correct: 2,
                explanation: 'বহুব্রীহি সমাসে পূর্বপদ বা পরপদ কোনোটিরই অর্থ প্রাধান্য না পেয়ে ভিন্ন অর্থ বোঝায়।'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'ইংরেজি (English 1st & 2nd)',
      shortName: 'English',
      tagline: 'Learn a little. Grow a lot — Grammar, Modifiers & Writing',
      classLevel: 'HSC',
      tintClass: 'tint-english',
      coverClass: 'english',
      iconColor: 'teal',
      progress: 45,
      chapters: [
        {
          id: 'en-ch1',
          number: '০১',
          title: 'Grammar Essentials: Right Form of Verbs & Connectors',
          duration: '৩৫ মিনিট',
          topics: [
            {
              id: 'en-verbs',
              title: 'Right Form of Verbs — Top 10 Board Rules',
              duration: '১৮ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_English_Right_Form_of_Verbs.pdf',
              summary: 'Subject-Verb agreement, tense markers, এবং modal auxiliaries সঠিকভাবে চিনতে পারলে Right Form of Verbs-এ পূর্ণ নম্বর পাওয়া সহজ।',
              body: [
                'যদি বাক্যে always, regularly, daily, often বা universal truth থাকে, তবে verb-টি Present Indefinite Tense হয় এবং subject 3rd person singular হলে verb-এর সাথে s/es যুক্ত হয়।',
                '‘It is high time / It is time’ এর পর subject থাকলে মূল verb-এর Past form (V2) বসে। যেমন: It is high time we changed our study habits.'
              ],
              callout: 'Golden Rule: Mind, worth, without, past, cannot help, look forward to, with a view to — এদের পর Verb + ing বসে।',
              formula: 'With a view to / Look forward to + (Verb + ing) | It is high time + Sub + V2',
              examples: [
                { q: 'He came here with a view to (meet) his mentor.', a: 'He came here with a view to meeting his mentor.' },
                { q: 'Neither the teacher nor the students (be) present yesterday.', a: 'Neither the teacher nor the students were present yesterday.' }
              ],
              oneShotPoints: [
                'Since-এর প্রথম অংশ Present Indefinite হলে পরের অংশ Past Indefinite হয়।',
                'No sooner had ... than, Hardly had ... when, Scarcely had ... when.',
                'Each, Every, Someone, Nobody সর্বদা Singular verb গ্রহণ করে।'
              ],
              quickCheck: {
                question: 'I look forward to ____ from you soon.',
                options: ['hear', 'hearing', 'heard', 'be heard'],
                correct: 1,
                explanation: '"look forward to" একটি phrasal expression যার পরে gerund (verb + ing) বসে।'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'physics',
      name: 'পদার্থবিজ্ঞান ১ম পত্র (Physics)',
      shortName: 'Physics',
      tagline: 'ভেক্টর, গতিবিদ্যা ও সূত্রের স্পষ্ট ধারণা',
      classLevel: 'HSC',
      tintClass: 'tint-ict',
      coverClass: 'physics',
      iconColor: 'blue',
      progress: 35,
      chapters: [
        {
          id: 'phy-ch2',
          number: '০২',
          title: 'ভেক্টর (Vectors)',
          duration: '৪০ মিনিট',
          topics: [
            {
              id: 'phy-vector',
              title: 'ডট গুণন, ক্রস গুণন ও লব্ধি নির্ণয়',
              duration: '২০ মিনিট',
              hasPdf: true,
              pdfName: 'HSC_Physics_Vector_Formula_Sheet.pdf',
              summary: 'ভেক্টরের মান ও দিক উভয়ই আছে। দুটি ভেক্টরের মধ্যবর্তী কোণ নির্ণয়ে ডট গুণন এবং লম্ব ভেক্টর নির্ণয়ে ক্রস গুণন ব্যবহৃত হয়।',
              body: [
                'দুটি ভেক্টর P ও Q এর মধ্যবর্তী কোণ α হলে তাদের লব্ধি R = √(P² + Q² + 2PQ cos α)। α = 0° হলে লব্ধি সর্বোচ্চ (P + Q) এবং α = 180° হলে সর্বনিম্ন |P − Q|।',
                'দুটি ভেক্টর পরস্পর লম্ব হওয়ার শর্ত হলো তাদের ডট গুণফল শূন্য: A · B = 0।'
              ],
              callout: 'মনে রাখুন: কাজ (W = F · s) একটি স্কেলার রাশি কারণ এটি বল ও সরণের ডট গুণফল।',
              formula: 'A · B = AB cos θ  |  |A × B| = AB sin θ  |  R = √(P² + Q² + 2PQ cos α)',
              examples: [
                { q: 'দুটি সমান ভেক্টর P-এর মধ্যবর্তী কোণ ১২০° হলে লব্ধি কত?', a: 'R = √(P² + P² + 2P² cos 120°) = √(2P² − P²) = P।' }
              ],
              oneShotPoints: [
                'সমান্তরাল ভেক্টরের ক্রস গুণফল শূন্য (A × B = 0)।',
                'লম্ব ভেক্টরের ডট গুণফল শূন্য (A · B = 0)।'
              ],
              quickCheck: {
                question: 'দুটি ভেক্টর পরস্পর লম্ব হলে তাদের ডট গুণফল কত হবে?',
                options: ['১', '০', 'সর্বোচ্চ', 'অসীম'],
                correct: 1,
                explanation: 'θ = 90° হলে cos 90° = 0, তাই A · B = AB cos 90° = 0।'
              }
            }
          ]
        }
      ]
    }
  ],

  questions: [
    {
      id: 'q1',
      subject: 'ict',
      chapter: 'সংখ্যা পদ্ধতি',
      topic: 'বাইনারি রূপান্তর',
      difficulty: 'সহজ',
      question: 'দশমিক সংখ্যা (13)₁₀ এর বাইনারি মান কোনটি?',
      options: ['(1011)₂', '(1101)₂', '(1110)₂', '(1001)₂'],
      correct: 1,
      explanation: '13 = 8 + 4 + 0 + 1 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = (1101)₂।'
    },
    {
      id: 'q2',
      subject: 'ict',
      chapter: 'সংখ্যা পদ্ধতি',
      topic: 'হেক্সাডেসিমাল',
      difficulty: 'মাধ্যম',
      question: 'হেক্সাডেসিমাল সংখ্যা পদ্ধতিতে ‘F’ এর দশমিক মান কত?',
      options: ['১৩', '১৪', '১৫', '১৬'],
      correct: 2,
      explanation: 'হেক্সাডেসিমালে A=10, B=11, C=12, D=13, E=14 এবং F=15।'
    },
    {
      id: 'q3',
      subject: 'ict',
      chapter: 'ডিজিটাল ডিভাইস',
      topic: 'লজিক গেট',
      difficulty: 'সহজ',
      question: 'নিচের কোন জোড়াটি সার্বজনীন (Universal) গেট?',
      options: ['AND, OR', 'XOR, XNOR', 'NAND, NOR', 'NOT, AND'],
      correct: 2,
      explanation: 'কেবল NAND অথবা কেবল NOR গেট দিয়ে যেকোনো মৌলিক গেট বাস্তবায়ন করা যায়।'
    },
    {
      id: 'q4',
      subject: 'ict',
      chapter: 'ওয়েব ডিজাইন ও HTML',
      topic: 'HTML ট্যাগ',
      difficulty: 'সহজ',
      question: 'HTML-এ সবচেয়ে বড় শিরোনামের জন্য কোন ট্যাগ ব্যবহৃত হয়?',
      options: ['<h6>', '<head>', '<h1>', '<title>'],
      correct: 2,
      explanation: '<h1> হলো সর্বোচ্চ স্তরের এবং সবচেয়ে বড় হেডিং ট্যাগ।'
    },
    {
      id: 'q5',
      subject: 'ict',
      chapter: 'ওয়েব ডিজাইন ও HTML',
      topic: 'HTML টেবিল',
      difficulty: 'মাধ্যম',
      question: 'HTML টেবিলে একাধিক কলাম একত্র করতে কোন অ্যাট্রিবিউট ব্যবহৃত হয়?',
      options: ['rowspan', 'colspan', 'merge', 'cellspan'],
      correct: 1,
      explanation: 'একাধিক কলাম একত্র করতে colspan এবং একাধিক সারি একত্র করতে rowspan ব্যবহৃত হয়।'
    },
    {
      id: 'q6',
      subject: 'bangla',
      chapter: 'সাহিত্য পাঠ',
      topic: 'অপরিচিতা',
      difficulty: 'সহজ',
      question: '‘অপরিচিতা’ গল্পে অনুপমের পিতার পেশা কী ছিল?',
      options: ['ডাক্তারি', 'ওকালতি', 'শিক্ষকতা', 'ব্যবসা'],
      correct: 1,
      explanation: 'অনুপমের বাবা ওকালতি করে প্রচুর অর্থ উপার্জন করেছিলেন।'
    },
    {
      id: 'q7',
      subject: 'bangla',
      chapter: 'সাহিত্য পাঠ',
      topic: 'অপরিচিতা',
      difficulty: 'মাধ্যম',
      question: 'বিয়ের আসরে শম্ভুনাথ সেন অনুপমের মামাকে কী বলে বিদায় দিলেন?',
      options: ['অভদ্র', 'ঠাট্টার সম্পর্ক স্থায়ী করতে চাই না', 'আপনি চলে যান', 'গহনা ফেরত নিন'],
      correct: 1,
      explanation: '‘ঠাট্টার সম্পর্কটাকে স্থায়ী করিবার ইচ্ছা আমার নাই’—বলে শম্ভুনাথ সেন বিয়ে ভেঙে দেন।'
    },
    {
      id: 'q8',
      subject: 'bangla',
      chapter: 'বাংলা ব্যাকরণ',
      topic: 'সমাস',
      difficulty: 'মাধ্যম',
      question: '‘দম্পতি’ শব্দটি কোন সমাসের উদাহরণ?',
      options: ['তৎপুরুষ', 'বহুব্রীহি', 'দ্বন্দ্ব', 'কর্মধারয়'],
      correct: 2,
      explanation: 'জায়া ও পতি = দম্পতি; উভয় পদের অর্থ প্রাধান্য পাওয়ায় এটি দ্বন্দ্ব সমাস।'
    },
    {
      id: 'q9',
      subject: 'english',
      chapter: 'Grammar Essentials',
      topic: 'Right Form of Verbs',
      difficulty: 'সহজ',
      question: 'It is high time we ____ our exam preparation seriously.',
      options: ['start', 'started', 'starting', 'will start'],
      correct: 1,
      explanation: '"It is high time + subject" থাকলে verb-এর Past form (V2) বসে।'
    },
    {
      id: 'q10',
      subject: 'english',
      chapter: 'Grammar Essentials',
      topic: 'Gerund & Preposition',
      difficulty: 'মাধ্যম',
      question: 'She went to the library with a view to ____ a reference book.',
      options: ['borrow', 'borrowed', 'borrowing', 'be borrowed'],
      correct: 2,
      explanation: '"with a view to" এর পর সর্বদা Verb + ing (gerund) বসে।'
    },
    {
      id: 'q11',
      subject: 'english',
      chapter: 'Grammar Essentials',
      topic: 'Subject-Verb Agreement',
      difficulty: 'মাধ্যম',
      question: 'Each of the four study group members ____ submitted their notes.',
      options: ['have', 'has', 'are', 'were'],
      correct: 1,
      explanation: '"Each of + plural noun" সর্বদা singular verb ("has") গ্রহণ করে।'
    },
    {
      id: 'q12',
      subject: 'physics',
      chapter: 'ভেক্টর',
      topic: 'ডট ও ক্রস গুণন',
      difficulty: 'মাধ্যম',
      question: 'দুটি ভেক্টর পরস্পর সমান্তরাল হওয়ার শর্ত কোনটি?',
      options: ['A · B = 0', 'A × B = 0', 'A + B = 0', 'A · B = 1'],
      correct: 1,
      explanation: 'θ = 0° হলে sin 0° = 0, তাই সমান্তরাল ভেক্টরের ক্রস গুণফল শূন্য হয়।'
    }
  ],

  oneShotBooks: [
    {
      id: 'book-bangla',
      subject: 'bangla',
      classLevel: 'HSC',
      coverClass: 'bangla',
      title: 'বাংলা ১ম ও ২য় পত্র',
      subtitle: 'ওয়ান শট রিভিশন বই',
      pages: '৯৬ পৃষ্ঠা',
      chaptersCount: '১২ অধ্যায়',
      tag: 'সাহিত্য + ব্যাকরণ + বোর্ড MCQ',
      previewExcerpt: 'অপরিচিতা, বিলাসী, সোনার তরী, সমাস, উপসর্গ এবং বাংলা বানানের নিয়ম—সব একসাথে সংক্ষিপ্ত ছকে।'
    },
    {
      id: 'book-english',
      subject: 'english',
      classLevel: 'HSC',
      coverClass: 'english',
      title: 'English Essentials',
      subtitle: 'One Shot Revision Book',
      pages: '৮৮ পৃষ্ঠা',
      chaptersCount: '১০ টপিক',
      tag: 'Grammar Rules + Connectors + Writing',
      previewExcerpt: 'Right Form of Verbs, Modifiers, Prepositions, Narration এবং Paragraph templates—পরীক্ষার আগের রাতে রিভিশনের জন্য।'
    },
    {
      id: 'book-ict',
      subject: 'ict',
      classLevel: 'HSC',
      coverClass: 'ict',
      title: 'তথ্য ও যোগাযোগ প্রযুক্তি',
      subtitle: 'ওয়ান শট রিভিশন বই',
      pages: '১০৪ পৃষ্ঠা',
      chaptersCount: '৬ অধ্যায়',
      tag: 'সংখ্যা পদ্ধতি + লজিক গেট + HTML + C',
      previewExcerpt: 'বাইনারি রূপান্তর, ২-এর পরিপূরক, সার্বজনীন গেট দিয়ে সমীকরণ বাস্তবায়ন এবং HTML টেবিল কোড উদাহরণসহ।'
    },
    {
      id: 'book-physics',
      subject: 'physics',
      classLevel: 'HSC',
      coverClass: 'physics',
      title: 'পদার্থবিজ্ঞান ১ম পত্র',
      subtitle: 'সূত্র ও গাণিতিক ওয়ান শট',
      pages: '১১২ পৃষ্ঠা',
      chaptersCount: '৮ অধ্যায়',
      tag: 'ভেক্টর + গতিবিদ্যা + শর্টকাট MCQ',
      previewExcerpt: 'প্রতিটি অধ্যায়ের প্রয়োজনীয় সূত্র, একক-মাত্রা এবং বিগত ৫ বছরের বোর্ড MCQ-এর ব্যাখ্যাসহ সমাধান।'
    }
  ],

  initialTasks: [
    { id: 't1', title: 'বাইনারি ও ডেসিমাল রূপান্তর পাঠ পড়ুন', meta: 'ICT · পড়া · ১৫ মিনিট', link: 'lesson.html?topic=ict-binary', done: true },
    { id: 't2', title: 'লজিক গেট ও সার্বজনীন গেট অনুশীলন', meta: 'ICT · ওয়ান শট · ২০ মিনিট', link: 'lesson.html?topic=ict-logic', done: false },
    { id: 't3', title: '১০ নম্বরের সময়বদ্ধ MCQ মডেল টেস্ট দিন', meta: 'পরীক্ষা · ১০ মিনিট', link: 'exam.html', done: false },
    { id: 't4', title: 'স্টাডি গ্রুপে সংখ্যা পদ্ধতির নোট শেয়ার করুন', meta: 'গ্রুপ ডিসকাশন · ৪ জন সদস্য', link: 'discussion.html', done: false }
  ],

  initialExamHistory: [
    {
      id: 'ex-101',
      title: 'ICT অধ্যায় ৩ — সংখ্যা পদ্ধতি MCQ',
      subject: 'ICT',
      date: '২০ ডিসেম্বর ২০২৬',
      score: 8,
      total: 10,
      percent: 80,
      durationUsed: '০৬:২৪'
    },
    {
      id: 'ex-102',
      title: 'বাংলা ১ম পত্র — অপরিচিতা দ্রুত যাচাই',
      subject: 'বাংলা',
      date: '১৮ ডিসেম্বর ২০২৬',
      score: 9,
      total: 10,
      percent: 90,
      durationUsed: '০৫:১২'
    },
    {
      id: 'ex-103',
      title: 'English Grammar — Right Form of Verbs',
      subject: 'English',
      date: '১৫ ডিসেম্বর ২০২৬',
      score: 7,
      total: 10,
      percent: 70,
      durationUsed: '০৭:৪০'
    }
  ],

  initialRooms: [
    {
      id: 'room-hsc-sci',
      name: 'HSC বিজ্ঞান স্টাডি গ্রুপ',
      subject: 'ICT ও পদার্থবিজ্ঞান',
      maxMembers: 4,
      inviteCode: 'PRO-SCI-402',
      members: [
        { id: 'm1', name: 'ব্রুস', role: 'গ্রুপ লিডার', avatar: 'ব্রু', color: '', online: true, isMe: true },
        { id: 'm2', name: 'তানভীর', role: 'HSC বিজ্ঞান', avatar: 'তা', color: 'purple', online: true },
        { id: 'm3', name: 'সাদিয়া', role: 'HSC বিজ্ঞান', avatar: 'সা', color: 'pink', online: true },
        { id: 'm4', name: 'রাফি', role: 'HSC বিজ্ঞান', avatar: 'রা', color: 'green', online: false }
      ],
      messages: [
        {
          id: 'msg-1',
          senderId: 'm2',
          senderName: 'তানভীর',
          text: 'আসসালামু আলাইকুম সবাই! আজকের ICT অধ্যায় ৩ এর বাইনারি রূপান্তর নিয়ে কি কারো সমস্যা আছে? আমি একটা সহজ চার্ট বানিয়েছি।',
          time: '৬:১০ PM',
          reactions: { '👍': 2, '🔥': 1 }
        },
        {
          id: 'msg-2',
          senderId: 'm2',
          senderName: 'তানভীর',
          text: 'এই ছবিটা দেখো—(13)₁₀ থেকে বাইনারি (1101)₂ করার ধাপগুলো খুব পরিষ্কার করে দেওয়া আছে:',
          mediaType: 'image',
          mediaUrl: SAMPLE_BINARY_DIAGRAM,
          mediaName: 'Binary_Conversion_Chart.png',
          time: '৬:১১ PM',
          reactions: { '❤️': 3 }
        },
        {
          id: 'msg-3',
          senderId: 'm3',
          senderName: 'সাদিয়া',
          text: 'অসাধারণ হয়েছে তানভীর! আমিও NAND আর NOR গেটের শর্ট নোট ছবি আর PDF শেয়ার করে দিচ্ছি।',
          mediaType: 'image',
          mediaUrl: SAMPLE_LOGIC_DIAGRAM,
          mediaName: 'Universal_Gates_Note.png',
          time: '৬:১৪ PM',
          reactions: { '👍': 2 }
        },
        {
          id: 'msg-4',
          senderId: 'm1',
          senderName: 'ব্রুস',
          text: 'দারুণ! চলো সবাই এই ১টা বোর্ড MCQ এর উত্তর পোল করে যাচাই করি 👇',
          mcq: {
            question: 'হেক্সাডেসিমাল (1F)₁₆ এর দশমিক মান কত?',
            options: ['৩০', '৩১', '৩২', '২৯'],
            votes: [0, 2, 1, 0],
            correct: 1
          },
          time: '৬:১৮ PM',
          reactions: { '🎯': 2 }
        }
      ]
    },
    {
      id: 'room-ict-ch3',
      name: 'ICT অধ্যায় ৩ ডিসকাশন (৩ জন)',
      subject: 'তথ্য ও যোগাযোগ প্রযুক্তি',
      maxMembers: 4,
      inviteCode: 'PRO-ICT-309',
      members: [
        { id: 'm1', name: 'ব্রুস', role: 'অ্যাডমিন', avatar: 'ব্রু', color: '', online: true, isMe: true },
        { id: 'm5', name: 'মাহিন', role: 'HSC ঢাকা বোর্ড', avatar: 'মা', color: 'orange', online: true },
        { id: 'm6', name: 'নুসরাত', role: 'HSC ঢাকা বোর্ড', avatar: 'নু', color: 'pink', online: true }
      ],
      messages: [
        {
          id: 'msg-201',
          senderId: 'm5',
          senderName: 'মাহিন',
          text: '২-এর পরিপূরক দিয়ে বিয়োগ করার ভিডিও বা নোট কারো কাছে থাকলে এখানে আপলোড করো তো!',
          time: '৫:৩০ PM',
          reactions: { '👍': 1 }
        },
        {
          id: 'msg-202',
          senderId: 'm6',
          senderName: 'নুসরাত',
          text: 'আমি আজকের ক্লাসের PDF শিটটা আপলোড করে দিলাম।',
          file: { name: 'Twos_Complement_Shortcut_Notes.pdf', size: '420 KB' },
          time: '৫:৩৬ PM',
          reactions: { '🙏': 2 }
        }
      ]
    },
    {
      id: 'room-bn-en',
      name: 'বাংলা ও ইংরেজি প্র্যাকটিস রুম',
      subject: 'বাংলা ও ইংরেজি',
      maxMembers: 4,
      inviteCode: 'PRO-BEN-815',
      members: [
        { id: 'm1', name: 'ব্রুস', role: 'সদস্য', avatar: 'ব্রু', color: '', online: true, isMe: true },
        { id: 'm7', name: 'আরিফ', role: 'HSC মানবিক', avatar: 'আ', color: 'green', online: true },
        { id: 'm8', name: 'তাসনিম', role: 'HSC বিজ্ঞান', avatar: 'ত', color: 'purple', online: false },
        { id: 'm9', name: 'জয়', role: 'HSC ব্যবসায়', avatar: 'জ', color: 'orange', online: true }
      ],
      messages: [
        {
          id: 'msg-301',
          senderId: 'm7',
          senderName: 'আরিফ',
          text: 'সবাই কি ‘অপরিচিতা’ গল্পের মডেল টেস্টটা দিয়েছো? আমার ৯/১০ হয়েছে!',
          time: '৪:২০ PM',
          reactions: { '🎉': 3 }
        }
      ]
    }
  ],

  adminStudents: [
    { id: 'STU-1001', name: 'ব্রুস ওয়েন', email: 'bruce@student.edu.bd', classLevel: 'HSC', board: 'ঢাকা · বিজ্ঞান', plan: 'Premium', status: 'Active' },
    { id: 'STU-1002', name: 'সাদিয়া আফরিন', email: 'sadia@student.edu.bd', classLevel: 'HSC', board: 'ঢাকা · বিজ্ঞান', plan: 'Standard', status: 'Active' },
    { id: 'STU-1003', name: 'তানভীর আহমেদ', email: 'tanvir@student.edu.bd', classLevel: 'SSC', board: 'রাজশাহী · বিজ্ঞান', plan: 'Free', status: 'Active' },
    { id: 'STU-1004', name: 'নুসরাত জাহান', email: 'nusrat@student.edu.bd', classLevel: 'HSC', board: 'চট্টগ্রাম · মানবিক', plan: 'Standard', status: 'Active' },
    { id: 'STU-1005', name: 'রাফি ইসলাম', email: 'rafi@student.edu.bd', classLevel: 'HSC', board: 'কুমিল্লা · ব্যবসায়', plan: 'Free', status: 'Suspended' }
  ],

  adminExams: [
    { id: 'EXM-01', title: 'ICT অধ্যায় ৩ — সংখ্যা পদ্ধতি পূর্ণাঙ্গ MCQ', subject: 'ICT', chapter: 'অধ্যায় ৩', topic: 'সংখ্যা পদ্ধতি', questions: 10, duration: 10, published: true },
    { id: 'EXM-02', title: 'বাংলা ১ম পত্র — অপরিচিতা মডেল টেস্ট', subject: 'বাংলা', chapter: 'অধ্যায় ১', topic: 'অপরিচিতা', questions: 10, duration: 10, published: true },
    { id: 'EXM-03', title: 'English Grammar — Right Form of Verbs', subject: 'English', chapter: 'Chapter 1', topic: 'Verbs & Modifiers', questions: 15, duration: 15, published: true },
    { id: 'EXM-04', title: 'পদার্থবিজ্ঞান — ভেক্টর সাপ্তাহিক টেস্ট', subject: 'Physics', chapter: 'অধ্যায় ২', topic: 'ভেক্টর গুণন', questions: 20, duration: 20, published: false }
  ],

  planRequests: [
    { id: 'REQ-501', studentName: 'সাদিয়া আফরিন', email: 'sadia@student.edu.bd', plan: 'Premium (বার্ষিক)', method: 'bKash', phone: '01712-445566', trxId: 'BKS9X72KL1', amount: '৳১,৯৯০', status: 'Pending', date: '২২ ডিসেম্বর ২০২৬' },
    { id: 'REQ-502', studentName: 'তানভীর আহমেদ', email: 'tanvir@student.edu.bd', plan: 'Standard (মাসিক)', method: 'Nagad', phone: '01819-778899', trxId: 'NGD4482PQR', amount: '৳১৯৯', status: 'Pending', date: '২২ ডিসেম্বর ২০২৬' },
    { id: 'REQ-503', studentName: 'ব্রুস ওয়েন', email: 'bruce@student.edu.bd', plan: 'Premium (মাসিক)', method: 'bKash', phone: '01911-334455', trxId: 'BKS3M91ABC', amount: '৳২৯৯', status: 'Verified', date: '১৮ ডিসেম্বর ২০২৬' }
  ],

  sampleCsv: `subject,chapter,topic,question,option_a,option_b,option_c,option_d,correct,explanation
ict,সংখ্যা পদ্ধতি,অক্টাল রূপান্তর,অক্টাল (17)₈ এর দশমিক মান কত?,১৩,১৪,১৫,১৬,2,1×8¹ + 7×8⁰ = 8 + 7 = 15।
ict,ডিজিটাল ডিভাইস,লজিক গেট,কোন গেটের আউটপুট কেবল সব ইনপুট ১ হলেই ১ হয়?,OR,AND,NOR,XOR,1,AND গেটে সকল ইনপুট 1 হলে আউটপুট 1 হয়।
bangla,সাহিত্য পাঠ,অপরিচিতা,অনুপমের বয়স গল্প বলার সময় কত ছিল?,২৩ বছর,২৫ বছর,২৭ বছর,২৯ বছর,2,গল্পের শুরুতেই অনুপম জানায় তার বয়স এখন সাতাশ বছর।`
};
