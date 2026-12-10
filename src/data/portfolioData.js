import farmTwinPreview from '../assets/images/dark_farm_twin_preview_1796905403695.jpg';
import zepgoPreview from '../assets/images/dark_zepgo_preview_1796905402654.jpg';
import swiggyReviewPreview from '../assets/images/dark_swiggy_nlp_preview_1796905402893.jpg';

export const BRAND = {
  mark: 'PREETHI',
  tagline: 'Turning ideas into intelligent, human-centered software and AI systems.',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
];

export const FOOTER_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: 'PREETHI R.',
  role: 'AI & DATA SCIENCE STUDENT',
  headline: 'Turning Ideas Into Intelligent Solutions.',
  description:
    'I am an Artificial Intelligence and Data Science student passionate about building intelligent applications using AI, Machine Learning and modern technologies.',
  location: 'Trichy, Tamil Nadu, India.',
  portrait: {
    src: '/images/preethi-portrait.jpg',
    alt: 'Portrait of Preethi R, AI and Data Science student',
  },
  academicProfile: {
    heading: 'Academic Profile',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    institution: 'V.S.B. Engineering College, Karur',
    timeline: 'Expected 2028 · CGPA 8.31',
    focus: 'Human-Centered AI, Machine Learning & Modern Software',
  },
  resume: {
    url: '/preethi-resume.pdf',
    filename: 'preethi-resume.pdf',
    label: 'Download Resume',
  },
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/preethi1918',
    href: 'https://github.com/preethi1918',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/preethi-ravi-6-bb558332',
    href: 'https://linkedin.com/in/preethi-ravi-6-bb558332',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/preethi_1801',
    href: 'https://leetcode.com/u/preethi_1801',
  },
];

export const ABOUT_DATA = {
  heading: 'Engineering intelligent systems with human-centered clarity.',
  summaryFacts: [
    { label: 'Program', value: 'B.Tech AI & Data Science' },
    { label: 'Institution', value: 'V.S.B. Engineering College, Karur' },
    { label: 'Location', value: 'Trichy, Tamil Nadu, India' },
  ],
  paragraphs: [
    "I'm Preethi R, a B.Tech Artificial Intelligence and Data Science student at V.S.B. Engineering College, Karur.",
    'I have a strong interest in Human-Centered Artificial Intelligence, Machine Learning, and Human-AI Interaction—designing systems where predictive intelligence pairs naturally with intuitive interfaces.',
    'From agricultural digital twins and EV range prediction engines to retrieval-based NLP analytics, I enjoy taking ideas from data exploration through to working full-stack software.',
  ],
  highlights: [
    {
      index: '01',
      label: 'Core Discipline',
      value: 'Artificial Intelligence, Machine Learning & Data Science',
    },
    {
      index: '02',
      label: 'Engineering Focus',
      value: 'Full-Stack Web Apps, API Design & Retrieval Analytics',
    },
    {
      index: '03',
      label: 'Objective',
      value: 'Practical, reliable technology built for real-world impact',
    },
  ],
};

export const EDUCATION_LIST = [
  {
    id: 'vsb-engineering-college',
    index: '01',
    institution: 'V.S.B. Engineering College',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    period: 'Expected 2028',
    metric: 'CGPA 8.31',
    location: 'Karur, Tamil Nadu, India',
  },
  {
    id: 'st-annes-school',
    index: '02',
    institution: "St. Anne's Girls Higher Secondary School",
    degree: 'Higher Secondary Certificate (HSC)',
    period: 'HSC',
    metric: '83.3%',
    location: '',
  },
  {
    id: 'little-flower-school',
    index: '03',
    institution: 'Little Flower Higher Secondary School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    period: 'SSLC',
    metric: '85%',
    location: '',
  },
];

export const SKILL_FILTER_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming Languages' },
  { id: 'databases', label: 'Databases' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'tools', label: 'Developer Tools' },
];

