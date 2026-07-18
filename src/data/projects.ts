import { Project } from '@/types/portfolio';

export const projects: Project[] = [
  {
    id: 'cineverse',
    title: 'CineVerse',
    category: 'Entertainment',
    url: 'https://cineverse-weld-seven.vercel.app/',
    description: 'A modern movie discovery platform with beautiful UI, trending movies, search, detailed movie pages, responsive design, and immersive animations.',
    resultValue: 'Interactive',
    color: '#8b5cf6', // Purple
    secondaryColor: '#4f46e5', // Indigo
    statistics: [
      { label: 'Faster Discovery', value: 300, suffix: '%' },
      { label: 'User Retention', value: 85, suffix: '%' },
      { label: 'Daily Searches', value: 10, suffix: 'k+' }
    ],
    features: [
      'Trending & Popular Movie Discovery',
      'Debounced Search Functionality',
      'Immersive Detailed Movie Pages',
      'Smooth Page Transitions & Animations'
    ]
  },
  {
    id: 'social-post',
    title: 'Social Post',
    category: 'Social Media',
    url: 'https://social-post-pi.vercel.app/',
    description: 'A modern social media platform inspired by Instagram/X featuring authentication, feeds, profiles, likes, comments, responsive UI, and smooth interactions.',
    resultValue: 'Real-time',
    color: '#3b82f6', // Blue
    secondaryColor: '#06b6d4', // Cyan
    statistics: [
      { label: 'Active Users', value: 25, suffix: 'k' },
      { label: 'Daily Posts', value: 120, suffix: 'k+' },
      { label: 'Avg Engagement', value: 4.2, suffix: 'x' }
    ],
    features: [
      'Secure User Authentication',
      'Interactive Activity Feed',
      'User Profiles & Interactions',
      'Real-time Likes & Comments'
    ]
  }
];
