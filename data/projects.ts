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
    id: 'balance-app',
    title: 'Balance App – AI Fitness Tracker',
    description: 'Personalized fitness companion with adaptive workout intelligence and real-time biometrics.',
    fullDescription: 'Balance is a high-polish fitness experience that blends Expo, React Native, and serverless edge functions to deliver hyper-personalized plans. Automated insight pipelines surface recovery scores, adaptive workout blocks, and habit nudges. The result is a 34% lift in weekly active users and a measurable drop in user churn after week three.',
    tags: ['Expo', 'React Native', 'AI Automation', 'Serverless', 'UX Motion'],
    images: [
      'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://balance-frontend.onrender.com',
    featured: true,
  },
  {
    id: 'eventspark',
    title: 'EventSpark – Social Event Booking',
    description: 'Ticketing, discovery, and live analytics for cultural events with real-time demand shaping.',
    fullDescription: 'EventSpark pairs a crisp React front end with automation-first workflows. An orchestration layer syncs inventory, dynamic pricing, and CRM events so organizers can respond in seconds. Micro-interactions, skeletal loading, and cached media keep the UI snappy even on low bandwidth while automated outreach raised organizer conversion by 22%.',
    tags: ['React', 'TypeScript', 'Automation', 'Payments', 'Analytics'],
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://eventspark-vjnm.onrender.com',
    featured: true,
  },
  {
    id: 'jobfix',
    title: 'JobFix – AI-Powered Job Finder',
    description: 'GenAI job matching with recruiter-grade prompts, ATS-friendly resumes, and smart follow-ups.',
    fullDescription: 'JobFix automates career search with an AI inference layer that rewrites resumes, drafts outreach, and ranks leads. Built with TypeScript, modern React patterns, and resilient background queues, the product ships real-time notifications, offline-ready saved roles, and privacy-first telemetry. Candidates report a 2.4x faster interview cycle.',
    tags: ['AI Matching', 'TypeScript', 'React', 'Queues', 'Privacy'],
    images: [
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://jobfix.onrender.com',
    featured: true,
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe – Reactive Game UI',
    description: 'Minimalist multiplayer-ready tic-tac-toe showcasing motion design and resilient state.',
    fullDescription: 'A deceptively simple React game rebuilt as a UX playground. It features buttery animations via Reanimated, optimistic updates for instant turns, and state machines that prevent desyncs. The black-and-white art direction mirrors the portfolio aesthetic while highlighting tight engineering fundamentals.',
    tags: ['React', 'Reanimated', 'Game UI', 'State Machines'],
    images: [
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521737604893-ff8c0e4ba4e6?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://react-tic-tac-toe-b8v0.onrender.com',
    featured: false,
  },
];
