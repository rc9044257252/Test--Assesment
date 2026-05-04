// src/screens/ProfileScreen.js

import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, StatusBar, SafeAreaView, RefreshControl,
  Dimensions, ActivityIndicator, Alert,
} from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useUserVideos } from '../hooks/useNews';
import {
  EditIcon, DotsIcon, LocationIcon, EyeIcon,
  StatItem, EmptyState, Loader,
} from '../components';
import moment from 'moment';

const { width } = Dimensions.get('window');
const GRID_ITEM_SIZE = (width - Spacing.xl * 2 - Spacing.sm * 2) / 3;

// ── ACHIEVEMENT CHIP ───────────────────────────────────────────────────────────
function AchievementChip({ item }) {
  const icons = {
    star: '⭐',
    'check-circle': '✅',
    'trending-up': '📈',
    users: '👥',
  };
  return (
    <View style={[achStyles.chip, { borderColor: item.color + '44', backgroundColor: item.color + '15' }]}>
      <Text style={achStyles.icon}>{icons[item.icon] || '🏆'}</Text>
      <Text style={[achStyles.label, { color: item.color }]}>{item.label}</Text>
    </View>
  );
}

const achStyles = StyleSheet.create({
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: Radius.full, borderWidth: 1,
  },
  icon: { fontSize: 12 },
  label: { fontSize: 12, fontWeight: FontWeight.semibold },
});

