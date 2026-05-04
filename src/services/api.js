// src/services/api.js
// Uses NewsAPI.org for real dynamic news data
// Get free API key at: https://newsapi.org/register

import axios from 'axios';

// ── CONFIG ─────────────────────────────────────────────────────────────────────
// Replace with your NewsAPI key from https://newsapi.org/register (free)
const NEWS_API_KEY = 'YOUR_NEWSAPI_KEY_HERE';
const NEWS_BASE_URL = 'https://newsapi.org/v2';

// GNews API (alternative free option - 100 requests/day free)
// Get key at: https://gnews.io/
const GNEWS_API_KEY = 'YOUR_GNEWS_KEY_HERE';
const GNEWS_BASE_URL = 'https://gnews.io/api/v4';

// ── AXIOS INSTANCE ─────────────────────────────────────────────────────────────
const newsApi = axios.create({
  baseURL: NEWS_BASE_URL,
  timeout: 10000,
  headers: {
    'X-Api-Key': NEWS_API_KEY,
  },
});

const gnewsApi = axios.create({
  baseURL: GNEWS_BASE_URL,
  timeout: 10000,
});

// ── FALLBACK DATA (shown when API key not set) ─────────────────────────────────
const FALLBACK_ARTICLES = [
  {
    id: '1',
    title: 'India wins T20 World Cup 2024 in dramatic final against South Africa',
    description: 'Team India clinched the T20 World Cup title after a thrilling last-over finish at Kensington Oval, Barbados.',
    source: { name: 'NDTV Sports' },
    author: 'Rahul Sharma',
    publishedAt: new Date(Date.now() - 1800000).toISOString(),
    urlToImage: null,
    category: 'Sports',
    categoryColor: '#3b82f6',
    views: '2.4M',
    duration: '2:14',
    bgColors: ['#0a1a25', '#103050'],
    url: 'https://ndtv.com',
  },
  {
    id: '2',
    title: 'Budget 2024: Middle class gets major tax relief, new slab announced',
    description: 'Finance Minister announced sweeping changes to income tax slabs giving relief to salaried class.',
    source: { name: 'Economic Times' },
    author: 'Priya Mehta',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    urlToImage: null,
    category: 'Politics',
    categoryColor: '#f59e0b',
    views: '1.8M',
    duration: '3:20',
    bgColors: ['#251a0a', '#503010'],
    url: 'https://economictimes.com',
  },
  {
    id: '3',
    title: 'ISRO Chandrayaan-4 mission gets green light from government',
    description: 'India to launch its fourth lunar mission with sample return capability by 2027.',
    source: { name: 'The Hindu' },
    author: 'Dr. Kavita Rao',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    urlToImage: null,
    category: 'Technology',
    categoryColor: '#22c55e',
    views: '890K',
    duration: '1:45',
    bgColors: ['#0a2518', '#104530'],
    url: 'https://thehindu.com',
  },
  {
    id: '4',
    title: 'Mumbai rains: City receives highest single-day rainfall in 10 years',
    description: 'Heavy rainfall lashes Mumbai causing massive waterlogging across the city.',
    source: { name: 'Mumbai Mirror' },
    author: 'Amit Patil',
    publishedAt: new Date(Date.now() - 900000).toISOString(),
    urlToImage: null,
    category: 'Local',
    categoryColor: '#22c55e',
    views: '540K',
    duration: '1:12',
    bgColors: ['#1a1030', '#3d1050'],
    url: 'https://mumbaimirror.com',
  },
  {
    id: '5',
    title: 'Sensex crosses 80,000 mark for first time in history',
    description: 'Bombay Stock Exchange benchmark index BSE Sensex breached the historic 80,000 level.',
    source: { name: 'Mint' },
    author: 'Sanjay Gupta',
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    urlToImage: null,
    category: 'Business',
    categoryColor: '#a855f7',
    views: '1.2M',
    duration: '2:05',
    bgColors: ['#200a25', '#451050'],
    url: 'https://livemint.com',
  },
  {
    id: '6',
    title: 'Earthquake of 5.2 magnitude hits Uttarakhand, no casualties',
    description: 'Tremors felt across Dehradun and nearby areas early morning, NDRF put on alert.',
    source: { name: 'Hindustan Times' },
    author: 'Suresh Kumar',
    publishedAt: new Date(Date.now() - 1200000).toISOString(),
    urlToImage: null,
    category: 'Breaking',
    categoryColor: '#ff3d5a',
    views: '320K',
    duration: '0:45',
    bgColors: ['#25100a', '#502010'],
    url: 'https://hindustantimes.com',
  },
  {
    id: '7',
    title: 'Bengaluru startup raises $200M, becomes latest unicorn',
    description: 'Fintech startup from Bengaluru joins the unicorn club with massive Series D funding.',
    source: { name: 'YourStory' },
    author: 'Nisha Patel',
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    urlToImage: null,
    category: 'Tech',
    categoryColor: '#3b82f6',
    views: '445K',
    duration: '1:30',
    bgColors: ['#0a1525', '#102040'],
    url: 'https://yourstory.com',
  },
  {
    id: '8',
    title: 'Bollywood box office: Stree 2 shatters all opening day records',
    description: "Shraddha Kapoor starrer Stree 2 opens to massive numbers, beating Baahubali 2's record.",
    source: { name: 'Bollywood Hungama' },
    author: 'Ravi Singh',
    publishedAt: new Date(Date.now() - 18000000).toISOString(),
    urlToImage: null,
    category: 'Entertainment',
    categoryColor: '#a855f7',
    views: '3.1M',
    duration: '2:50',
    bgColors: ['#25200a', '#504010'],
    url: 'https://bollywoodhungama.com',
  },
  {
    id: '9',
    title: 'Delhi air quality improves to moderate after week of rain',
    description: 'AQI drops to 112 from 280 as continuous rainfall washes away pollutants.',
    source: { name: 'Times of India' },
    author: 'Anjali Verma',
    publishedAt: new Date(Date.now() - 21600000).toISOString(),
    urlToImage: null,
    category: 'Local',
    categoryColor: '#22c55e',
    views: '210K',
    duration: '1:15',
    bgColors: ['#0a2015', '#104530'],
    url: 'https://timesofindia.com',
  },
  {
    id: '10',
    title: 'RBI keeps repo rate unchanged at 6.5% for sixth straight time',
    description: 'Reserve Bank of India monetary policy committee unanimously votes to hold rates.',
    source: { name: 'Business Standard' },
    author: 'Deepak Joshi',
    publishedAt: new Date(Date.now() - 25200000).toISOString(),
    urlToImage: null,
    category: 'Business',
    categoryColor: '#a855f7',
    views: '670K',
    duration: '1:55',
    bgColors: ['#1a1030', '#3d1050'],
    url: 'https://business-standard.com',
  },
];

