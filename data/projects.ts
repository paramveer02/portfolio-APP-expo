export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  images: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration',
    fullDescription: 'A comprehensive e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, order management, and admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    images: [
      'https://picsum.photos/400/300?random=1',
      'https://picsum.photos/400/300?random=2',
      'https://picsum.photos/400/300?random=3',
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: '2',
    title: 'Social Media Dashboard',
    description: 'Real-time analytics dashboard for social media metrics',
    fullDescription: 'A modern analytics dashboard that aggregates data from multiple social media platforms. Built with Next.js and TypeScript, featuring real-time updates, interactive charts, and comprehensive reporting tools.',
    tags: ['Next.js', 'TypeScript', 'Chart.js', 'PostgreSQL'],
    images: [
      'https://picsum.photos/400/300?random=4',
      'https://picsum.photos/400/300?random=5',
    ],
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '3',
    title: 'Task Management App',
    description: 'Collaborative task management with real-time updates',
    fullDescription: 'A robust task management application with real-time collaboration features. Users can create projects, assign tasks, set deadlines, and track progress. Built with Django REST framework and React Native.',
    tags: ['Django', 'Python', 'React Native', 'WebSocket'],
    images: [
      'https://picsum.photos/400/300?random=6',
      'https://picsum.photos/400/300?random=7',
      'https://picsum.photos/400/300?random=8',
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
  },
  {
    id: '4',
    title: 'AI-Powered Chatbot',
    description: 'Intelligent chatbot with natural language processing',
    fullDescription: 'An AI-powered chatbot leveraging OpenAI GPT models for natural conversations. Features context awareness, multi-language support, and integration with various messaging platforms.',
    tags: ['Python', 'OpenAI', 'Flask', 'NLP'],
    images: [
      'https://picsum.photos/400/300?random=9',
      'https://picsum.photos/400/300?random=10',
    ],
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '5',
    title: 'Weather Forecast App',
    description: 'Beautiful weather app with location-based forecasts',
    fullDescription: 'A sleek weather forecasting application with accurate predictions, interactive maps, and personalized weather alerts. Built with Expo and integrated with multiple weather APIs for reliable data.',
    tags: ['Expo', 'React Native', 'TypeScript', 'API Integration'],
    images: [
      'https://picsum.photos/400/300?random=11',
      'https://picsum.photos/400/300?random=12',
      'https://picsum.photos/400/300?random=13',
    ],
    liveUrl: 'https://example.com',
    featured: false,
  },
  {
    id: '6',
    title: 'Portfolio Website Builder',
    description: 'Drag-and-drop portfolio builder for developers',
    fullDescription: 'A powerful portfolio builder that lets developers create stunning portfolio websites without coding. Features include drag-and-drop interface, custom themes, responsive design, and SEO optimization.',
    tags: ['React', 'Node.js', 'MongoDB', 'AWS'],
    images: [
      'https://picsum.photos/400/300?random=14',
      'https://picsum.photos/400/300?random=15',
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: '7',
    title: 'Fitness Tracker',
    description: 'Track workouts and monitor health metrics',
    fullDescription: 'A comprehensive fitness tracking app that monitors workouts, nutrition, and health metrics. Includes workout plans, progress tracking, and integration with wearable devices.',
    tags: ['React Native', 'Firebase', 'HealthKit', 'TypeScript'],
    images: [
      'https://picsum.photos/400/300?random=16',
      'https://picsum.photos/400/300?random=17',
      'https://picsum.photos/400/300?random=18',
    ],
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    id: '8',
    title: 'Video Streaming Platform',
    description: 'Custom video streaming service with CDN integration',
    fullDescription: 'A scalable video streaming platform with adaptive bitrate streaming, content management, user subscriptions, and analytics. Built with modern cloud infrastructure for optimal performance.',
    tags: ['Node.js', 'AWS', 'React', 'CDN', 'HLS'],
    images: [
      'https://picsum.photos/400/300?random=19',
      'https://picsum.photos/400/300?random=20',
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
];