// ── VIDEO GRID ITEM ────────────────────────────────────────────────────────────
function VideoGridItem({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={gridStyles.item}
      onPress={() => onPress?.(item)}>
      <View style={[gridStyles.thumb, { backgroundColor: item.bgColors?.[1] || Colors.surface2 }]}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: item.bgColors?.[0] || Colors.surface, opacity: 0.5 }]} />
        <View style={gridStyles.playBtn}>
          <View style={{
            width: 0, height: 0,
            borderTopWidth: 6, borderBottomWidth: 6, borderLeftWidth: 10,
            borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: '#fff',
            marginLeft: 2,
          }} />
        </View>
        <View style={gridStyles.overlay}>
          <View style={gridStyles.viewsRow}>
            <EyeIcon size={9} color="#fff" />
            <Text style={gridStyles.viewsTxt}>{item.views}</Text>
          </View>
          <Text style={gridStyles.durTxt}>{item.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const gridStyles = StyleSheet.create({
  item: { width: GRID_ITEM_SIZE, marginBottom: Spacing.sm },
  thumb: {
    width: GRID_ITEM_SIZE,
    height: GRID_ITEM_SIZE * 1.35,
    borderRadius: Radius.md,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playBtn: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center', alignItems: 'center',
  },
  overlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 6,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  viewsRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  viewsTxt: { fontSize: 9, color: '#fff', fontWeight: FontWeight.medium },
  durTxt: { fontSize: 9, color: '#fff', fontWeight: FontWeight.medium },
});

// ── PROFILE HEADER ─────────────────────────────────────────────────────────────
function ProfileHeader({ user, formatFollowers, navigation }) {
  return (
    <>
      {/* Top bar */}
      <View style={ps.topBar}>
        <Text style={ps.screenTitle}>My Profile</Text>
        <View style={ps.row}>
          <TouchableOpacity style={ps.iconBtn} onPress={() => navigation.navigate('EditProfile')}>
            <EditIcon size={16} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={ps.iconBtn}
            onPress={() =>
              Alert.alert('Options', '', [
                { text: 'Share Profile', onPress: () => {} },
                { text: 'Settings', onPress: () => navigation.navigate('Settings') },
                { text: 'Cancel', style: 'cancel' },
              ])
            }>
            <DotsIcon size={4} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Avatar */}
      <View style={ps.heroWrap}>
        <View style={ps.avatarRing}>
          <View style={ps.avatarInner}>
            <Text style={ps.avatarTxt}>{user.initials}</Text>
          </View>
          {user.isVerified && (
            <View style={ps.verifiedBadge}>
              <Text style={{ fontSize: 10 }}>✓</Text>
            </View>
          )}
        </View>
        <Text style={ps.name}>{user.name}</Text>
        <Text style={ps.handle}>{user.handle}</Text>
        <Text style={ps.bio}>{user.bio}</Text>
        <View style={ps.row}>
          <LocationIcon size={13} color={Colors.muted} />
          <Text style={ps.location}>{user.location}</Text>
        </View>
        <Text style={ps.joined}>Joined {moment(user.joinedDate).format('MMMM YYYY')}</Text>
      </View>

      {/* Action Buttons */}
      <View style={ps.actionsRow}>
        <TouchableOpacity style={ps.followBtn}>
          <Text style={ps.followBtnTxt}>+ Follow</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={ps.iconOutlineBtn}
          onPress={() => navigation.navigate('Messages')}>
          <Text style={{ fontSize: 16 }}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={ps.iconOutlineBtn}
          onPress={() =>
            Alert.alert('Share', 'Share this profile?', [
              { text: 'Share', onPress: () => {} },
              { text: 'Cancel', style: 'cancel' },
            ])
          }>
          <Text style={{ fontSize: 16 }}>🔗</Text>
        </TouchableOpacity>
      </View>

      {/* Achievements */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={ps.achieveScroll}>
        {(user.achievements || []).map(a => (
          <AchievementChip key={a.id} item={a} />
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={ps.statsCard}>
        <StatItem number={String(user.stats.stories)} label="Stories" />
        <StatItem number={formatFollowers(user.stats.followers)} label="Followers" />
        <StatItem number={formatFollowers(user.stats.views)} label="Views" />
        <StatItem number={`${user.stats.rating}★`} label="Rating" isLast />
      </View>
    </>
  );
}

// ── SETTINGS MENU ROW ──────────────────────────────────────────────────────────
function MenuRow({ emoji, label, value, onPress, isLast, danger }) {
  return (
    <TouchableOpacity style={[ps.menuRow, isLast && { borderBottomWidth: 0 }]} onPress={onPress} activeOpacity={0.7}>
      <View style={ps.menuLeft}>
        <Text style={ps.menuEmoji}>{emoji}</Text>
        <Text style={[ps.menuLabel, danger && { color: Colors.red }]}>{label}</Text>
      </View>
      <View style={ps.menuRight}>
        {!!value && <Text style={ps.menuValue}>{value}</Text>}
        <Text style={ps.menuArrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

// ── MAIN SCREEN ────────────────────────────────────────────────────────────────
export default function ProfileScreen({ navigation }) {
  const { user, formatFollowers } = useAuth();
  const [activeTab, setActiveTab] = useState('videos');
  const { videos, loading, refreshing, refresh } = useUserVideos(activeTab);

  const TABS = [
    { id: 'videos', label: 'Videos' },
    { id: 'liked', label: 'Liked' },
    { id: 'saved', label: 'Saved' },
  ];

  const goToVideo = useCallback(item => navigation.navigate('StoryDetail', { story: item }), [navigation]);

  return (
    <SafeAreaView style={ps.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />

      <FlatList
        data={activeTab === 'videos' ? videos : []}
        keyExtractor={item => item.id}
        numColumns={3}
        columnWrapperStyle={{ gap: Spacing.sm }}
        contentContainerStyle={{ paddingHorizontal: Spacing.xl, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={Colors.accent} colors={[Colors.accent]} />
        }
        renderItem={({ item }) => <VideoGridItem item={item} onPress={goToVideo} />}
        ListHeaderComponent={() => (
          <>
            <ProfileHeader user={user} formatFollowers={formatFollowers} navigation={navigation} />

            {/* TABS */}
            <View style={ps.tabs}>
              {TABS.map(tab => (
                <TouchableOpacity
                  key={tab.id}
                  style={ps.tab}
                  onPress={() => setActiveTab(tab.id)}>
                  <Text style={[ps.tabTxt, activeTab === tab.id && ps.tabTxtActive]}>
                    {tab.label}
                  </Text>
                  {activeTab === tab.id && <View style={ps.tabIndicator} />}
                </TouchableOpacity>
              ))}
            </View>

            {loading && (
              <View style={{ padding: 30, alignItems: 'center' }}>
                <ActivityIndicator size="small" color={Colors.accent} />
              </View>
            )}

            {!loading && (activeTab === 'liked' || activeTab === 'saved') && (
              <EmptyState
                title={activeTab === 'liked' ? 'No liked stories yet' : 'No saved stories yet'}
                subtitle={activeTab === 'liked' ? 'Stories you like will appear here' : 'Save stories to read later'}
              />
            )}
          </>
        )}
        ListFooterComponent={() => (
          <>
            {/* ABOUT SECTION */}
            <Text style={ps.sectionLabel}>About</Text>
            <View style={ps.menuCard}>
              <MenuRow emoji="📰" label="My Stories" value={String(user.stats.stories)} onPress={() => navigation.navigate('MyStories')} />
              <MenuRow emoji="📊" label="Analytics" onPress={() => navigation.navigate('Analytics')} />
              <MenuRow emoji="🏆" label="Achievements" onPress={() => navigation.navigate('Achievements')} />
            </View>

            <Text style={ps.sectionLabel}>Account</Text>
            <View style={ps.menuCard}>
              <MenuRow emoji="✏️" label="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
              <MenuRow emoji="🔔" label="Notifications" onPress={() => navigation.navigate('Notifications')} />
              <MenuRow emoji="🔒" label="Privacy" onPress={() => navigation.navigate('Privacy')} />
              <MenuRow emoji="⚙️" label="Settings" onPress={() => navigation.navigate('Settings')} />
            </View>

            <Text style={ps.sectionLabel}>Support</Text>
            <View style={ps.menuCard}>
              <MenuRow emoji="❓" label="Help & Feedback" onPress={() => navigation.navigate('Help')} />
              <MenuRow emoji="📋" label="Terms & Privacy" onPress={() => navigation.navigate('Terms')} />
              <MenuRow emoji="ℹ️" label="About BWStory" value="v1.0.0" onPress={() => {}} />
            </View>

            <View style={ps.menuCard}>
              <MenuRow
                emoji="🚪"
                label="Log Out"
                isLast
                danger
                onPress={() =>
                  Alert.alert('Log Out', 'Are you sure you want to log out?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Log Out', style: 'destructive', onPress: () => {} },
                  ])
                }
              />
            </View>

            <Text style={ps.version}>BWStory v1.0.0 · Made with ❤️ in India</Text>
          </>
        )}
        ListEmptyComponent={
          !loading && activeTab === 'videos' ? (
            <EmptyState title="No videos yet" subtitle="Start sharing your first story!" />
          ) : null
        }
      />
    </SafeAreaView>
  );
}

// ── STYLES ─────────────────────────────────────────────────────────────────────
const ps = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  screenTitle: { fontSize: FontSize.xxl, fontWeight: FontWeight.heavy, color: Colors.text },
  iconBtn: { width: 38, height: 38, borderRadius: Radius.md, backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },

  heroWrap: { alignItems: 'center', paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xl },
  avatarRing: {
    width: 88, height: 88, borderRadius: 44,
    padding: 2.5, marginBottom: 14,
    backgroundColor: Colors.accent,
  },
  avatarInner: {
    flex: 1, borderRadius: 42,
    backgroundColor: Colors.surface2,
    borderWidth: 2, borderColor: Colors.bg,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarTxt: { fontSize: 26, fontWeight: FontWeight.heavy, color: Colors.text },
  verifiedBadge: {
    position: 'absolute', bottom: 2, right: 2,
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: Colors.blue, borderWidth: 2, borderColor: Colors.bg,
    justifyContent: 'center', alignItems: 'center',
  },
  name: { fontSize: FontSize.xxl, fontWeight: FontWeight.heavy, color: Colors.text, marginBottom: 3 },
  handle: { fontSize: FontSize.sm, color: Colors.muted, marginBottom: 10 },
  bio: { fontSize: FontSize.md, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: 10, paddingHorizontal: Spacing.md },
  location: { fontSize: FontSize.sm, color: Colors.muted },
  joined: { fontSize: FontSize.xs, color: Colors.muted2, marginTop: 6 },

  actionsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.xl, marginBottom: Spacing.xl },
  followBtn: { flex: 1, paddingVertical: 12, backgroundColor: Colors.accent, borderRadius: Radius.lg, alignItems: 'center' },
  followBtnTxt: { color: '#fff', fontWeight: FontWeight.bold, fontSize: FontSize.md },
  iconOutlineBtn: {
    width: 46, height: 46, borderRadius: Radius.lg,
    backgroundColor: Colors.surface2, borderWidth: 1, borderColor: Colors.border,
    justifyContent: 'center', alignItems: 'center',
  },

  achieveScroll: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xl, gap: 8 },

  statsCard: {
    flexDirection: 'row', marginHorizontal: Spacing.xl, marginBottom: Spacing.xl,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: Radius.xl, overflow: 'hidden',
  },

  tabs: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: Colors.border, marginBottom: Spacing.md },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabTxt: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold, color: Colors.muted },
  tabTxtActive: { color: Colors.text },
  tabIndicator: { position: 'absolute', bottom: -0.5, left: '20%', right: '20%', height: 2, backgroundColor: Colors.accent, borderRadius: 2 },

  sectionLabel: { fontSize: FontSize.xs, color: Colors.muted, paddingHorizontal: Spacing.xl, paddingBottom: Spacing.sm, paddingTop: Spacing.xl, textTransform: 'uppercase', letterSpacing: 0.07 },
  menuCard: { marginHorizontal: Spacing.xl, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.xl, overflow: 'hidden', marginBottom: Spacing.xs },
  menuRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuEmoji: { fontSize: 18, width: 26, textAlign: 'center' },
  menuLabel: { fontSize: FontSize.md, color: Colors.text, fontWeight: FontWeight.medium },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  menuValue: { fontSize: FontSize.sm, color: Colors.muted },
  menuArrow: { fontSize: 18, color: Colors.muted2 },

  version: { textAlign: 'center', fontSize: FontSize.xs, color: Colors.muted2, paddingVertical: Spacing.xxl },
});
