import { FaCode, FaDatabase, FaGitAlt, FaLaptopCode, FaNodeJs, FaTools } from 'react-icons/fa'
import { SiExpress, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiPostman } from 'react-icons/si'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const roles = [
  'JavaScript',
  'Node.js',
  'Express.js',
  'MySQL',
  'REST APIs',
]

export const aboutBio =
  "BCA student at GLA University with hands-on backend experience in Node.js, Express.js, MySQL, and RESTful API design. I've built full-stack projects using agile practices - from requirement gathering to deployment. Passionate about clean backend architecture and scalable API design."

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'Java', 'Python', 'HTML5', 'CSS3'],
    icon: SiJavascript,
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful API Design'],
    icon: FaNodeJs,
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB'],
    icon: FaDatabase,
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    icon: FaTools,
  },
  {
    title: 'CS Concepts',
    skills: ['DSA', 'DBMS', 'SDLC', 'Basic NLP'],
    icon: FaCode,
  },
]

export const projects = [
  {
    title: 'Misinformation Analyzer',
    tech: ['Node.js', 'REST API', 'JavaScript', 'NLP'],
    githubUrl: 'https://github.com/chetanyakumar/misinformation-analyzer',
    highlights: [
      'Integrated 3 third-party REST APIs for real-time content fetching and classification.',
      '500+ requests processed during testing with around 80% NLP classification accuracy.',
      'Improved API response speed by 25% through async request management in Node.js.',
    ],
  },
  {
    title: 'Hotel Management System',
    tech: ['Node.js', 'Express.js', 'MySQL', 'REST API'],
    githubUrl: 'https://github.com/chetanyakumar/hotel-management-system',
    highlights: [
      'Built a full-stack app for users, bookings, and transaction flows.',
      'Implemented 10+ RESTful CRUD endpoints secured with JWT authentication.',
      'Designed a normalized MySQL schema (5+ tables) and improved query efficiency by 30%.',
    ],
  },
]

export const experience = [
  {
    period: 'Jan 2025 - Present',
    role: 'Freelance Backend Developer',
    company: 'Self-Employed (Remote)',
    bullets: [
      'Built REST API solutions for small clients using Node.js, Express.js, and MySQL.',
      'Worked through full SDLC: requirement gathering, schema design, API testing with Postman, and Git/GitHub delivery.',
      'Delivered 2 projects with clean and modular backend architecture.',
    ],
  },
]

export const education = [
  {
    degree: 'BCA',
    institution: 'GLA University, Mathura',
    period: '2024-2027',
    coursework: 'DSA, DBMS, Computer Networks, OS, Software Engineering',
    icon: FaLaptopCode,
  },
  {
    degree: 'Intermediate (10+2)',
    institution: 'Kahna Makhna Public School, Mathura',
    period: 'May 2024',
    coursework: '',
    icon: FaGitAlt,
  },
]

export const contactDetails = {
  email: 'Chetanyakumar753@gmail.com',
  phone: '+91 82736 36942',
  github: 'https://github.com/chetanyakumar',
  linkedin: 'https://linkedin.com/in/chetanya-kumar',
  location: 'Mathura, India',
}
