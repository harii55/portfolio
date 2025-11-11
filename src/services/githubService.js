const GITHUB_USERNAME = 'harii55';
const GITHUB_API_BASE = 'https://api.github.com';

// Map of repo names to their full data
const repoMapping = {
  'NeroSpatial': {
    title: 'NeroSpatial',
    description: 'Building Spatially Aware AI Companions',
    tags: ['Python', 'FastAPI', 'AI/ML', 'Backend'],
    featured: true,
    status: 'Ongoing',
    website: 'https://nerospatial.com',
    isWebsite: true,
  },
  'AskMyDocs': {
    title: 'AskMyDocs',
    description: 'RAG-powered document Q&A system built with LangChain for intelligent information retrieval',
    tags: ['Python', 'LangChain', 'RAG', 'AI/ML'],
    featured: true,
  },
  'ScholAR-Backend-v0': {
    title: 'ScholAR v0',
    description: 'AI-powered smart glasses backend with WebSockets, OCR, STT, and TTS integration',
    tags: ['Python', 'FastAPI', 'WebSockets', 'AI/ML'],
    featured: true,
  },
  'audio2audio': {
    title: 'Audio2Audio (Gemini Live API)',
    description: 'Real-time audio processing using Gemini Live API with WebSocket integration',
    tags: ['Python', 'WebSockets', 'Gemini Live API'],
    featured: true,
  },
  'Realtime-Chat-app': {
    title: 'Realtime Chat Application',
    description: 'Full-stack real-time chat with React, Node.js, Socket.IO, and MongoDB',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB', 'Full Stack'],
    featured: true,
  },
  'Smart-Attendance-System': {
    title: 'Smart Attendance System',
    description: 'Backend system for smart attendance tracking using Spring Boot and WebSocket',
    tags: ['Spring Boot', 'Java', 'WebSocket', 'PostgreSQL'],
    featured: true,
  },
  'Google-Drive-Clone': {
    title: 'Google Drive Clone',
    description: 'Cloud storage solution mimicking Google Drive functionality',
    tags: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    featured: false,
  },
  'ByteCupids': {
    title: 'ByteCupids',
    description: 'AI Learning Platform built with React TypeScript and Spring Boot',
    tags: ['React', 'TypeScript', 'Spring Boot', 'AI/ML'],
    featured: false,
    orgLink: 'https://github.com/orgs/ByteCupids/repositories',
    isOrg: true,
  },
  'Notes-App': {
    title: 'Notes App',
    description: 'Simple and elegant note-taking application',
    tags: ['React', 'MongoDB', 'JavaScript'],
    featured: false,
  },
  'Random-Password-Generator': {
    title: 'Random Password Generator',
    description: 'Secure password generation tool with customizable options',
    tags: ['JavaScript', 'React'],
    featured: false,
  },
};

export const fetchGitHubProjects = async () => {
  try {
    // Fetch specific repos
    const repoNames = Object.keys(repoMapping);
    const repoPromises = repoNames.map(async (repoName) => {
      const repoInfo = repoMapping[repoName];
      
      // If it's a website-only project, return static data directly
      if (repoInfo.isWebsite) {
        return {
          ...repoInfo,
          github: repoInfo.website,
        };
      }
      
      // If it's an organization link, return static data with the org link
      if (repoInfo.isOrg) {
        return {
          ...repoInfo,
          github: repoInfo.orgLink,
        };
      }
      
      try {
        const response = await fetch(`${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}`);
        if (!response.ok) {
          console.warn(`Failed to fetch ${repoName}, using static data`);
          return {
            ...repoInfo,
            github: `https://github.com/${GITHUB_USERNAME}/${repoName}`,
          };
        }
        const data = await response.json();
        
        return {
          ...repoInfo,
          github: data.html_url,
          stars: data.stargazers_count,
          language: data.language,
        };
      } catch (error) {
        console.error(`Error fetching ${repoName}:`, error);
        return {
          ...repoInfo,
          github: `https://github.com/${GITHUB_USERNAME}/${repoName}`,
        };
      }
    });

    const githubProjects = (await Promise.all(repoPromises)).filter(Boolean);

    // If GitHub API fails completely, return static data
    if (githubProjects.length === 0) {
      console.warn('GitHub API failed, using all static data');
      return Object.entries(repoMapping).map(([repoName, info]) => ({
        ...info,
        github: info.isWebsite ? info.website : info.isOrg ? info.orgLink : `https://github.com/${GITHUB_USERNAME}/${repoName}`,
      }));
    }

    // Return only GitHub projects
    return githubProjects;
  } catch (error) {
    console.error('Error fetching GitHub projects:', error);
    // Return static fallback data
    return Object.entries(repoMapping).map(([repoName, info]) => ({
      ...info,
      github: info.isWebsite ? info.website : `https://github.com/${GITHUB_USERNAME}/${repoName}`,
    }));
  }
};
