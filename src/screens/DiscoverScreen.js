// src/screens/DiscoverScreen.js

import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, StatusBar, SafeAreaView, RefreshControl,
  TextInput, ActivityIndicator,
} from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '../theme';
import { useDiscover, useSearch } from '../hooks/useNews';
import { CATEGORIES } from '../services/api';
import {
  PlayIcon, EyeIcon, ClockIcon, SearchIcon, BellIcon,
  SkeletonCard, EmptyState, ErrorState, Loader,
} from '../components';
import moment from 'moment';

function timeAgo(d) { return d ? moment(d).fromNow() : ''; }

function VideoThumb({ bgColors, style, children }) {
  return (
    <View style={[style, { backgroundColor: bgColors?.[1] || Colors.surface2, overflow: 'hidden' }]}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: bgColors?.[0] || Colors.surface, opacity: 0.6 }]} />
      {children}
    </View>
  );
}

function FeaturedCard({ story, onPress }) {
  if (!story) return null;
  return (
    <TouchableOpacity activeOpacity={0.9} style={s.featured} onPress={() => onPress?.(story)}>
      <VideoThumb bgColors={story.bgColors} style={s.featuredBg}>
        <View style={s.featuredGlow1} />
        <View style={s.featuredGlow2} />
        <View style={s.featuredThumb}>
          <View style={s.playCircle}><PlayIcon size={20} color="#fff" /></View>
        </View>
      </VideoThumb>
      <View style={s.featuredOverlay}>
        <Text style={s.featuredTag}>🔥 Trending</Text>
        <Text style={s.featuredTitle} numberOfLines={2}>{story.title}</Text>
        <View style={s.row}>
          <ClockIcon size={11} color="rgba(255,255,255,0.6)" />
          <Text style={s.metaTxt}>{timeAgo(story.publishedAt)}</Text>
          <View style={s.dot} /><EyeIcon size={11} color="rgba(255,255,255,0.6)" />
          <Text style={s.metaTxt}>{story.views}</Text>
          <View style={s.dot} /><Text style={s.metaTxt}>{story.duration}</Text>
        </View>
        {!!story.source?.name && <Text style={s.featSrc}>{story.source.name}</Text>}
      </View>
    </TouchableOpacity>
  );
}

function TrendingCard({ story, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={s.trendCard} onPress={() => onPress?.(story)}>
      <VideoThumb bgColors={story.bgColors} style={s.trendThumb}>
        <View style={s.miniPlay}><PlayIcon size={10} color="#fff" /></View>
        <View style={s.durBadge}><Text style={s.durTxt}>{story.duration}</Text></View>
      </VideoThumb>
      <Text style={[s.trendCat, { color: story.categoryColor }]}>{story.category}</Text>
      <Text style={s.trendTitle} numberOfLines={2}>{story.title}</Text>
      <View style={s.row}>
        <EyeIcon size={10} color={Colors.muted} />
        <Text style={s.trendViews}>{story.views}</Text>
      </View>
    </TouchableOpacity>
  );
}

