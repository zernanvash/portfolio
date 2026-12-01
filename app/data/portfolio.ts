export type ProjectCategory = 'backend' | 'gamedev' | 'software';

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  badge: string;
  badgeTone: 'accent' | 'cyan';
  stack: string[];
  summary: string;
  highlights: string[];
  link?: {
    label: string;
    url: string;
  };
  metrics?: { label: string; value: string }[];
  interactive?: 'menace';
}

export interface Capability {
  num: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EventItem {
  tag: string;
  name: string;
  detail: string;
}

export interface AwardItem {
  rank: string;
  title: string;
  year: string;
  detail?: string;
  featured?: boolean;
}

export const PROFILE = {
  name: 'Zernan Vash',
  fullName: 'Zernan Vash Arive',
  handle: '0xKaiz0',
  domain: 'zernanvash.dev',
  email: 'zernanvasharive16@gmail.com',
  github: 'https://github.com/zernanvash',
  linkedin: 'https://linkedin.com/in/zernan-vash-arive-a1ba27344',
  location: 'Dagupan City, Pangasinan, PH',
  coords: '16.0433° N, 120.3333° E',
  degree: 'BS Computer Science',
  school: 'Universidad de Dagupan',
  scholarship: 'DOST-SEI Merit Scholar',
  eyebrow: 'CS CREDENTIALS & ENGINEERING DOSSIER',
  heroSummary:
    'Computer Science student specializing in backend engineering, systems design, game logic, and cybersecurity. Focused on resilient data models, clean architecture, and verifiable technical work.',
};

export const CAPABILITIES: Capability[] = [
  {
    num: '01',
    title: 'Backend Systems',
    description:
      'Relational schemas in MySQL/SQLite, Go & Laravel REST APIs, local state sync, and headless PDF pipelines.',
  },
  {
    num: '02',
    title: 'Game & AI Systems',
    description:
      'Self-training MENACE reinforcement AIs, RPG progression systems, multiplayer replication, and OpenGL pipelines.',
  },
  {
    num: '03',
    title: 'Software Engineering',
    description:
      'Design patterns, numerical method simulations in C++/Qt, and performance-conscious algorithms.',
  },
  {
    num: '04',
    title: 'Cybersecurity & CTF',
    description:
      'Jeopardy-style CTF competitor: reverse engineering, binary analysis, web exploitation, and defensive hardening.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend & Web',
    items: ['Go', 'PHP', 'Laravel', 'Node.js', 'REST API', 'MySQL', 'SQLite', 'Git'],
  },
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C / C++', 'Solidity', 'x86 ASM', 'Luau'],
  },
  {
    category: 'Graphics & Game Dev',
    items: ['Unity', 'OpenGL', 'Roblox Studio', 'Luau', 'Shaders', 'Matrix Transforms'],
  },
  {
    category: 'Blockchain',
    items: ['Web3.js', 'Viction', 'Smart Contracts', 'NFTs', 'Utility Tokens'],
  },
  {
    category: 'Security',
    items: ['CTF', 'Web Exploit', 'Rev. Eng.', 'Binary Exploit', 'Steganography'],
  },
  {
    category: 'Networking & Systems',
    items: ['TCP/IP', 'Subnetting', 'Cisco PT', 'Linux Admin', 'CCNA'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'juanderquest',
    num: '01',
    title: 'JuanDerQuest',
    subtitle: 'Gamified Web3 Ecotourism Platform',
    category: 'backend',
    badge: '1ST PLACE · HACK THE CHAIN 25.2',
    badgeTone: 'accent',
    stack: ['Go', 'Solidity', 'SQLite', 'REST API', 'Web3.js', 'Viction'],
    summary:
      'Built in 24 hours to win 1st Place at Hack the Chain 25.2 — pairing a Go REST backend with Viction smart contracts for verified eco-action rewards.',
    highlights: [
      'Designed backend API endpoints, SQLite data models, and reward logic for a gamified mobile ecotourism app with token, XP, and soulbound NFT flows.',
      'Developed Viction smart contract features for utility token distribution and NFT badges tied to verified eco-actions.',
      'Shipped end-to-end under 24-hour hackathon constraints and took Champion overall.',
    ],
    metrics: [
      { label: 'Result', value: '1st Place (24h)' },
      { label: 'Chain', value: 'Viction / Solidity' },
      { label: 'Backend', value: 'Go + SQLite' },
    ],
  },
  {
    id: 'lvlup',
    num: '02',
    title: 'LvlUp — Gamified KMS',
    subtitle: 'RPG Skill-Tree Knowledge & Resume Engine',
    category: 'backend',
    badge: 'LIVE DEMO',
    badgeTone: 'cyan',
    stack: ['Laravel 12', 'PHP', 'MySQL', 'Puppeteer', 'Alpine.js'],
    summary:
      'Turns personal learning milestones into an RPG progression system with recursive skill trees, streak multipliers, and automated A4 PDF resume exports.',
    highlights: [
      'Implemented XP scaling, login streak multipliers, achievement triggers, and recursive skill-tree dependencies.',
      'Designed relational MySQL database structures for skill trees, achievements, and user progression telemetry.',
      'Integrated headless Chrome PDF pipeline via Puppeteer and Spatie Browsershot for A4 resume exports.',
    ],
    link: {
      label: 'Launch Live Demo',
      url: 'https://lvlup-v7yh.onrender.com/',
    },
    metrics: [
      { label: 'Engine', value: 'Laravel 12 + MySQL' },
      { label: 'Export', value: 'Headless Chrome A4 PDF' },
      { label: 'System', value: 'Recursive Skill Trees' },
    ],
  },
  {
    id: 'menace-ai',
    num: '03',
    title: 'Tic-Tac-Toe (MENACE AI)',
    subtitle: 'Matchbox Reinforcement Learning Engine',
    category: 'gamedev',
    badge: 'PLAYABLE BELOW · AI',
    badgeTone: 'accent',
    stack: ['Java', 'Reinforcement Learning', 'Game Theory', 'Swing'],
    summary:
      'Inspired by Donald Michie’s 1961 mechanical matchbox computer — an AI that starts knowing nothing and learns optimal play purely from win/loss bead rewards.',
    highlights: [
      'Implemented state-action matchbox tables that dynamically reinforce winning moves (+3) and penalize losing paths (-1).',
      'Built custom Java Swing interface with training statistics and weight inspection.',
      'Try the interactive web port right below to watch its matchbox weights evolve live.',
    ],
    link: {
      label: 'View Java Repo',
      url: 'https://github.com/zernanvash/tic-tac-toe',
    },
    metrics: [
      { label: 'Algorithm', value: 'MENACE RL' },
      { label: 'Reward', value: '+3 Win / +1 Draw / -1 Loss' },
      { label: 'Status', value: 'Interactive Demo Ready' },
    ],
    interactive: 'menace',
  },
  {
    id: 'numerical-solver',
    num: '04',
    title: 'Numerical Method Solver',
    subtitle: 'Desktop Root-Finding & ODE Visualizer',
    category: 'software',
    badge: 'OPEN SOURCE · C++',
    badgeTone: 'cyan',
    stack: ['C++', 'Qt Creator', 'CMake', 'Numerical Methods'],
    summary:
      'Interactive C++ & Qt desktop solver for root-finding equations and initial value ODEs with step-by-step iteration tables and live plots.',
    highlights: [
      'Implements Newton-Raphson tangent line visualization, Bisection, Secant, and RK4 (Runge-Kutta) ODE simulations.',
      'Provides dynamic plotting, iteration breakdowns, and exportable computation reports.',
    ],
    link: {
      label: 'View Source on GitHub',
      url: 'https://github.com/zernanvash/numerical-method-solver',
    },
    metrics: [
      { label: 'Equation', value: 'dy/dt = -0.07*(y - 25)' },
      { label: 'Method', value: 'RK4 / Newton-Raphson' },
      { label: 'Stack', value: 'C++ / Qt / CMake' },
    ],
  },
  {
    id: 'night-shift',
    num: '05',
    title: 'Night Shift: Universidad',
    subtitle: 'Event-Driven Exploration Game on Roblox',
    category: 'gamedev',
    badge: 'PUBLISHED ON ROBLOX',
    badgeTone: 'accent',
    stack: ['Luau', 'Roblox Studio', 'State Machines', 'Lighting FX'],
    summary:
      'Retro-inspired psychological exploration game built in Luau on Roblox featuring checklist-driven state progression and scripted environmental anomalies.',
    highlights: [
      'Engineered a checklist-driven state machine managing chore triggers, anomaly spawns, and progression flags.',
      'Implemented scripted lighting, audio triggers, and post-processing pipelines in Roblox Studio.',
      'Published live on Roblox with complete play-loop scripting.',
    ],
    link: {
      label: 'Play on Roblox',
      url: 'https://www.roblox.com/games/89279983871745',
    },
    metrics: [
      { label: 'Platform', value: 'Roblox (Live)' },
      { label: 'Language', value: 'Luau' },
      { label: 'Core', value: 'Event State Machine' },
    ],
  },
  {
    id: 'quiz-reviewer',
    num: '06',
    title: 'Quiz Reviewer App',
    subtitle: 'Exam Practice Engine for College Block',
    category: 'software',
    badge: 'DEPLOYED · LIVE',
    badgeTone: 'cyan',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
    summary:
      'Custom-built mock examination platform deployed for classmates to drill coursework with timed runs and persistent score tracking.',
    highlights: [
      'Interactive multiple-choice testing with instant feedback, timed exam mode, and local score history.',
      'Built and shipped rapidly for real daily use by a college block.',
    ],
    link: {
      label: 'Open Live App',
      url: 'https://zernanvash.dev/quiz-reviewer/',
    },
  },
  {
    id: 'graphics-engine',
    num: '07',
    title: 'Graphics Engine & Interactive Systems',
    subtitle: 'Low-Level OpenGL & Multiplayer Scripting',
    category: 'gamedev',
    badge: 'LOW-LEVEL SYSTEMS',
    badgeTone: 'cyan',
    stack: ['Java', 'OpenGL', 'Luau', 'Unity', 'Shaders'],
    summary:
      'Custom OpenGL rendering pipelines, matrix transformations, shader experiments, and real-time multiplayer state replication.',
    highlights: [
      'Built Java/OpenGL rendering pipelines with matrix transforms, shaders, and real-time input handling.',
      'Designed multiplayer mechanics with network replication and collision handling.',
      'Optimized rendering geometry and update loops for consistent real-time frame pacing.',
    ],
  },
];

export const EVENTS: EventItem[] = [
  {
    tag: 'NET',
    name: 'APJC NetAcad Riders 2026',
    detail: 'Cisco regional networking and troubleshooting tournament.',
  },
  {
    tag: 'IT',
    name: '13th TOPCIT Philippines',
    detail: 'Practical IT competency assessment covering software engineering and databases.',
  },
  {
    tag: 'CTF',
    name: 'Trend Micro University CTF',
    detail: 'Global virtual cybersecurity CTF involving vulnerability analysis.',
  },
  {
    tag: 'CTF',
    name: 'FIRST CTF for ASEAN Member States',
    detail: 'Regional cybersecurity simulation with multi-nation defense challenges.',
  },
  {
    tag: 'CTF',
    name: 'HackForGov 3 Cyber Range & DCODE UDD',
    detail: 'Cyber range labs, defensive security simulations, and CTF training.',
  },
  {
    tag: 'UNI',
    name: 'SIKAPTala CS & IT Competition (2023–2025)',
    detail: 'University representation and workshops on AI, IoT, and robotics.',
  },
];

export const AWARDS: AwardItem[] = [
  {
    rank: '01',
    title: 'Champion — Hack the Chain 25.2',
    year: '2025',
    detail: '1st Place in a 24-hour blockchain hackathon for JuanDerQuest.',
    featured: true,
  },
  {
    rank: '02',
    title: "2nd Runner-Up — TIMPUYOG 2025 SDG Innovators' Initiatives",
    year: '2025',
    detail: 'Recognition at a sustainability and innovation competition.',
  },
  {
    rank: '03',
    title: '3rd Place — DICT Region 1 HackForGov 4 CTF',
    year: '2025',
    detail: 'Regional government cybersecurity CTF competition.',
  },
  {
    rank: '★',
    title: 'Outstanding Student & Academic Excellence Awardee',
    year: 'AY 2024–2025',
    detail: 'Universidad de Dagupan · 1st Semester',
  },
  {
    rank: '★',
    title: 'Academic Excellence Awardee',
    year: 'AY 2023–2024',
    detail: 'Universidad de Dagupan · 1st Semester',
  },
  {
    rank: '★',
    title: 'DOST-SEI S&T Undergraduate Merit Scholar',
    year: '2023 – Present',
    detail: 'Department of Science and Technology — Science Education Institute',
  },
];
