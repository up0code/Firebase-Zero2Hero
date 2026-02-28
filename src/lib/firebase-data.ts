import { Database, ShieldCheck, HardDrive, Code, BarChart, Bug, Bell, Sliders, Brain, Search, Zap } from 'lucide-react';

export const FIREBASE_SERVICES = [
  {
    id: 'firestore',
    title: 'Cloud Firestore',
    icon: Database,
    description: 'Flexible, scalable NoSQL database for mobile and web. Realtime sync and offline support.',
    tag: 'Build',
    color: 'text-orange-500'
  },
  {
    id: 'auth',
    title: 'Authentication',
    icon: ShieldCheck,
    description: 'Drop-in auth with email, Google, Facebook, Apple, and more. Also anonymous auth.',
    tag: 'Build',
    color: 'text-blue-500'
  },
  {
    id: 'storage',
    title: 'Cloud Storage',
    icon: HardDrive,
    description: 'Secure file uploads for images, video, and audio. Backed by Google Cloud.',
    tag: 'Build',
    color: 'text-yellow-500'
  },
  {
    id: 'functions',
    title: 'Cloud Functions',
    icon: Code,
    description: 'Run backend code in response to events without managing servers.',
    tag: 'Build',
    color: 'text-green-500'
  },
  {
    id: 'analytics',
    title: 'Google Analytics',
    icon: BarChart,
    description: 'Free, unlimited reporting on user behavior and conversions.',
    tag: 'Grow',
    color: 'text-cyan-500'
  },
  {
    id: 'crashlytics',
    title: 'Crashlytics',
    icon: Bug,
    description: 'Real-time crash reporting and prioritization to help you stabilize.',
    tag: 'Quality',
    color: 'text-red-500'
  },
  {
    id: 'messaging',
    title: 'Cloud Messaging',
    icon: Bell,
    description: 'Send push notifications and engagement messages at no cost.',
    tag: 'Engage',
    color: 'text-indigo-500'
  },
  {
    id: 'remote-config',
    title: 'Remote Config',
    icon: Sliders,
    description: 'Change app behavior without publishing updates. A/B test features.',
    tag: 'Grow',
    color: 'text-pink-500'
  },
  {
    id: 'gemini',
    title: 'Gemini AI',
    icon: Brain,
    description: 'Integrate Google\'s latest AI models directly with Firebase.',
    tag: 'AI/ML',
    color: 'text-purple-500'
  }
];

export const ROADMAP_STEPS = [
  {
    level: 'Zero',
    icon: '🐣',
    number: '01',
    description: 'Your first steps: project setup, CLI, and emulators.',
    tasks: [
      'Understand BaaS concept',
      'Create Firebase project',
      'Add Firebase to web/mobile',
      'Use Firestore basics (CRUD)',
      'Implement simple Auth'
    ]
  },
  {
    level: 'Intermediate',
    icon: '⚡',
    number: '02',
    description: 'Build real features: security rules, functions, and hosting.',
    tasks: [
      'Composite queries & indexes',
      'Firebase Security Rules',
      'Cloud Functions triggers',
      'Firebase Hosting & Storage',
      'Analytics & Crashlytics'
    ]
  },
  {
    level: 'Hero',
    icon: '🦸',
    number: '03',
    description: 'Advanced patterns: monitoring, BigQuery, and enterprise tools.',
    tasks: [
      'Performance Monitoring & Test Lab',
      'BigQuery data analytics',
      'ML Kit integration',
      'CI/CD with Firebase CLI',
      'Multi-language Functions',
      'Firebase Extensions'
    ]
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'What type of database is Cloud Firestore?',
    options: ['SQL Database', 'NoSQL Document Database', 'Graph Database', 'Time-series Database'],
    correctIndex: 1
  },
  {
    id: 'q2',
    question: 'Which service is used for push notifications?',
    options: ['Cloud Functions', 'Firebase Cloud Messaging (FCM)', 'Remote Config', 'Crashlytics'],
    correctIndex: 1
  },
  {
    id: 'q3',
    question: 'What does BaaS stand for?',
    options: ['Backend as a Service', 'Build as a Service', 'Backend as Software', 'Basic as Service'],
    correctIndex: 0
  },
  {
    id: 'q4',
    question: 'Which tool helps test Firebase locally?',
    options: ['Firebase Test Lab', 'Emulator Suite', 'Local Simulator', 'Dev Console'],
    correctIndex: 1
  },
  {
    id: 'q5',
    question: 'What\'s the main advantage of Firestore over Realtime Database?',
    options: ['Better querying and structuring', 'Lower cost', 'Faster speed', 'More storage'],
    correctIndex: 0
  }
];