const BG_COLORS = [
  ['#0a1a25', '#103050'],
  ['#251a0a', '#503010'],
  ['#0a2518', '#104530'],
  ['#25100a', '#502010'],
  ['#200a25', '#451050'],
  ['#0a1525', '#102040'],
  ['#1a1030', '#3d1050'],
  ['#25200a', '#504010'],
  ['#0a2015', '#104530'],
];

const CATEGORY_COLORS = {
  sports: '#3b82f6',
  politics: '#f59e0b',
  technology: '#22c55e',
  local: '#22c55e',
  business: '#a855f7',
  entertainment: '#a855f7',
  breaking: '#ff3d5a',
  crime: '#ef4444',
  world: '#3b82f6',
  health: '#22c55e',
  science: '#06b6d4',
  general: '#9090b0',
};

// ── HELPERS ────────────────────────────────────────────────────────────────────
function enrichArticle(article, index) {
  const bgIndex = index % BG_COLORS.length;
  const cat = (article.category || 'general').toLowerCase();
  const catColor = CATEGORY_COLORS[cat] || CATEGORY_COLORS.general;

  const minutes = Math.floor(Math.random() * 3) + 1;
  const seconds = Math.floor(Math.random() * 59).toString().padStart(2, '0');
  const viewCount = Math.floor(Math.random() * 2000 + 100);
  const viewLabel =
    viewCount >= 1000 ? `${(viewCount / 1000).toFixed(1)}M` : `${viewCount}K`;

  return {
    ...article,
    id: article.url || String(index),
    bgColors: BG_COLORS[bgIndex],
    categoryColor: catColor,
    duration: `${minutes}:${seconds}`,
    views: viewLabel,
  };
}

