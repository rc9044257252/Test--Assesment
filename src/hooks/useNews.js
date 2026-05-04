// src/hooks/useNews.js

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  fetchTopHeadlines,
  fetchFeaturedStory,
  fetchTrendingStories,
  fetchLatestStories,
  searchArticles,
} from '../services/api';

// ── useDiscover hook ───────────────────────────────────────────────────────────
export function useDiscover(activeCategory) {
  const [featured, setFeatured] = useState(null);
  const [trending, setTrending] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const abortRef = useRef(false);

  const loadData = useCallback(
    async (isRefresh = false, pageNum = 1) => {
      abortRef.current = false;
      try {
        if (isRefresh) {
          setRefreshing(true);
          setPage(1);
        } else if (pageNum === 1) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }
        setError(null);

        if (pageNum === 1) {
          const [featuredData, trendingData, latestData] = await Promise.all([
            fetchFeaturedStory(),
            fetchTrendingStories(),
            fetchLatestStories(activeCategory, 1),
          ]);
          if (abortRef.current) return;
          setFeatured(featuredData);
          setTrending(trendingData);
          setLatest(latestData);
          setHasMore(latestData.length >= 5);
        } else {
          const moreData = await fetchLatestStories(activeCategory, pageNum);
          if (abortRef.current) return;
          setLatest(prev => [...prev, ...moreData]);
          setHasMore(moreData.length >= 5);
        }
      } catch (e) {
        if (!abortRef.current) setError(e.message);
      } finally {
        if (!abortRef.current) {
          setLoading(false);
          setRefreshing(false);
          setLoadingMore(false);
        }
      }
    },
    [activeCategory],
  );

  useEffect(() => {
    loadData(false, 1);
    return () => { abortRef.current = true; };
  }, [activeCategory]);

  const refresh = () => loadData(true, 1);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      const next = page + 1;
      setPage(next);
      loadData(false, next);
    }
  };

  return {
    featured,
    trending,
    latest,
    loading,
    loadingMore,
    refreshing,
    error,
    hasMore,
    refresh,
    loadMore,
  };
}

// ── useSearch hook ─────────────────────────────────────────────────────────────
export function useSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const debounceRef = useRef(null);

  const search = useCallback((q) => {
    setQuery(q);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!q.trim()) { setResults([]); return; }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchArticles(q);
        setResults(data);
      } catch (e) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);
  }, []);

  return { results, loading, query, search };
}

// ── useUserVideos hook (profile videos tab) ───────────────────────────────────
export function useUserVideos(activeTab) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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

  const loadVideos = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      // Fetch real articles and treat as "user's posted stories"
      const data = await fetchTopHeadlines('general', 1);
      const videoItems = data.map((article, i) => ({
        ...article,
        id: article.id || String(i),
        bgColors: BG_COLORS[i % BG_COLORS.length],
        views: (() => {
          const n = Math.floor(Math.random() * 500 + 50);
          return n >= 1000 ? `${(n / 1000).toFixed(1)}M` : `${n}K`;
        })(),
        duration: `${Math.floor(Math.random() * 3) + 1}:${Math.floor(Math.random() * 59).toString().padStart(2, '0')}`,
        isLiked: false,
        isSaved: false,
      }));
      setVideos(videoItems);
    } catch (e) {
      setVideos([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadVideos();
  }, [activeTab]);

  return { videos, loading, refreshing, refresh: () => loadVideos(true) };
}
