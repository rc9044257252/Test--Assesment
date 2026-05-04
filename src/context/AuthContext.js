// src/context/AuthContext.js

import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const DEFAULT_USER = {
  id: 'user_1',
  name: 'Arjun Kumar',
  handle: '@arjunkumar_bws',
  initials: 'AK',
  bio: 'Citizen journalist & storyteller. Covering ground reality from Mumbai & beyond. Spreading truth one video at a time. 📹',
  location: 'Mumbai, Maharashtra',
  email: 'arjun@bwstory.com',
  isVerified: true,
  stats: {
    stories: 248,
    followers: 12400,
    following: 312,
    views: 1800000,
    rating: 4.9,
  },
  achievements: [
    { id: 'a1', label: 'Top Reporter', color: '#f59e0b', icon: 'star' },
    { id: 'a2', label: 'Verified', color: '#22c55e', icon: 'check-circle' },
    { id: 'a3', label: 'Trending x12', color: '#3b82f6', icon: 'trending-up' },
    { id: 'a4', label: '10K Club', color: '#a855f7', icon: 'users' },
  ],
  savedArticles: [],
  likedArticles: [],
  joinedDate: '2022-01-15',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DEFAULT_USER);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const stored = await AsyncStorage.getItem('bwstory_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Load user error:', e);
    } finally {
      setLoading(false);
    }
  }

  async function updateUser(updates) {
    const updated = { ...user, ...updates };
    setUser(updated);
    await AsyncStorage.setItem('bwstory_user', JSON.stringify(updated));
  }

  async function updateStats(field, delta = 1) {
    const updated = {
      ...user,
      stats: { ...user.stats, [field]: user.stats[field] + delta },
    };
    setUser(updated);
    await AsyncStorage.setItem('bwstory_user', JSON.stringify(updated));
  }

  async function toggleSaveArticle(articleId) {
    const saved = user.savedArticles || [];
    const isSaved = saved.includes(articleId);
    const updated = isSaved
      ? saved.filter(id => id !== articleId)
      : [...saved, articleId];
    await updateUser({ savedArticles: updated });
    return !isSaved;
  }

  async function toggleLikeArticle(articleId) {
    const liked = user.likedArticles || [];
    const isLiked = liked.includes(articleId);
    const updated = isLiked
      ? liked.filter(id => id !== articleId)
      : [...liked, articleId];
    await updateUser({ likedArticles: updated });
    return !isLiked;
  }

  function formatFollowers(n) {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return String(n);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        updateUser,
        updateStats,
        toggleSaveArticle,
        toggleLikeArticle,
        formatFollowers,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
