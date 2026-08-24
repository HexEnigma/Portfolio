export const projects = [
  {
    id: 1,
    title: 'CoLab Studio',
    tagline: 'Collaborative software development workspace',
    description:
      'A collaborative workspace designed to bring project organization, system design, database visualization, documentation, and real-time team communication into one environment.',
    tags: ['Full Stack', 'Backend'],
    tech: [
      { name: 'React', group: 'Frontend' },
      { name: 'Tailwind CSS', group: 'Frontend' },
      { name: 'Zustand', group: 'Frontend' },
      { name: 'React Flow', group: 'Frontend' },
      { name: 'Monaco Editor', group: 'Frontend' },
      { name: 'Django REST Framework', group: 'Backend' },
      { name: 'PostgreSQL', group: 'Database' },
      { name: 'Redis', group: 'Realtime' },
      { name: 'JWT', group: 'Auth' },
      { name: 'Axios', group: 'HTTP' },
    ],
    features: [
      'Collaborative workspace management',
      'Database schema design & visualization',
      'System architecture & diagram editor',
      'Real-time text communication channels',
      'Real-time voice communication',
      'JWT authentication system',
      'Redis-powered real-time infrastructure',
      'Responsive frontend interface',
    ],
    github: 'https://github.com/HexEnigma/CoLab_Studio',
    featured: true,
  },
  {
    id: 2,
    title: 'Habit Tracker',
    tagline: 'Database-driven habit management',
    description:
      'A web application for organizing and tracking daily habits, built with a PHP and MySQL backend. Focuses on clean data modeling and a practical user interface.',
    tags: ['Full Stack'],
    tech: [
      { name: 'PHP', group: 'Backend' },
      { name: 'MySQL', group: 'Database' },
      { name: 'HTML', group: 'Frontend' },
      { name: 'CSS', group: 'Frontend' },
      { name: 'JavaScript', group: 'Frontend' },
    ],
    features: [
      'Daily habit tracking and logging',
      'Database-driven data persistence',
      'Clean and practical interface',
    ],
    github: 'https://github.com/HexEnigma/habit_tracker',
    featured: false,
  },
  {
    id: 3,
    title: 'VidSub Automator',
    tagline: 'Video subtitle processing automation tool',
    description:
      'A Python and FFmpeg automation tool for processing video subtitle workflows. Handles MUX or BURN modes, smart MKV muxing, selective episode joining, and batch processing — all from a terminal interface.',
    tags: ['Backend', 'Automation'],
    tech: [
      { name: 'Python', group: 'Language' },
      { name: 'FFmpeg', group: 'Tool' },
      { name: 'Automation', group: 'Paradigm' },
    ],
    features: [
      'Session-based MUX or BURN subtitle processing',
      'Smart MKV muxing with stream copying',
      'Selective episode joining',
      'Resolution checks and validation',
      'Batch processing support',
    ],
    github: 'https://github.com/HexEnigma/vidsub-automator',
    featured: false,
  },
];

export const filterTabs = ['All', 'Full Stack', 'Backend', 'Automation'];
