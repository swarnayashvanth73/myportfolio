export const PROFILE = {
  name: 'Swarna Yashvanth',
  initials: 'SY',
  handle: 'swarna.yashvanth',
  tagline: 'Computer Science & Engineering Student · Problem Solver · Web Developer',
  shortBio:
    '2nd Year B.Tech Computer Science and Engineering student at REVA University, passionate about building reliable software in C and Python and crafting clean, responsive web interfaces with HTML and CSS.',
  degree: 'B.Tech in Computer Science and Engineering',
  year: '2nd Year (Undergraduate)',
  university: 'REVA University',
  location: 'Bengaluru, India',
  email: 'swarna.yashvanth@example.com',
  availability: 'Open to Internships & Collaborations',
  // Set avatarUrl to a local image path (e.g. '/avatar.jpg') when ready to replace the geometric placeholder
  avatarUrl: '',
  socials: {
    github: 'https://github.com/swarnayashvanth73',
    linkedin: 'https://linkedin.com',
    email: 'mailto:swarna.yashvanth@example.com',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Core Languages',
    value: 'C & Python',
    detail: 'Strong grounding in memory logic, structured code, and scripting.',
    icon: 'Terminal',
  },
  {
    label: 'Web Foundations',
    value: 'HTML & CSS',
    detail: 'Crafting semantic layouts, flexbox/grid systems, and responsive UI.',
    icon: 'Layout',
  },
  {
    label: 'Academic Focus',
    value: 'B.Tech CSE · 2nd Year',
    detail: 'Building core CS depth in algorithms & systems at REVA University.',
    icon: 'GraduationCap',
  },
  {
    label: 'Mindset',
    value: 'Build & Iterate',
    detail: 'Turning classroom theory into clean, practical software projects.',
    icon: 'Cpu',
  },
];