export const SKILLS_LIST = [
  {
    id: 'java',
    name: 'Java',
    categoryId: 'programming',
    categoryLabel: 'Programming Languages',
    context: 'Object-oriented systems & backend services',
  },
  {
    id: 'python',
    name: 'Python',
    categoryId: 'programming',
    categoryLabel: 'Programming Languages',
    context: 'Machine learning, NLP & data pipelines',
  },
  {
    id: 'c',
    name: 'C',
    categoryId: 'programming',
    categoryLabel: 'Programming Languages',
    context: 'Foundational algorithms & structured logic',
  },
  {
    id: 'sql',
    name: 'SQL',
    categoryId: 'databases',
    categoryLabel: 'Databases',
    context: 'Relational querying & analytical joins',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    categoryId: 'databases',
    categoryLabel: 'Databases',
    context: 'Structured schema & transactional storage',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    categoryId: 'databases',
    categoryLabel: 'Databases',
    context: 'Flexible document-based data modeling',
  },
  {
    id: 'excel',
    name: 'Excel',
    categoryId: 'data-analytics',
    categoryLabel: 'Data Analytics',
    context: 'Data cleaning & exploratory spreadsheets',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    categoryId: 'data-analytics',
    categoryLabel: 'Data Analytics',
    context: 'Interactive dashboards & visual trends',
  },
  {
    id: 'react',
    name: 'React.js',
    categoryId: 'frameworks',
    categoryLabel: 'Frameworks',
    context: 'Modular component-driven interfaces',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    categoryId: 'frameworks',
    categoryLabel: 'Frameworks',
    context: 'High-performance Python ML & REST APIs',
  },
  {
    id: 'git',
    name: 'Git',
    categoryId: 'tools',
    categoryLabel: 'Developer Tools',
    context: 'Version control & branching workflows',
  },
  {
    id: 'github',
    name: 'GitHub',
    categoryId: 'tools',
    categoryLabel: 'Developer Tools',
    context: 'Source hosting & collaborative engineering',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    categoryId: 'tools',
    categoryLabel: 'Developer Tools',
    context: 'Primary IDE, debugging & extensions',
  },
];

export const PROJECTS_DATA = {
  heading: 'Featured systems & applied AI builds.',
  subtitle: 'End-to-end machine learning, retrieval-augmented analytics, and modern web applications engineered for practical challenges.',
  items: [
    {
      id: 'farm-twin-ai',
      number: '01',
      title: 'Farm Twin AI',
      category: 'AI Agriculture Platform',
      description:
        'An AI agriculture platform for crop prediction, plant disease detection, smart irrigation planning, and profit estimation powered by agricultural and environmental data.',
      technologies: ['Python', 'React.js', 'Java', 'Spring Boot', 'FastAPI', 'H2 Database'],
      githubUrl: 'https://github.com/preethi1918',
      liveUrl: '',
      image: {
        src: farmTwinPreview,
        alt: 'Farm Twin AI dark-mode precision agriculture interface preview',
        subtitle: 'Crop Prediction · Disease Detection · Smart Irrigation · Profit Estimation',
      },
    },
    {
      id: 'zepgo',
      number: '02',
      title: 'ZepGO',
      category: 'AI EV Navigation Platform',
      description:
        'An AI-powered EV navigation platform featuring dynamic range prediction across battery state, traffic, weather, and road conditions with smart charging station recommendations.',
      technologies: [
        'React.js',
        'Python',
        'FastAPI',
        'Firebase',
        'Gemini API',
        'Google Maps API',
        'Scikit-learn',
      ],
      githubUrl: 'https://github.com/preethi1918',
      liveUrl: '',
      image: {
        src: zepgoPreview,
        alt: 'ZepGO dark-mode EV smart navigation and range prediction preview',
        subtitle: 'Range Prediction · Smart Charging Recommendations',
      },
    },
    {
      id: 'swiggy-review-intelligence',
      number: '03',
      title: 'Swiggy Review Intelligence',
      category: 'NLP & FAISS Retrieval Analytics',
      description:
        'An AI customer review intelligence platform that performs sentiment analysis, groups recurring feedback patterns, and surfaces actionable insights via NLP and FAISS semantic search.',
      technologies: ['Python', 'Streamlit', 'NLP', 'FAISS', 'Sentence Transformers'],
      githubUrl: 'https://github.com/preethi1918',
      liveUrl: '',
      image: {
        src: swiggyReviewPreview,
        alt: 'Swiggy Review Intelligence dark-mode NLP sentiment and FAISS analytics preview',
        subtitle: 'Sentiment Analysis · NLP · FAISS Semantic Retrieval',
      },
    },
  ],
};