// ── API CALLS ──────────────────────────────────────────────────────────────────

/**
 * Fetch top headlines for Discover screen
 * @param {string} category - all | sports | politics | technology | business | entertainment
 * @param {number} page
 */
export async function fetchTopHeadlines(category = 'general', page = 1) {
  if (NEWS_API_KEY === 'YOUR_NEWSAPI_KEY_HERE') {
    // Return fallback data filtered by category
    await new Promise(r => setTimeout(r, 600)); // simulate network
    const filtered =
      category === 'general' || category === 'all'
        ? FALLBACK_ARTICLES
        : FALLBACK_ARTICLES.filter(
            a => a.category.toLowerCase() === category.toLowerCase(),
          );
    return filtered.length > 0 ? filtered : FALLBACK_ARTICLES;
  }

  try {
    const params = {
      country: 'in',
      pageSize: 20,
      page,
      ...(category !== 'all' && category !== 'general' && { category }),
    };
    const res = await newsApi.get('/top-headlines', { params });
    return res.data.articles
      .filter(a => a.title && a.title !== '[Removed]')
      .map((a, i) => enrichArticle({ ...a, category }, i));
  } catch (err) {
    console.warn('NewsAPI error, using fallback:', err.message);
    return FALLBACK_ARTICLES;
  }
}

/**
 * Fetch articles by search query
 */
export async function searchArticles(query, page = 1) {
  if (NEWS_API_KEY === 'YOUR_NEWSAPI_KEY_HERE') {
    await new Promise(r => setTimeout(r, 500));
    return FALLBACK_ARTICLES.filter(
      a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        (a.description || '').toLowerCase().includes(query.toLowerCase()),
    );
  }

  try {
    const res = await newsApi.get('/everything', {
      params: {
        q: query,
        language: 'en',
        sortBy: 'publishedAt',
        pageSize: 20,
        page,
      },
    });
    return res.data.articles
      .filter(a => a.title && a.title !== '[Removed]')
      .map((a, i) => enrichArticle(a, i));
  } catch (err) {
    console.warn('Search error:', err.message);
    return [];
  }
}

/**
 * Fetch featured / trending story (most viewed in last 24h)
 */
export async function fetchFeaturedStory() {
  const articles = await fetchTopHeadlines('general', 1);
  return articles[0] || null;
}

/**
 * Fetch trending stories (horizontal scroll)
 */
export async function fetchTrendingStories() {
  const articles = await fetchTopHeadlines('general', 1);
  return articles.slice(1, 6);
}

/**
 * Fetch latest stories (vertical list)
 */
export async function fetchLatestStories(category = 'all', page = 1) {
  const cat = category === 'all' ? 'general' : category;
  const articles = await fetchTopHeadlines(cat, page);
  return articles.slice(page === 1 ? 6 : 0);
}

// ── CATEGORIES ─────────────────────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'local', label: 'Local' },
  { id: 'general', label: 'India' },
  { id: 'world', label: 'World' },
  { id: 'politics', label: 'Politics' },
  { id: 'sports', label: 'Sports' },
  { id: 'technology', label: 'Tech' },
  { id: 'business', label: 'Business' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'crime', label: 'Crime' },
];
