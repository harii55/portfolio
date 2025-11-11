import {
  Code,
  Server,
  Database,
  Cloud,
  Terminal,
  Brain,
  BookOpen,
} from 'lucide-react';

export const projectsData = [

  {
    title: 'NeroSpatial',
    description: 'Building Spatially Aware AI Companions',
    tags: ['Python', 'FastAPI', 'AI/ML', 'Backend'],
    featured: true,
    status: 'Ongoing',
    website: 'https://nerospatial.com',
    isWebsite: true,
  },
  {
    title: 'AskMyDocs',
    description: 'RAG-powered document Q&A system built with LangChain.',
    tags: ['Python', 'LangChain', 'RAG', 'AI/ML'],
    featured: true,
  },

  {
    title: 'ScholAR v0',
    description: 'AI-powered smart glasses backend with WebSockets, OCR, STT, and TTS integration',
    tags: ['Python', 'FastAPI', 'WebSockets', 'AI/ML'],
    github: 'https://github.com/harii55/ScholAR-Backend-v0',
    featured: true,
    stars: 1,
  },
  {
    title: 'Audio2Audio (Gemini Live API)',
    description: 'Real-time audio processing using Gemini Live API with WebSocket integration',
    tags: ['Python', 'WebSockets', 'Gemini API'],
    github: 'https://github.com/harii55/audio2audio',
    featured: true,
  },
  {
    title: 'Realtime Chat Application',
    description: 'Full-stack real-time chat with React, Node.js, Socket.IO, and MongoDB',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB', 'Full Stack'],
    github: 'https://github.com/harii55/Realtime-Chat-app',
    featured: true,
    stars: 1,
  },
  {
    title: 'Smart Attendance System',
    description: 'Backend system for smart attendance tracking using Spring Boot and WebSocket',
    tags: ['Spring Boot', 'Java', 'WebSocket', 'PostgreSQL'],
    github: 'https://github.com/harii55/Smart-Attendance-System',
    featured: true,
  },

  {
    title: 'Google Drive Clone',
    description: 'Cloud storage solution mimicking Google Drive functionality',
    tags: ['React', 'Node.js', 'Express.js'],
    github: 'https://github.com/harii55',
  },
  {
    title: 'Random Password Generator',
    description: 'Secure password generation tool with customizable options',
    tags: ['JavaScript'],
    github: 'https://github.com/harii55',
  },
  {
    title: 'Notes App',
    description: 'Simple and elegant note-taking application',
    tags: ['React', 'MongoDB', 'Express.js' , 'Node.js'],
    github: 'https://github.com/harii55',
  },
];

export const skillsData = [
  {
    category: 'Frontend',
    icon: Code,
    technologies: [
      'React.js',
      'JavaScript',
      'TypeScript',
      'Vite',
      'TailwindCSS',
      'Zustand',
      'HTML5',
      'CSS3',
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    technologies: [
      'Node.js',
      'Express.js',
      'Spring Boot',
      'FastAPI',
      'REST',
      'GraphQL',
      'WebSockets',
      'gRPC',
      ],
  },
  {
    category: 'Databases',
    icon: Database,
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Cloud & DevOps',
    icon: Cloud,
    technologies: ['AWS Basics (EC2, S3)', 'Git', 'GitHub', 'Linux (Bash)', 'Postman', 'Docker'],
  },
  {
    category: 'Programming Languages',
    icon: Terminal,
    technologies: ['Java', 'Python'],
  },
  {
    category: 'AI/ML & Integration',
    icon: Brain,
    technologies: ['LLM APIs', 'OCR', 'STT', 'TTS', 'LangChain', 'RAG'],
  },
  {
    category: 'CS Foundations',
    icon: BookOpen,
    technologies: ['DSA', 'System Design', 'OOP', 'OS Basics', 'Computer Networks'],
  },
];
