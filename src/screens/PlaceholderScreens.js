// src/screens/PlaceholderScreens.js
// All secondary screens with proper navigation

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '../theme';

function Screen({ title, emoji, description, navigation }) {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={s.title}>{title}</Text>
        <View style={{ width: 36 }} />
      </View>
      <View style={s.body}>
        <Text style={s.emoji}>{emoji}</Text>
        <Text style={s.heading}>{title}</Text>
        <Text style={s.desc}>{description}</Text>
      </View>
    </SafeAreaView>
  );
}

export function EditProfileScreen({ navigation }) {
  return <Screen navigation={navigation} title="Edit Profile" emoji="✏️" description="Update your name, bio, location and profile photo." />;
}
export function NotificationsScreen({ navigation }) {
  return <Screen navigation={navigation} title="Notifications" emoji="🔔" description="Your notifications will appear here." />;
}
export function SettingsScreen({ navigation }) {
  return <Screen navigation={navigation} title="Settings" emoji="⚙️" description="App settings and preferences." />;
}
export function PrivacyScreen({ navigation }) {
  return <Screen navigation={navigation} title="Privacy" emoji="🔒" description="Control who sees your stories and profile." />;
}
export function HelpScreen({ navigation }) {
  return <Screen navigation={navigation} title="Help & Feedback" emoji="❓" description="Get support or send us your feedback." />;
}
export function TermsScreen({ navigation }) {
  return <Screen navigation={navigation} title="Terms & Privacy" emoji="📋" description="Read our terms of service and privacy policy." />;
}
export function MessagesScreen({ navigation }) {
  return <Screen navigation={navigation} title="Messages" emoji="💬" description="Your direct messages will appear here." />;
}
export function AnalyticsScreen({ navigation }) {
  return <Screen navigation={navigation} title="Analytics" emoji="📊" description="Track your story performance and reach." />;
}
export function AchievementsScreen({ navigation }) {
  return <Screen navigation={navigation} title="Achievements" emoji="🏆" description="Your badges and milestones." />;
}
export function MyStoriesScreen({ navigation }) {
  return <Screen navigation={navigation} title="My Stories" emoji="📰" description="All your published stories." />;
}
export function TrendingAllScreen({ navigation }) {
  return <Screen navigation={navigation} title="Trending" emoji="🔥" description="All trending stories right now." />;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  backBtn: { width: 36, height: 36, borderRadius: Radius.sm, backgroundColor: Colors.surface2, justifyContent: 'center', alignItems: 'center' },
  backArrow: { fontSize: 22, color: Colors.text, marginTop: -2 },
  title: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text },
  body: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xxxl },
  emoji: { fontSize: 52, marginBottom: Spacing.xl },
  heading: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: Spacing.sm, textAlign: 'center' },
  desc: { fontSize: FontSize.md, color: Colors.muted, textAlign: 'center', lineHeight: 22 },
});