function NewsItem({ story, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={s.newsItem} onPress={() => onPress?.(story)}>
      <VideoThumb bgColors={story.bgColors} style={s.newsThumb}>
        <View style={s.smallPlay}><PlayIcon size={8} color="#fff" /></View>
      </VideoThumb>
      <View style={{ flex: 1 }}>
        <Text style={[s.newsTag, { color: story.categoryColor }]}>{story.category}</Text>
        <Text style={s.newsTitle} numberOfLines={2}>{story.title}</Text>
        <View style={s.row}>
          <ClockIcon size={10} color={Colors.muted} />
          <Text style={s.newsMetaTxt}>{timeAgo(story.publishedAt)}</Text>
          <View style={s.dot2} />
          <Text style={s.newsMetaTxt}>{story.source?.name}</Text>
          <View style={s.dot2} />
          <Text style={s.newsMetaTxt}>{story.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function DiscoverScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isSearching, setIsSearching] = useState(false);
  const { results, loading: searchLoading, query, search } = useSearch();
  const { featured, trending, latest, loading, loadingMore, refreshing, error, refresh, loadMore } = useDiscover(activeCategory);

  const goToStory = useCallback(story => navigation.navigate('StoryDetail', { story }), [navigation]);

  if (isSearching) {
    return (
      <SafeAreaView style={s.safe}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
        <View style={s.searchHeader}>
          <TouchableOpacity style={s.backBtn} onPress={() => { setIsSearching(false); search(''); }}>
            <Text style={s.backArrow}>‹</Text>
          </TouchableOpacity>
          <View style={s.searchInputWrap}>
            <SearchIcon size={15} color={Colors.muted} />
            <TextInput
              style={s.searchInput}
              placeholder="Search stories, topics…"
              placeholderTextColor={Colors.muted}
              value={query}
              onChangeText={search}
              autoFocus
            />
          </View>
        </View>
        {searchLoading ? <Loader /> :
          query.length === 0 ? <EmptyState title="Search for stories" subtitle="Type keywords to find news" /> :
          results.length === 0 ? <EmptyState title="No results" subtitle={`Nothing found for "${query}"`} /> :
          <FlatList
            data={results}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <View style={{ paddingHorizontal: Spacing.xl, marginBottom: Spacing.sm }}><NewsItem story={item} onPress={goToStory} /></View>}
            contentContainerStyle={{ paddingTop: Spacing.md }}
            showsVerticalScrollIndicator={false}
          />
        }
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={s.header}>
        <Text style={s.logo}>BW<Text style={{ color: Colors.accent }}>Story</Text></Text>
        <View style={s.row}>
          <TouchableOpacity style={s.iconBtn} onPress={() => navigation.navigate('Notifications')}>
            <BellIcon size={18} color={Colors.text} />
            <View style={s.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity style={s.avatarSmall} onPress={() => navigation.navigate('Profile')}>
            <Text style={s.avatarSmallTxt}>AK</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={s.searchBar} activeOpacity={0.7} onPress={() => setIsSearching(true)}>
        <SearchIcon size={16} color={Colors.muted} />
        <Text style={s.searchPlaceholder}>Search stories, topics, people…</Text>
      </TouchableOpacity>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.pillsWrap}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity key={cat.id} style={[s.pill, activeCategory === cat.id && s.pillActive]} onPress={() => setActiveCategory(cat.id)}>
            <Text style={[s.pillTxt, activeCategory === cat.id && s.pillTxtActive]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ScrollView contentContainerStyle={{ padding: Spacing.xl, gap: 12 }}>
          <View style={s.skelFeat} />
          <View style={s.row}>{[1,2,3].map(i => <View key={i} style={s.skelTrend} />)}</View>
          {[1,2,3,4].map(i => <SkeletonCard key={i} style={{ marginBottom: 10 }} />)}
        </ScrollView>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : (
        <FlatList
          data={latest}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={Colors.accent} colors={[Colors.accent]} />}
          onEndReached={loadMore}
          onEndReachedThreshold={0.4}
          ListFooterComponent={() => loadingMore ? <ActivityIndicator style={{ padding: 20 }} size="small" color={Colors.accent} /> : <View style={{ height: 20 }} />}
          ListHeaderComponent={() => (
            <>
              {featured && <FeaturedCard story={featured} onPress={goToStory} />}
              {trending.length > 0 && (
                <>
                  <View style={s.secHdr}><Text style={s.secTitle}>Trending Now</Text><TouchableOpacity><Text style={s.secMore}>See all</Text></TouchableOpacity></View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.trendScroll}>
                    {trending.map(story => <TrendingCard key={story.id} story={story} onPress={goToStory} />)}
                  </ScrollView>
                </>
              )}
              <View style={s.secHdr}><Text style={s.secTitle}>Latest Stories</Text><TouchableOpacity><Text style={s.secMore}>See all</Text></TouchableOpacity></View>
            </>
          )}
          renderItem={({ item }) => <View style={{ paddingHorizontal: Spacing.xl, marginBottom: Spacing.sm }}><NewsItem story={item} onPress={goToStory} /></View>}
          ListEmptyComponent={<EmptyState title="No stories" subtitle="Pull down to refresh" onRetry={refresh} />}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  logo: { fontSize: 22, fontWeight: FontWeight.heavy, color: Colors.text },
  iconBtn: { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  notifDot: { position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.accent, borderWidth: 1.5, borderColor: Colors.bg },
  avatarSmall: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.accent, justifyContent: 'center', alignItems: 'center', marginLeft: 6 },
  avatarSmallTxt: { color: '#fff', fontSize: 12, fontWeight: FontWeight.bold },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: Spacing.xl, marginBottom: Spacing.lg, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, paddingHorizontal: Spacing.lg, paddingVertical: 12 },
  searchPlaceholder: { fontSize: FontSize.md, color: Colors.muted },
  searchHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, gap: 10 },
  backBtn: { width: 36, height: 36, borderRadius: Radius.sm, backgroundColor: Colors.surface2, justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 22, color: Colors.text, marginTop: -2 },
  searchInputWrap: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, paddingHorizontal: Spacing.md, paddingVertical: 10 },
  searchInput: { flex: 1, fontSize: FontSize.md, color: Colors.text, padding: 0 },
  pillsWrap: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xl, gap: 8, flexDirection: 'row' },
  pill: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: Radius.full, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border },
  pillActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  pillTxt: { fontSize: 13, fontWeight: FontWeight.medium, color: Colors.muted },
  pillTxtActive: { color: '#fff' },
  featured: { marginHorizontal: Spacing.xl, marginBottom: Spacing.xl, borderRadius: Radius.xl, overflow: 'hidden', height: 220 },
  featuredBg: { width: '100%', height: '100%' },
  featuredGlow1: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,61,90,0.18)', top: -30, left: 20 },
  featuredGlow2: { position: 'absolute', width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,140,66,0.14)', top: -10, right: 30 },
  featuredThumb: { position: 'absolute', right: 20, top: 28, width: 120, height: 160, borderRadius: Radius.lg, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  playCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.35)', justifyContent: 'center', alignItems: 'center' },
  featuredOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: 'rgba(0,0,0,0.58)' },
  featuredTag: { backgroundColor: Colors.accent, color: '#fff', fontSize: FontSize.xs, fontWeight: FontWeight.bold, paddingHorizontal: 10, paddingVertical: 3, borderRadius: Radius.full, overflow: 'hidden', textTransform: 'uppercase', alignSelf: 'flex-start', marginBottom: 8 },
  featuredTitle: { fontSize: 16, fontWeight: FontWeight.bold, color: '#fff', lineHeight: 22, marginBottom: 8, width: '65%' },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: 'rgba(255,255,255,0.3)' },
  metaTxt: { fontSize: 11, color: 'rgba(255,255,255,0.65)' },
  featSrc: { fontSize: 10, color: 'rgba(255,255,255,0.45)', marginTop: 5 },
  secHdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.xl, paddingBottom: Spacing.md },
  secTitle: { fontSize: 17, fontWeight: FontWeight.bold, color: Colors.text },
  secMore: { fontSize: 13, fontWeight: FontWeight.medium, color: Colors.accent },
  trendScroll: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xxl, gap: 12, flexDirection: 'row' },
  trendCard: { width: 148 },
  trendThumb: { width: 148, height: 100, borderRadius: Radius.lg, marginBottom: 8, justifyContent: 'center', alignItems: 'center' },
  miniPlay: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', justifyContent: 'center', alignItems: 'center' },
  durBadge: { position: 'absolute', bottom: 6, right: 7, backgroundColor: 'rgba(0,0,0,0.72)', borderRadius: 5, paddingHorizontal: 6, paddingVertical: 2 },
  durTxt: { color: '#fff', fontSize: 10, fontWeight: FontWeight.medium },
  trendCat: { fontSize: 10, fontWeight: FontWeight.bold, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 4 },
  trendTitle: { fontSize: 13, fontWeight: FontWeight.semibold, color: Colors.text, lineHeight: 18, marginBottom: 6 },
  trendViews: { fontSize: 11, color: Colors.muted },
  newsItem: { flexDirection: 'row', gap: 14, alignItems: 'flex-start', padding: Spacing.md, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg },
  newsThumb: { width: 72, height: 72, borderRadius: Radius.md, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  smallPlay: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  newsTag: { fontSize: 10, fontWeight: FontWeight.bold, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 5 },
  newsTitle: { fontSize: 14, fontWeight: FontWeight.semibold, color: Colors.text, lineHeight: 20, marginBottom: 8 },
  newsMetaTxt: { fontSize: 11, color: Colors.muted },
  dot2: { width: 2, height: 2, borderRadius: 1, backgroundColor: Colors.muted2 },
  skelFeat: { height: 220, borderRadius: Radius.xl, backgroundColor: Colors.surface2, marginBottom: 20 },
  skelTrend: { width: 148, height: 100, borderRadius: Radius.lg, backgroundColor: Colors.surface2, marginRight: 12 },
});