export const EDUCATION_HISTORY = [
  {
    id: 'reva-btech',
    period: '2025 — Present (2nd Year)',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    status: 'Currently Pursuing · 2nd Year',
    description:
      'Focused on foundational computer science, structured programming in C, object-oriented & algorithmic problem solving in Python, data structures, and modern web fundamentals.',
    coursework: [
      'Programming in C',
      'Python Programming',
      'Data Structures & Algorithms',
      'Web Technologies (HTML & CSS)',
      'Digital Logic & Computer Organization',
      'Discrete Mathematics',
    ],
  },
  {
    id: 'pre-university',
    period: 'Completed Prior to B.Tech',
    degree: 'Higher Secondary / Pre-University (12th)',
    field: 'Science Stream (PCM + Computer Science)',
    institution: 'Senior Secondary Board',
    location: 'India',
    status: 'Completed',
    description:
      'Built strong analytical and mathematical foundations alongside early exposure to programming logic and computing fundamentals.',
    coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science Basics'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used for systems logic, scripting, and problem solving',
    icon: 'Code2',
    skills: [
      {
        name: 'C Programming',
        level: 88,
        tag: 'Core',
        note: 'Pointers, arrays, structures, file handling & memory logic',
      },
      {
        name: 'Python',
        level: 85,
        tag: 'Core',
        note: 'Scripting, automation, OOP, problem solving & data handling',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Building structured, accessible, and responsive user interfaces',
    icon: 'Globe',
    skills: [
      {
        name: 'HTML5',
        level: 90,
        tag: 'Frontend',
        note: 'Semantic markup, forms, accessibility & document architecture',
      },
      {
        name: 'CSS3',
        level: 86,
        tag: 'Styling',
        note: 'Flexbox, CSS Grid, responsive media queries & animations',
      },
    ],
  },
  {
    id: 'cs-tools',
    title: 'CS Fundamentals & Workflow',
    subtitle: 'Engineering habits and tools powering everyday development',
    icon: 'Wrench',
    skills: [
      {
        name: 'Data Structures & Logic',
        level: 80,
        tag: 'CSE Core',
        note: 'Arrays, linked lists, stacks, queues & algorithmic thinking',
      },
      {
        name: 'Git, GitHub & VS Code',
        level: 82,
        tag: 'Tooling',
        note: 'Version control, debugging & structured project workflows',
      },
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'JavaScript', 'Python', 'C', 'HTML & CSS'];

export const PROJECTS = [
  {
    id: 'voxread',
    title: 'VoxRead — Assistive Reading Companion',
    category: 'JavaScript',
    year: '2026',
    badge: 'Featured · Accessibility',
    summary:
      'A client-side assistive reading, cross-lingual study, and Text-to-Speech (TTS) web app transforming campus PDFs, exam timetables, and STEM formulas into synchronized audio.',
    description:
      'Built for Campus Accessibility & Inclusion (Problem Statement 37), VoxRead runs 100% in the browser with zero backend servers. It parses PDF, DOCX, and Markdown files locally, normalizes tables and STEM notation for speech, and provides hybrid Web Speech + Piper VITS WASM audio alongside translation, summarization, grounded Q&A, and dyslexia-friendly reading modes.',
    techStack: ['React & Vite', 'JavaScript', 'Tailwind CSS', 'Web Speech & WASM', 'pdfjs-dist'],
    highlights: [
      'Client-side PDF/DOCX parsing with STEM, acronym, and exam table speech normalization',
      'Hybrid TTS engine combining OS Natural Voices, Piper VITS WASM, and offline .wav export',
      'Cross-lingual translation, 3-mode summarization, and grounded "Ask Doubts" BM25 Q&A',
      'Synchronized karaoke highlighting, dyslexia reading ruler, Bionic Reading, and WCAG themes',
    ],
    gradient: 'from-cyan-500/35 via-blue-600/25 to-slate-900',
    githubUrl: 'https://github.com/swarnayashvanth73/Voxread',
    demoUrl: 'https://github.com/swarnayashvanth73/Voxread',
  },
  {
    id: 'algo-study-hub',
    title: 'CSE Study & Snippet Vault',
    category: 'HTML & CSS',
    year: '2026',
    badge: 'Featured Web Project',
    summary:
      'A clean, responsive multi-page reference site built purely with semantic HTML5 and modern CSS Grid/Flexbox to organize C and Python lab notes.',
    description:
      'Designed to help 1st and 2nd year CSE students quickly browse syntax patterns, time-complexity cheat sheets, and lab exercises across mobile and desktop screens without clutter.',
    techStack: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Responsive Design'],
    highlights: [
      'Zero-framework responsive layout with dark & high-contrast typography',
      'CSS-only smooth card transitions and sticky sidebar navigation',
      'Structured code snippet cards for C pointers and Python data structures',
    ],
    gradient: 'from-blue-600/30 via-cyan-500/20 to-slate-900',
    githubUrl: 'https://github.com',
    demoUrl: '#projects',
  },
  {
    id: 'student-record-c',
    title: 'Student Academic Ledger CLI',
    category: 'C',
    year: '2026',
    badge: 'Systems & File I/O',
    summary:
      'A fast, menu-driven command-line application written in C for managing student records, GPA calculation, and persistent binary file storage.',
    description:
      'Built using C structures, dynamic arrays, and binary file operations to handle create, search, sort, and update queries cleanly with input validation.',
    techStack: ['C', 'Structures', 'File Handling', 'Pointers'],
    highlights: [
      'Persistent binary storage with safe record indexing and validation',
      'Fast sorting and binary/linear search across student IDs',
      'Modular header-separated C architecture for clean maintainability',
    ],
    gradient: 'from-cyan-500/30 via-sky-600/20 to-slate-900',
    githubUrl: 'https://github.com',
    demoUrl: '#projects',
  },
  {
    id: 'py-task-analyzer',
    title: 'Smart Study & Task Tracker',
    category: 'Python',
    year: '2026',
    badge: 'Python Automation',
    summary:
      'A Python productivity CLI that tracks daily coding hours, categorizes subject milestones, and exports structured progress reports.',
    description:
      'Developed in Python using modular functions, JSON persistence, and clean CLI formatting to help monitor semester goals, lab submissions, and coding streaks.',
    techStack: ['Python', 'JSON Persistence', 'CLI UX', 'OOP'],
    highlights: [
      'Automated weekly study summaries grouped by CSE subjects',
      'Clean error-tolerant input handling and JSON state backup',
      'Streak calculation and priority deadline alerts',
    ],
    gradient: 'from-indigo-600/30 via-blue-500/20 to-slate-900',
    githubUrl: 'https://github.com',
    demoUrl: '#projects',
  },
  {
    id: 'landing-ui-kit',
    title: 'Minimal UI Component Showcase',
    category: 'HTML & CSS',
    year: '2025',
    badge: 'UI Craft',
    summary:
      'A collection of reusable dark-mode cards, glassmorphism navbars, and pricing/profile layouts crafted solely with HTML and CSS custom properties.',
    description:
      'Created to master CSS architecture, variable theming, hover micro-interactions, and responsive breakpoints before transitioning into component frameworks.',
    techStack: ['HTML5', 'CSS3', 'CSS Variables', 'Keyframe Animations'],
    highlights: [
      'Consistent 8px spacing scale and CSS custom property tokens',
      'Pure CSS hover glow borders and glassmorphic blur layers',
      'Tested across desktop, tablet, and mobile viewports',
    ],
    gradient: 'from-sky-500/30 via-cyan-400/20 to-slate-900',
    githubUrl: 'https://github.com',
    demoUrl: '#projects',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-python',
    title: 'Python Programming & Problem Solving',
    issuer: 'Technical Training / Online Track',
    year: '2026',
    credentialId: 'SY-PY-2026',
    skills: ['Python', 'Functions', 'Data Handling', 'Logic'],
    summary:
      'Completed structured coursework covering Python syntax, control flow, modular functions, file operations, and algorithmic problem solving.',
  },
  {
    id: 'cert-c',
    title: 'C Programming & Data Structures Foundations',
    issuer: 'REVA University / CSE Department Workshop',
    year: '2025',
    credentialId: 'SY-C-2025',
    skills: ['C', 'Pointers', 'Arrays', 'Structs'],
    summary:
      'Hands-on certification focused on memory-efficient C programming, pointer arithmetic, recursion, and foundational data structures.',
  },
  {
    id: 'cert-web',
    title: 'Responsive Web Design (HTML5 & CSS3)',
    issuer: 'Web Development Foundations',
    year: '2025',
    credentialId: 'SY-WEB-2025',
    skills: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
    summary:
      'Validated practical proficiency in building accessible semantic web pages, responsive grid layouts, and clean modern styling.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ach-coding',
    metric: '100+',
    title: 'Coding & Logic Problems Solved',
    context: 'C & Python Practice',
    description:
      'Consistently practiced algorithmic problem solving across arrays, strings, recursion, and foundational data structures.',
    icon: 'Code',
  },
  {
    id: 'ach-hack',
    metric: 'Top Builder',
    title: 'Campus Tech Sprint Participation',
    context: 'REVA University · CSE',
    description:
      'Collaborated with fellow CSE peers in university coding sprints and mini-project showcases to ship working prototypes.',
    icon: 'Trophy',
  },
  {
    id: 'ach-web',
    metric: '4+ Projects',
    title: 'End-to-End Portfolio & CLI Builds',
    context: 'Self-Driven Engineering',
    description:
      'Built multiple structured projects spanning C file systems, Python CLI tools, and responsive HTML/CSS interfaces.',
    icon: 'Award',
  },
];
