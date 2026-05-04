// src/data/mockData.js

export const categories = [
  { id: '1', label: 'All', active: true },
  { id: '2', label: 'Local', active: false },
  { id: '3', label: 'India', active: false },
  { id: '4', label: 'World', active: false },
  { id: '5', label: 'Politics', active: false },
  { id: '6', label: 'Sports', active: false },
  { id: '7', label: 'Tech', active: false },
  { id: '8', label: 'Crime', active: false },
];

export const featuredStory = {
  id: 'f1',
  tag: '🔥 Trending',
  title: 'Delhi rains cause massive waterlogging, traffic disruption across capital',
  timeAgo: '3 hrs ago',
  views: '2.4M views',
  duration: '2:14',
  bgColors: ['#1a1030', '#2d1020', '#1a0a15'],
};

export const trendingStories = [
  {
    id: 't1',
    category: 'Sports',
    categoryColor: '#3b82f6',
    title: 'India wins T20 series against Australia',
    views: '1.1M',
    duration: '1:45',
    bgColors: ['#0a1a25', '#103050'],
  },
  {
    id: 't2',
    category: 'Politics',
    categoryColor: '#f59e0b',
    title: 'PM addresses nation on infrastructure push',
    views: '890K',
    duration: '0:58',
    bgColors: ['#251a0a', '#503010'],
  },
  {
    id: 't3',
    category: 'Local',
    categoryColor: '#22c55e',
    title: 'Bengaluru startup raises $50M Series B',
    views: '320K',
    duration: '2:30',
    bgColors: ['#0a2518', '#104530'],
  },
  {
    id: 't4',
    category: 'Crime',
    categoryColor: '#ef4444',
    title: 'Cyber fraud network busted in Mumbai',
    views: '540K',
    duration: '1:12',
    bgColors: ['#25100a', '#502010'],
  },
];

export const latestStories = [
  {
    id: 'l1',
    tag: 'Breaking',
    tagColor: '#ff3d5a',
    title: 'Earthquake of 5.2 magnitude hits Uttarakhand, no casualties reported',
    timeAgo: '20 min ago',
    duration: '0:45',
    bgColors: ['#1a1030', '#3d1050'],
  },
  {
    id: 'l2',
    tag: 'Technology',
    tagColor: '#3b82f6',
    title: 'ISRO successfully launches communication satellite into orbit',
    timeAgo: '1 hr ago',
    duration: '1:28',
    bgColors: ['#0a1525', '#102040'],
  },
  {
    id: 'l3',
    tag: 'Entertainment',
    tagColor: '#a855f7',
    title: "Bollywood actor's new film breaks opening day box office records",
    timeAgo: '2 hrs ago',
    duration: '1:05',
    bgColors: ['#200a25', '#451050'],
  },
  {
    id: 'l4',
    tag: 'Sports',
    tagColor: '#3b82f6',
    title: 'Chess Olympiad 2024: India bags gold in both open and women categories',
    timeAgo: '3 hrs ago',
    duration: '2:10',
    bgColors: ['#0a1a25', '#103050'],
  },
  {
    id: 'l5',
    tag: 'Business',
    tagColor: '#22c55e',
    title: 'RBI keeps repo rate unchanged at 6.5%, maintains growth outlook',
    timeAgo: '4 hrs ago',
    duration: '1:50',
    bgColors: ['#0a2518', '#104530'],
  },
];

export const profileData = {
  initials: 'AK',
  name: 'Arjun Kumar',
  handle: '@arjunkumar_bws',
  bio: 'Citizen journalist & storyteller. Covering ground reality from Mumbai & beyond. Spreading truth one video at a time.',
  location: 'Mumbai, Maharashtra',
  stories: '248',
  followers: '12.4K',
  views: '1.8M',
  rating: '4.9★',
};

export const achievements = [
  { id: 'a1', label: 'Top Reporter', color: '#f59e0b', icon: 'star' },
  { id: 'a2', label: 'Verified', color: '#22c55e', icon: 'check-circle' },
  { id: 'a3', label: 'Trending x12', color: '#3b82f6', icon: 'trending-up' },
  { id: 'a4', label: '10K Club', color: '#a855f7', icon: 'users' },
];

export const videoGrid = [
  { id: 'v1', views: '84K', bgColors: ['#1a1030', '#3d1050'] },
  { id: 'v2', views: '210K', bgColors: ['#0a1a25', '#103050'] },
  { id: 'v3', views: '56K', bgColors: ['#251a0a', '#503010'] },
  { id: 'v4', views: '320K', bgColors: ['#0a2518', '#104530'] },
  { id: 'v5', views: '145K', bgColors: ['#25100a', '#502010'] },
  { id: 'v6', views: '92K', bgColors: ['#0a1525', '#102040'] },
  { id: 'v7', views: '178K', bgColors: ['#200a25', '#451050'] },
  { id: 'v8', views: '67K', bgColors: ['#25200a', '#504010'] },
  { id: 'v9', views: '430K', bgColors: ['#0a2015', '#104530'] },
];
