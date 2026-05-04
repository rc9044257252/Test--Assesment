// src/navigation/AppNavigator.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors, Spacing, Radius } from '../theme';

// Screens
import DiscoverScreen from '../screens/DiscoverScreen';
import ProfileScreen from '../screens/ProfileScreen';
import StoryDetailScreen from '../screens/StoryDetailScreen';
import {
  EditProfileScreen, NotificationsScreen, SettingsScreen,
  PrivacyScreen, HelpScreen, TermsScreen, MessagesScreen,
  AnalyticsScreen, AchievementsScreen, MyStoriesScreen, TrendingAllScreen,
} from '../screens/PlaceholderScreens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ── NAV ICONS (pure View) ──────────────────────────────────────────────────────
function NavIcon({ type, active }) {
  const color = active ? Colors.accent : Colors.muted2;
  const icons = { discover: '🔍', feed: '🏠', upload: '➕', messages: '💬', profile: '👤' };
  return (
    <View style={{ alignItems: 'center', gap: 3 }}>
      <Text style={{ fontSize: 19, opacity: active ? 1 : 0.5 }}>{icons[type]}</Text>
      {active && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.accent }} />}
    </View>
  );
}

// ── CUSTOM TAB BAR ─────────────────────────────────────────────────────────────
function CustomTabBar({ state, descriptors, navigation }) {
  const tabs = [
    { key: 'Discover', type: 'discover', label: 'Discover' },
    { key: 'Feed', type: 'feed', label: 'Feed' },
    { key: 'Upload', type: 'upload', label: 'Upload' },
    { key: 'Messages', type: 'messages', label: 'Messages' },
    { key: 'Profile', type: 'profile', label: 'Profile' },
  ];

  return (
    <View style={tabStyles.bar}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = tabs[index];

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Upload button is special - center, circular
        if (tab?.type === 'upload') {
          return (
            <TouchableOpacity key={route.key} style={tabStyles.uploadBtn} onPress={onPress} activeOpacity={0.85}>
              <View style={tabStyles.uploadInner}>
                <Text style={{ fontSize: 22, color: '#fff' }}>＋</Text>
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={tabStyles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}>
            <NavIcon type={tab?.type} active={isFocused} />
            <Text style={[tabStyles.label, isFocused && tabStyles.labelActive]}>
              {tab?.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
    paddingBottom: 16,
    paddingTop: 8,
    alignItems: 'center',
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 3, paddingTop: 4 },
  label: { fontSize: 10, color: Colors.muted2, fontWeight: '500' },
  labelActive: { color: Colors.accent },
  uploadBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: -18 },
  uploadInner: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: Colors.accent,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 8,
  },
});

// ── PLACEHOLDER TABS ───────────────────────────────────────────────────────────
function FeedTab({ navigation }) {
  const { View, Text, SafeAreaView, StatusBar } = require('react-native');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 40, marginBottom: 12 }}>📰</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', color: Colors.text }}>Feed</Text>
        <Text style={{ color: Colors.muted, marginTop: 6 }}>Your personalised news feed</Text>
      </View>
    </SafeAreaView>
  );
}

function UploadTab({ navigation }) {
  const { View, Text, SafeAreaView, StatusBar } = require('react-native');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 40, marginBottom: 12 }}>🎥</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', color: Colors.text }}>Upload Story</Text>
        <Text style={{ color: Colors.muted, marginTop: 6 }}>Share your news story</Text>
      </View>
    </SafeAreaView>
  );
}

function MessagesTab({ navigation }) {
  const { View, Text, SafeAreaView, StatusBar } = require('react-native');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 40, marginBottom: 12 }}>💬</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', color: Colors.text }}>Messages</Text>
        <Text style={{ color: Colors.muted, marginTop: 6 }}>Your conversations</Text>
      </View>
    </SafeAreaView>
  );
}

// ── BOTTOM TAB NAVIGATOR ───────────────────────────────────────────────────────
function BottomTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Feed" component={FeedTab} />
      <Tab.Screen name="Upload" component={UploadTab} />
      <Tab.Screen name="Messages" component={MessagesTab} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ── ROOT STACK NAVIGATOR ───────────────────────────────────────────────────────
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Main App */}
        <Stack.Screen name="Main" component={BottomTabs} />

        {/* Detail Screens */}
        <Stack.Screen
          name="StoryDetail"
          component={StoryDetailScreen}
          options={{ animation: 'slide_from_bottom' }}
        />

        {/* Profile sub-screens */}
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Privacy" component={PrivacyScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
        <Stack.Screen name="Terms" component={TermsScreen} />
        <Stack.Screen name="Analytics" component={AnalyticsScreen} />
        <Stack.Screen name="Achievements" component={AchievementsScreen} />
        <Stack.Screen name="MyStories" component={MyStoriesScreen} />
        <Stack.Screen name="TrendingAll" component={TrendingAllScreen} />
        <Stack.Screen name="MessagesChat" component={MessagesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
