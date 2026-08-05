export const profile = {
  name: 'Siriyala Siva Kumar',
  title: 'Frontend Developer',
  taglines: ['React.js Developer', 'JavaScript & TypeScript', 'Full Stack Builder', 'Problem Solver', 'Hackathon Finalist'],
  email: 'ssthekumar@gmail.com',
  phone: '+91 7013063689',
  linkedin: 'https://linkedin.com/in/siva-kumar',
  github: 'https://github.com/sivakumar-ss',
  location: 'Kadapa, Andhra Pradesh, India',
  summary:
    'Frontend Developer with hands-on expertise in React.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, and REST API integration. Third-year Computer Science student at KSRM College of Engineering with a proven track record building responsive, production-grade web applications using component-driven UI architectures. Experienced in JWT authentication, agile collaboration, and full-stack integration.',
}

export const skills = [
  {
    category: 'Frontend',
    items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Node.js', 'REST APIs', 'Flask', 'Microservices', 'JWT Auth'],
  },
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Snowflake', 'Schema Design', 'Query Optimisation'],
  },
  {
    category: 'Tools & DevOps',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Axios', 'Vite'],
  },
  {
    category: 'AI / Prompt Eng.',
    items: ['Prompt Engineering', 'AI Evaluation', 'OpenAI API', 'NLP Tooling'],
  },
]

export const projects = [
  {
    title: 'Smart College Event Management System',
    description:
      'Full-stack platform with React.js (Vite) frontend featuring responsive UI, dynamic event listings, and real-time slot tracking. Built end-to-end MVP in 24 hours.',
    features: ['Role-Based Access Control (Student / College / Admin)', 'JWT Authentication', 'Event Registration & Category Filtering', 'Real-time Slot Tracking', 'Admin Moderation Dashboard'],
    tech: ['React (Vite)', 'Spring Boot', 'PostgreSQL', 'JWT'],
    github: 'https://github.com/sivakumar-ss',
    highlight: '🏆 Best Backend Architecture — Campus Hackathon 2025',
    color: 'from-[#0A66C2] to-[#2563EB]',
  },
  {
    title: 'ShopEase — Microservices E-Commerce',
    description:
      'Microservices e-commerce platform built in a 10-member agile team with centralised JWT token lifecycle management and Axios-based HTTP service layer.',
    features: ['Role Selector (Customer / Seller / Admin)', 'JWT Token Lifecycle', 'Centralised Axios HTTP Service', 'Reusable Component Architecture'],
    tech: ['React.js', 'Node.js', 'Spring Boot', 'MySQL', 'JWT'],
    github: 'https://github.com/sivakumar-ss',
    color: 'from-[#1D4ED8] to-[#3B82F6]',
  },
  {
    title: 'AI-Powered Resume Screener',
    description:
      'Automated screening tool using OpenAI API that parses PDFs, extracts skills via LLM, and scores them against job descriptions. Reduced manual screening by ~70%.',
    features: ['PDF Parsing & Skill Extraction', 'OpenAI NLP Analysis', 'Match-Score Breakdown', 'Recruiter Dashboard'],
    tech: ['Python', 'Flask', 'OpenAI API', 'PostgreSQL'],
    github: 'https://github.com/sivakumar-ss',
    highlight: '~70% Reduction in Screening Effort',
    color: 'from-[#7C3AED] to-[#A855F7]',
  },
  {
    title: 'Footwear 4U — Full-Stack E-Commerce',
    description:
      'Full-stack e-commerce platform with React frontend and PHP backend. Designed relational schema for products, accounts, and orders with optimised SQL queries.',
    features: ['Product Catalogue Management', 'User Accounts & Auth', 'Order Management', 'Optimised SQL Queries'],
    tech: ['React', 'PHP', 'PostgreSQL', 'MySQL'],
    github: 'https://github.com/sivakumar-ss',
    color: 'from-[#0F766E] to-[#14B8A6]',
  },
  {
    title: 'ServiceNow Leave Management System',
    description:
      'Designed and implemented a Leave Management System in ServiceNow with a focus on automation, security, and a better user experience.',
    features: ['Client Scripts', 'Business Rules', 'UI Policies', 'Workflows', 'ACLs', 'Custom Navigation Menus'],
    tech: ['ServiceNow', 'JavaScript'],
    github: 'https://github.com/sivakumar-ss',
    highlight: 'Enterprise Workflow Automation',
    color: 'from-[#047857] to-[#10B981]',
  },
  {
    title: 'ServiceNow Weather Application',
    description:
      'Developed a Weather Application in ServiceNow by integrating a third-party Weather API to fetch and dynamically display real-time weather information.',
    features: ['Script Includes', 'UI Actions', 'REST API Integration', 'Server-side Scripting'],
    tech: ['ServiceNow', 'REST API', 'JavaScript'],
    github: 'https://github.com/sivakumar-ss',
    color: 'from-[#D97706] to-[#F59E0B]',
  },
]

export const experience = [
  {
    role: 'Python Development Intern',
    company: 'Cognifyz Technologies',
    location: 'Nagpur (Remote)',
    duration: 'Oct 2025 – Present',
    responsibilities: [
      'Developed Python automation scripts and contributed to REST API design, development, testing, and debugging in an agile team.',
      'Managed Git branching strategy, pull requests, and peer code reviews across distributed team members.',
    ],
    tech: ['Python', 'REST APIs', 'Git', 'Agile'],
  },
]

export const education = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'KSRM College of Engineering, Kadapa',
    duration: '2024 – 2027',
    score: 'CGPA: 8.0 / 10.0',
    courses: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Web Technologies', 'Software Engineering', 'Cloud Computing'],
  },
  {
    degree: 'Diploma — Automobile Engineering',
    institution: 'Government Polytechnic College, Kadiri',
    duration: '2021 – 2024',
    score: 'Score: 81%',
    courses: [],
  },
]

export const certifications = [
  { name: 'ServiceNow Certified System Administrator (CSA)', org: 'ServiceNow', icon: '🛠️' },
  { name: 'ServiceNow Certified Application Developer (CAD)', org: 'ServiceNow', icon: '⚙️' },
  { name: 'PCAP-25: Certified Associate in Python Programming', org: 'MISAC, USA', icon: '🐍' },
  { name: 'AI / ML Basics & Prompt Engineering', org: 'Wadhwani BootCamp / Coursera / Google', icon: '🤖' },
  { name: 'Java & Spring Boot Fundamentals', org: 'Udemy / NPTEL', icon: '☕' },
  { name: 'Python Programming', org: 'PrepInsta', icon: '💻' },
]

export const achievements = [
  {
    icon: '🏆',
    title: 'Hackathon Finalist — Best Backend Architecture',
    desc: 'Built Smart College Event Management MVP end-to-end in 24 hours. Recognised for Best Backend Architecture at Campus Hackathon 2025.',
  },
  {
    icon: '🎓',
    title: 'Technical Club Member — KSRMCE',
    desc: 'Organiser for hackathons and coding contests, coordinating participation of 80+ students across technical events.',
  },
  {
    icon: '🌐',
    title: 'Open Source Contributor',
    desc: 'Actively maintain GitHub repositories with documented READMEs and CI-ready project structures.',
  },
  {
    icon: '🧠',
    title: 'Competitive Problem Solver',
    desc: 'Regular practice on LeetCode and HackerRank focusing on Data Structures, OOP, and algorithm optimisation.',
  },
]

export const stats = [
  { label: 'Projects Built', value: '6+' },
  { label: 'Certifications', value: '6' },
  { label: 'Technologies', value: '20+' },
  { label: 'CGPA', value: '8.0' },
]
