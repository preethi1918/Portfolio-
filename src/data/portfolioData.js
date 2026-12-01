export const BRAND = {
  mark: 'PREETHI',
  tagline: 'Building intelligent solutions for real-world problems.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'HELLO, WELCOME TO MY PORTFOLIO',
  greetingPrefix: "Hi, I'm",
  name: 'Preethi R.',
  title: 'AI & Data Science Student',
  description:
    'I am passionate about building intelligent applications, exploring machine learning and developing practical technology solutions that solve real-world problems.',
  location: 'Trichy, Tamil Nadu, India.',
  portrait: {
    src: '/images/preethi-portrait.jpg',
    alt: 'Professional portrait of Preethi R',
  },
  floatingCard: {
    heading: 'CURRENTLY EXPLORING.',
    content: 'Artificial Intelligence, Machine Learning and Software Development.',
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
  heading: 'A little about me.',
  paragraphs: [
    "I'm Preethi R, a B.Tech Artificial Intelligence and Data Science student at V.S.B. Engineering College, Karur.",
    'I have a strong interest in Human-Centered Artificial Intelligence, Machine Learning and Human-AI Interaction.',
    'I enjoy developing intelligent applications, exploring new technologies and creating practical solutions for real-world problems.',
    'My goal is to grow as a software developer and AI professional while continuously improving my technical and problem-solving skills.',
  ],
  highlights: [
    {
      label: 'EDUCATION',
      value: 'B.Tech Artificial Intelligence and Data Science.',
    },
    {
      label: 'INTERESTS',
      value:
        'Artificial Intelligence, Machine Learning, Software Development and Data Analytics.',
    },
    {
      label: 'CAREER GOAL',
      value: 'Building intelligent and useful technology solutions.',
    },
  ],
};

export const EDUCATION_LIST = [
  {
    id: 'vsb-engineering-college',
    index: '01',
    institution: 'V.S.B. Engineering College',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    period: 'Expected Graduation: 2028',
    metric: 'CGPA: 8.31',
    location: 'Location: Karur, India.',
  },
  {
    id: 'st-annes-school',
    index: '02',
    institution: "St. Anne's Girls Higher Secondary School",
    degree: 'Higher Secondary Education',
    period: '2023 – 2024',
    metric: 'Percentage: 83.3%',
    location: '',
  },
  {
    id: 'little-flower-school',
    index: '03',
    institution: 'Little Flower Higher Secondary School',
    degree: 'SSLC',
    period: '2021 – 2022',
    metric: 'Percentage: 85%',
    location: '',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    items: ['Java', 'Python', 'C'],
  },
  {
    id: 'database',
    index: '02',
    title: 'DATABASE',
    items: ['SQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'data-analytics',
    index: '03',
    title: 'DATA ANALYTICS',
    items: ['Excel', 'Power BI', 'Data Cleaning', 'Exploratory Data Analysis'],
  },
  {
    id: 'frameworks',
    index: '04',
    title: 'FRAMEWORKS',
    items: ['React.js', 'FastAPI'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'TOOLS',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'soft-skills',
    index: '06',
    title: 'SOFT SKILLS',
    items: ['Leadership', 'Adaptability', 'Problem-Solving', 'Team Collaboration'],
  },
];

export const PROJECTS_DATA = {
  heading: "Some things I've built.",
  subtitle: 'Exploring ideas and turning them into practical technology solutions.',
  items: [
    {
      id: 'farm-twin-ai',
      number: '01',
      title: 'FARM TWIN AI',
      category: 'Digital Agriculture Platform',
      description:
        'An AI-powered digital agriculture platform designed to support farmers through crop prediction, plant disease detection, smart irrigation, crop recommendations and profit estimation using agricultural and environmental data.',
      technologies: ['Python', 'React.js', 'Java', 'Spring Boot', 'FastAPI', 'H2 Database'],
      githubUrl: 'https://github.com/preethi1918',
      liveUrl: '',
      image: {
        src: '',
        alt: 'FARM TWIN AI digital agriculture platform interface preview',
        subtitle: 'Crop Prediction · Disease Detection · Smart Irrigation',
      },
    },
    {
      id: 'zepgo',
      number: '02',
      title: 'ZepGO',
      category: 'AI-Powered EV Navigation Platform',
      description:
        'An AI-powered EV navigation platform that predicts vehicle range using battery level, traffic, weather and road conditions. It recommends optimal charging stations based on availability, cost and estimated arrival battery.',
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
        src: '',
        alt: 'ZepGO EV navigation and range prediction platform preview',
        subtitle: 'Range Prediction · Optimal Charging Recommendation',
      },
    },
    {
      id: 'swiggy-review-intelligence',
      number: '03',
      title: 'SWIGGY REVIEW INTELLIGENCE',
      category: 'NLP & Retrieval-Based Analytics',
      description:
        'An AI-based customer review intelligence platform that analyzes customer feedback, identifies sentiment and extracts useful business insights using natural language processing and retrieval-based AI.',
      technologies: ['Python', 'Streamlit', 'NLP', 'FAISS', 'Sentence Transformers'],
      githubUrl: 'https://github.com/preethi1918',
      liveUrl: '',
      image: {
        src: '',
        alt: 'Swiggy Review Intelligence sentiment and insight analytics preview',
        subtitle: 'Sentiment Analysis · FAISS Retrieval Insights',
      },
    },
  ],
};

export const EXPERIENCE_DATA = {
  heading: "Where I've gained experience.",
  items: [
    {
      id: 'infosys-springboard',
      index: '01',
      company: 'Infosys Springboard',
      role: 'Software Development Intern',
      duration: 'January 2026 – March 2026',
      description:
        'Worked on frontend performance testing, market trend analysis and consumer sentiment analysis using AI and data analytics techniques.',
    },
    {
      id: 'vdart-academy',
      index: '02',
      company: 'VDart Academy',
      role: 'Data Analytics Intern',
      duration: 'June 2026 – July 2026',
      description:
        'Worked with Python, SQL and Excel for data cleaning and exploratory data analysis. Developed interactive Power BI dashboards to identify trends and support data-driven decisions.',
    },
    {
      id: 'smartbridge',
      index: '03',
      company: 'SmartBridge',
      role: 'National Internship Program sponsored by Pega.',
      duration: '',
      description: '',
    },
  ],
};

export const ACHIEVEMENTS_DATA = {
  heading: 'Milestones and achievements.',
  items: [
    {
      id: 'e-mobility-hackathon',
      index: '01',
      event: 'E-Mobility Hackathon',
      achievement: 'Overall Runner Up.',
      details: [
        { label: 'Project', value: 'ZepGO – EV Smart App.' },
        { label: 'Prize', value: '₹10,000 cash prize.' },
      ],
      featured: true,
    },
    {
      id: 'think-big-paper',
      index: '02',
      event: 'Think Big Paper Presentation',
      achievement: 'First Prize.',
      details: [{ label: 'Topic', value: 'AI Powered Smart Navigation.' }],
      featured: false,
    },
    {
      id: 'innovision-2026',
      index: '03',
      event: 'Innovision 2026 Paper Presentation',
      achievement: 'Second Prize.',
      details: [{ label: 'Topic', value: 'AI.' }],
      featured: false,
    },
  ],
};

export const CERTIFICATIONS_LIST = [
  {
    id: 'nptel-cloud-computing',
    index: '01',
    title: 'NPTEL – Cloud Computing.',
    detail: 'Elite Certification – 70%.',
    image: {
      src: '',
      alt: 'NPTEL Cloud Computing Elite Certification',
    },
  },
  {
    id: 'iot-future-skills',
    index: '02',
    title: 'Internet of Things – Future Skills.',
    detail: 'Certification',
    image: {
      src: '',
      alt: 'Internet of Things Future Skills Certificate',
    },
  },
  {
    id: 'smartbridge-internship',
    index: '03',
    title: 'SmartBridge Internship.',
    detail: 'National Internship Program sponsored by Pega.',
    image: {
      src: '',
      alt: 'SmartBridge National Internship Program Certificate',
    },
  },
  {
    id: 'infosys-python-ds',
    index: '04',
    title: 'Infosys Springboard – Python for Data Science.',
    detail: 'Certification',
    image: {
      src: '',
      alt: 'Infosys Springboard Python for Data Science Certificate',
    },
  },
];

export const CONTACT_DATA = {
  heading: "Let's build something meaningful together.",
  description:
    "I'm always interested in connecting with people, exploring opportunities and learning about innovative projects.",
  email: 'preethiravi981@gmail.com',
  phone: '+91 6381912603',
  phoneHref: 'tel:+916381912603',
  location: 'Trichy, Tamil Nadu, India.',
};