export const EXPERIENCE_DATA = {
  heading: 'Internships & industry programs.',
  items: [
    {
      id: 'infosys-springboard',
      index: '01',
      company: 'Infosys Springboard',
      role: 'Software Development Intern',
      duration: 'January 2026 – March 2026',
      description:
        'Worked on frontend performance testing, market trend analysis, and consumer sentiment analysis using AI and data analytics techniques.',
    },
    {
      id: 'vdart-academy',
      index: '02',
      company: 'VDart Academy',
      role: 'Data Analytics Intern',
      duration: 'June 2026 – July 2026',
      description:
        'Worked with Python, SQL, and Excel for data cleaning and exploratory data analysis. Built interactive Power BI dashboards to surface trends and support data-driven decisions.',
    },
    {
      id: 'smartbridge',
      index: '03',
      company: 'SmartBridge',
      role: 'Pega-sponsored National Internship Program',
      duration: '',
      description: '',
    },
  ],
};

export const CERTIFICATIONS_LIST = [
  {
    id: 'nptel-cloud-computing',
    index: '01',
    issuer: 'NPTEL',
    title: 'NPTEL Cloud Computing Elite',
    detail: 'Elite · 70%',
  },
  {
    id: 'iot-future-skills',
    index: '02',
    issuer: 'Future Skills',
    title: 'Future Skills IoT',
    detail: 'Verified Certification',
  },
  {
    id: 'smartbridge-internship',
    index: '03',
    issuer: 'SmartBridge',
    title: 'SmartBridge',
    detail: 'Pega-sponsored National Internship Program',
  },
  {
    id: 'infosys-python-ds',
    index: '04',
    issuer: 'Infosys Springboard',
    title: 'Infosys Springboard Python for Data Science',
    detail: 'Verified Certification',
  },
];

export const ACHIEVEMENTS_DATA = {
  heading: 'Awards & competitions.',
  items: [
    {
      id: 'e-mobility-hackathon',
      index: '01',
      event: 'E-Mobility Hackathon',
      achievement: 'Overall Runner Up',
      highlightMetric: '₹10,000 Prize',
      details: [
        { label: 'Project', value: 'ZepGO' },
        { label: 'Reward', value: '₹10,000 cash prize' },
      ],
      featured: true,
    },
    {
      id: 'think-big-paper',
      index: '02',
      event: 'Think Big Paper Presentation',
      achievement: 'First Prize',
      highlightMetric: '1st Place',
      details: [{ label: 'Topic', value: 'AI Powered Smart Navigation' }],
      featured: false,
    },
    {
      id: 'innovision-2026',
      index: '03',
      event: 'Innovision 2026',
      achievement: 'Second Prize',
      highlightMetric: '2nd Place',
      details: [{ label: 'Category', value: 'Paper Presentation · AI' }],
      featured: false,
    },
  ],
};

export const CONTACT_DATA = {
  heading: "Let's build something meaningful together.",
  description:
    "I'm open to connecting on AI engineering internships, machine learning research, and collaborative software development projects.",
  email: 'preethiravi981@gmail.com',
  location: 'Trichy, Tamil Nadu, India.',
};
