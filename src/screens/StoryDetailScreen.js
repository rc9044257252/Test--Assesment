// src/screens/StoryDetailScreen.js

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, SafeAreaView, Share, Dimensions, Linking, Alert,
} from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '../theme';
import { useAuth } from '../context/AuthContext';
import moment from 'moment';

const { width } = Dimensions.get('window');

function PlayIcon() {
  return (
    <View style={{ width: 0, height: 0, borderTopWidth: 14, borderBottomWidth: 14, borderLeftWidth: 22, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: '#fff', marginLeft: 4 }} />
  );
}

export default function StoryDetailScreen({ navigation, route }) {
  const { story } = route.params || {};
  const { user, toggleSaveArticle, toggleLikeArticle } = useAuth();
  const [isLiked, setIsLiked] = useState((user?.likedArticles || []).includes(story?.id));
  const [isSaved, setIsSaved] = useState((user?.savedArticles || []).includes(story?.id));
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 5000 + 200));

  if (!story) {
    return (
      <SafeAreaView style={s.safe}>
        <Text style={{ color: Colors.text, padding: 20 }}>Story not found.</Text>
      </SafeAreaView>
    );
  }

  async function handleLike() {
    const nowLiked = await toggleLikeArticle(story.id);
    setIsLiked(nowLiked);
    setLikeCount(c => nowLiked ? c + 1 : c - 1);
  }

  async function handleSave() {
    const nowSaved = await toggleSaveArticle(story.id);
    setIsSaved(nowSaved);
  }

  async function handleShare() {
    try {
      await Share.share({ message: `${story.title}\n\nRead on BWStory`, url: story.url || '' });
    } catch (e) {}
  }

  function openSource() {
    if (story.url) {
      Linking.openURL(story.url).catch(() => Alert.alert('Cannot open link'));
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />

      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle} numberOfLines={1}>{story.category || 'Story'}</Text>
        <TouchableOpacity style={s.shareBtn} onPress={handleShare}>
          <Text style={{ fontSize: 16 }}>⬆️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* VIDEO PLAYER AREA */}
        <View style={[s.videoArea, { backgroundColor: story.bgColors?.[1] || Colors.surface2 }]}>
          <View style={[StyleSheet.absoluteFill, { backgroundColor: story.bgColors?.[0] || Colors.surface, opacity: 0.5 }]} />
          <View style={s.glow1} />
          <View style={s.glow2} />
          <TouchableOpacity style={s.bigPlayBtn} activeOpacity={0.8}>
            <PlayIcon />
          </TouchableOpacity>
          <View style={s.videoBadge}>
            <Text style={s.videoBadgeTxt}>{story.duration}</Text>
          </View>
          <View style={s.videoSourceBadge}>
            <Text style={s.videoSourceTxt}>{story.source?.name || 'BWStory'}</Text>
          </View>
        </View>

        {/* CONTENT */}
        <View style={s.content}>
          {/* Category tag */}
          <Text style={[s.catTag, { color: story.categoryColor || Colors.accent }]}>
            {(story.category || '').toUpperCase()}
          </Text>

          {/* Title */}
          <Text style={s.title}>{story.title}</Text>

          {/* Meta row */}
          <View style={s.metaRow}>
            <View style={s.sourceAv}>
              <Text style={{ fontSize: 10, color: '#fff', fontWeight: '700' }}>
                {(story.source?.name || 'BW')[0].toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.sourceName}>{story.source?.name || 'BWStory'}</Text>
              <Text style={s.publishTime}>{moment(story.publishedAt).format('DD MMM YYYY · hh:mm A')}</Text>
            </View>
            <View style={s.viewsBadge}>
              <Text style={s.viewsTxt}>👁 {story.views}</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={s.divider} />

          {/* Description */}
          <Text style={s.description}>
            {story.description || story.title}
          </Text>
          {story.content && story.content !== story.description && (
            <Text style={s.body}>{story.content.replace(/\[\+\d+ chars\]/, '')}</Text>
          )}

          {/* Read full article */}
          <TouchableOpacity style={s.readMoreBtn} onPress={openSource}>
            <Text style={s.readMoreTxt}>Read Full Article →</Text>
          </TouchableOpacity>

          {/* Tags */}
          <View style={s.tagsRow}>
            {['News', story.category || 'India', story.source?.name || 'BWStory'].map((tag, i) => (
              <View key={i} style={s.tag}>
                <Text style={s.tagTxt}>#{tag.replace(/\s/g, '')}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM ACTION BAR */}
      <View style={s.actionBar}>
        <TouchableOpacity style={s.actionBtn} onPress={handleLike}>
          <Text style={[s.actionIcon, isLiked && { color: Colors.accent }]}>
            {isLiked ? '❤️' : '🤍'}
          </Text>
          <Text style={[s.actionLbl, isLiked && { color: Colors.accent }]}>
            {likeCount >= 1000 ? `${(likeCount / 1000).toFixed(1)}K` : likeCount}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.actionBtn}>
          <Text style={s.actionIcon}>💬</Text>
          <Text style={s.actionLbl}>{Math.floor(Math.random() * 500 + 10)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.actionBtn} onPress={handleSave}>
          <Text style={[s.actionIcon, isSaved && { color: Colors.accent }]}>
            {isSaved ? '🔖' : '📌'}
          </Text>
          <Text style={[s.actionLbl, isSaved && { color: Colors.accent }]}>
            {isSaved ? 'Saved' : 'Save'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.actionBtn} onPress={handleShare}>
          <Text style={s.actionIcon}>↗️</Text>
          <Text style={s.actionLbl}>Share</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, gap: 10 },
  backBtn: { width: 36, height: 36, borderRadius: Radius.sm, backgroundColor: Colors.surface2, justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 22, color: Colors.text, marginTop: -2 },
  headerTitle: { flex: 1, fontSize: FontSize.md, fontWeight: FontWeight.semibold, color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  shareBtn: { width: 36, height: 36, borderRadius: Radius.sm, backgroundColor: Colors.surface2, justifyContent: 'center', alignItems: 'center' },
  videoArea: { width, height: width * 0.58, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  glow1: { position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(255,61,90,0.15)', top: -20, left: -20 },
  glow2: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,140,66,0.12)', bottom: -10, right: 10 },
  bigPlayBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)', justifyContent: 'center', alignItems: 'center' },
  videoBadge: { position: 'absolute', bottom: 12, right: 14, backgroundColor: 'rgba(0,0,0,0.72)', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  videoBadgeTxt: { color: '#fff', fontSize: 11, fontWeight: FontWeight.medium },
  videoSourceBadge: { position: 'absolute', top: 12, left: 14, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  videoSourceTxt: { color: '#fff', fontSize: 10 },
  content: { padding: Spacing.xl },
  catTag: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, letterSpacing: 0.7, textTransform: 'uppercase', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: FontWeight.heavy, color: Colors.text, lineHeight: 28, marginBottom: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  sourceAv: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.accent, justifyContent: 'center', alignItems: 'center' },
  sourceName: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold, color: Colors.text },
  publishTime: { fontSize: FontSize.xs, color: Colors.muted, marginTop: 2 },
  viewsBadge: { backgroundColor: Colors.surface2, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border },
  viewsTxt: { fontSize: FontSize.xs, color: Colors.muted },
  divider: { height: 0.5, backgroundColor: Colors.border, marginBottom: 16 },
  description: { fontSize: FontSize.md, color: Colors.textSecondary, lineHeight: 24, marginBottom: 12 },
  body: { fontSize: FontSize.md, color: Colors.muted, lineHeight: 24, marginBottom: 16 },
  readMoreBtn: { padding: Spacing.lg, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, alignItems: 'center', marginBottom: 20 },
  readMoreTxt: { fontSize: FontSize.md, color: Colors.accent, fontWeight: FontWeight.semibold },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 12, paddingVertical: 5, borderRadius: Radius.full },
  tagTxt: { fontSize: FontSize.xs, color: Colors.muted },
  actionBar: { flexDirection: 'row', borderTopWidth: 0.5, borderTopColor: Colors.border, backgroundColor: Colors.surface, paddingVertical: 8, paddingBottom: 12 },
  actionBtn: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: 6 },
  actionIcon: { fontSize: 22 },
  actionLbl: { fontSize: FontSize.xs, color: Colors.muted, fontWeight: FontWeight.medium },
});
