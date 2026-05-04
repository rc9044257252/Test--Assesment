// src/components/index.js
// All shared reusable components

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '../theme';

const { width } = Dimensions.get('window');

// ── PLAY ICON ──────────────────────────────────────────────────────────────────
export function PlayIcon({ size = 14, color = '#fff' }) {
  return (
    <View
      style={{
        width: 0,
        height: 0,
        borderTopWidth: size * 0.55,
        borderBottomWidth: size * 0.55,
        borderLeftWidth: size,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: color,
        marginLeft: size * 0.2,
      }}
    />
  );
}

// ── EYE ICON ───────────────────────────────────────────────────────────────────
export function EyeIcon({ size = 11, color = Colors.muted }) {
  return (
    <View style={{ width: size, height: size * 0.7, justifyContent: 'center' }}>
      <View style={{
        width: size, height: size * 0.7,
        borderRadius: size * 0.35,
        borderWidth: 1.3, borderColor: color,
        justifyContent: 'center', alignItems: 'center',
      }}>
        <View style={{
          width: size * 0.35, height: size * 0.35,
          borderRadius: size * 0.175,
          backgroundColor: color,
        }} />
      </View>
    </View>
  );
}

// ── CLOCK ICON ─────────────────────────────────────────────────────────────────
export function ClockIcon({ size = 11, color = Colors.muted }) {
  return (
    <View style={{
      width: size, height: size, borderRadius: size / 2,
      borderWidth: 1.3, borderColor: color,
      justifyContent: 'center', alignItems: 'center',
    }}>
      <View style={{
        position: 'absolute', width: 1.2, height: size * 0.3,
        backgroundColor: color, top: size * 0.1, left: size / 2 - 0.6,
      }} />
      <View style={{
        position: 'absolute', width: size * 0.3, height: 1.2,
        backgroundColor: color, top: size / 2 - 0.6, left: size / 2 - 0.6,
      }} />
    </View>
  );
}

// ── SEARCH ICON ────────────────────────────────────────────────────────────────
export function SearchIcon({ size = 17, color = Colors.muted }) {
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{
        width: size * 0.65, height: size * 0.65,
        borderRadius: size * 0.325,
        borderWidth: 1.7, borderColor: color,
      }} />
      <View style={{
        position: 'absolute', bottom: 1, right: 1,
        width: size * 0.35, height: 1.7,
        backgroundColor: color,
        transform: [{ rotate: '45deg' }],
      }} />
    </View>
  );
}

// ── BELL ICON ──────────────────────────────────────────────────────────────────
export function BellIcon({ size = 18, color = Colors.text }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center' }}>
      <View style={{
        width: size * 0.72, height: size * 0.6,
        borderTopLeftRadius: size * 0.36, borderTopRightRadius: size * 0.36,
        borderWidth: 1.6, borderBottomWidth: 0, borderColor: color,
        marginTop: size * 0.12,
      }} />
      <View style={{ width: size * 0.72, height: 1.6, backgroundColor: color }} />
      <View style={{
        width: size * 0.26, height: size * 0.14,
        borderBottomLeftRadius: size * 0.13, borderBottomRightRadius: size * 0.13,
        borderWidth: 1.6, borderTopWidth: 0, borderColor: color,
      }} />
    </View>
  );
}

// ── LOCATION ICON ──────────────────────────────────────────────────────────────
export function LocationIcon({ size = 14, color = Colors.muted }) {
  return (
    <View style={{ width: size, height: size * 1.2, alignItems: 'center' }}>
      <View style={{
        width: size, height: size,
        borderRadius: size / 2,
        borderWidth: 1.5, borderColor: color,
        justifyContent: 'center', alignItems: 'center',
      }}>
        <View style={{
          width: size * 0.3, height: size * 0.3,
          borderRadius: size * 0.15, backgroundColor: color,
        }} />
      </View>
      <View style={{ width: 1.5, height: size * 0.3, backgroundColor: color }} />
    </View>
  );
}

// ── BACK ICON ──────────────────────────────────────────────────────────────────
export function BackIcon({ size = 18, color = Colors.text }) {
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{
        width: size * 0.5, height: size * 0.5,
        borderLeftWidth: 2, borderBottomWidth: 2,
        borderColor: color,
        transform: [{ rotate: '45deg' }],
      }} />
    </View>
  );
}

// ── DOTS ICON (more) ───────────────────────────────────────────────────────────
export function DotsIcon({ size = 4, color = Colors.text }) {
  return (
    <View style={{ flexDirection: 'row', gap: size * 1.2, alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <View key={i} style={{
          width: size, height: size, borderRadius: size / 2,
          backgroundColor: color,
        }} />
      ))}
    </View>
  );
}

// ── EDIT ICON ──────────────────────────────────────────────────────────────────
export function EditIcon({ size = 16, color = Colors.text }) {
  return (
    <View style={{ width: size, height: size }}>
      <View style={{
        position: 'absolute', top: 2, right: 2,
        width: size * 0.55, height: size * 0.55,
        borderWidth: 1.4, borderColor: color,
        transform: [{ rotate: '45deg' }],
      }} />
      <View style={{
        position: 'absolute', bottom: 0, left: 0,
        width: size * 0.5, height: 1.4,
        backgroundColor: color,
        transform: [{ rotate: '-45deg' }],
      }} />
    </View>
  );
}

// ── SHARE ICON ─────────────────────────────────────────────────────────────────
export function ShareIcon({ size = 16, color = Colors.text }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center' }}>
      <View style={{
        width: size * 0.6, height: size * 0.6,
        borderTopLeftRadius: size * 0.3, borderTopRightRadius: size * 0.3,
        borderWidth: 1.5, borderBottomWidth: 0, borderColor: color,
        marginTop: 0,
      }} />
      <View style={{ width: 1.5, height: size * 0.45, backgroundColor: color }} />
      <View style={{ flexDirection: 'row', gap: size * 0.5 }}>
        <View style={{
          width: size * 0.5, height: size * 0.35,
          borderBottomLeftRadius: size * 0.25, borderBottomRightRadius: size * 0.25,
          borderWidth: 1.5, borderTopWidth: 0, borderColor: color,
        }} />
        <View style={{
          width: size * 0.5, height: size * 0.35,
          borderBottomLeftRadius: size * 0.25, borderBottomRightRadius: size * 0.25,
          borderWidth: 1.5, borderTopWidth: 0, borderColor: color,
        }} />
      </View>
    </View>
  );
}

// ── LOADER ─────────────────────────────────────────────────────────────────────
export function Loader({ size = 'large', color = Colors.accent, style }) {
  return (
    <View style={[{ flex: 1, justifyContent: 'center', alignItems: 'center' }, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

// ── SKELETON CARD ──────────────────────────────────────────────────────────────
export function SkeletonCard({ style }) {
  return (
    <View style={[skStyles.skelCard, style]}>
      <View style={skStyles.skelThumb} />
      <View style={skStyles.skelInfo}>
        <View style={skStyles.skelTag} />
        <View style={skStyles.skelTitle} />
        <View style={skStyles.skelTitleShort} />
        <View style={skStyles.skelMeta} />
      </View>
    </View>
  );
}

const skStyles = StyleSheet.create({
  skelCard: {
    flexDirection: 'row', gap: 14, padding: Spacing.md,
    backgroundColor: Colors.surface, borderWidth: 1,
    borderColor: Colors.border, borderRadius: Radius.lg,
  },
  skelThumb: {
    width: 72, height: 72, borderRadius: Radius.md,
    backgroundColor: Colors.surface2,
  },
  skelInfo: { flex: 1, gap: 6 },
  skelTag: {
    width: 60, height: 10, borderRadius: Radius.xs,
    backgroundColor: Colors.surface2,
  },
  skelTitle: {
    width: '90%', height: 14, borderRadius: Radius.xs,
    backgroundColor: Colors.surface2,
  },
  skelTitleShort: {
    width: '65%', height: 14, borderRadius: Radius.xs,
    backgroundColor: Colors.surface2,
  },
  skelMeta: {
    width: 100, height: 10, borderRadius: Radius.xs,
    backgroundColor: Colors.surface2, marginTop: 4,
  },
});

// ── EMPTY STATE ────────────────────────────────────────────────────────────────
export function EmptyState({ title = 'Nothing here yet', subtitle = '', onRetry }) {
  return (
    <View style={emptyStyles.wrap}>
      <Text style={emptyStyles.emoji}>📭</Text>
      <Text style={emptyStyles.title}>{title}</Text>
      {!!subtitle && <Text style={emptyStyles.sub}>{subtitle}</Text>}
      {onRetry && (
        <TouchableOpacity style={emptyStyles.btn} onPress={onRetry}>
          <Text style={emptyStyles.btnText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const emptyStyles = StyleSheet.create({
  wrap: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    padding: Spacing.xxxl,
  },
  emoji: { fontSize: 48, marginBottom: Spacing.lg },
  title: {
    fontSize: FontSize.lg, fontWeight: FontWeight.bold,
    color: Colors.text, textAlign: 'center', marginBottom: Spacing.sm,
  },
  sub: {
    fontSize: FontSize.sm, color: Colors.muted,
    textAlign: 'center', lineHeight: 20,
  },
  btn: {
    marginTop: Spacing.xl, paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md, backgroundColor: Colors.accent,
    borderRadius: Radius.full,
  },
  btnText: {
    color: '#fff', fontWeight: FontWeight.bold,
    fontSize: FontSize.md,
  },
});

// ── ERROR STATE ────────────────────────────────────────────────────────────────
export function ErrorState({ message, onRetry }) {
  return (
    <View style={emptyStyles.wrap}>
      <Text style={emptyStyles.emoji}>⚠️</Text>
      <Text style={emptyStyles.title}>Something went wrong</Text>
      <Text style={emptyStyles.sub}>{message || 'Please check your connection'}</Text>
      {onRetry && (
        <TouchableOpacity style={emptyStyles.btn} onPress={onRetry}>
          <Text style={emptyStyles.btnText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ── BADGE ──────────────────────────────────────────────────────────────────────
export function Badge({ label, color = Colors.accent, style }) {
  return (
    <View style={[badgeStyles.wrap, { backgroundColor: color + '22', borderColor: color + '44' }, style]}>
      <Text style={[badgeStyles.text, { color }]}>{label}</Text>
    </View>
  );
}

const badgeStyles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 10, paddingVertical: 3,
    borderRadius: Radius.full, borderWidth: 1,
  },
  text: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, letterSpacing: 0.4 },
});

// ── DIVIDER ────────────────────────────────────────────────────────────────────
export function Divider({ style }) {
  return (
    <View style={[{ height: 0.5, backgroundColor: Colors.border }, style]} />
  );
}

// ── STAT ITEM ──────────────────────────────────────────────────────────────────
export function StatItem({ number, label, isLast = false }) {
  return (
    <View style={[statStyles.wrap, !isLast && statStyles.border]}>
      <Text style={statStyles.num}>{number}</Text>
      <Text style={statStyles.lbl}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  wrap: {
    flex: 1, alignItems: 'center', paddingVertical: 14,
  },
  border: {
    borderRightWidth: 0.5, borderRightColor: Colors.border,
  },
  num: {
    fontSize: FontSize.xxl, fontWeight: FontWeight.heavy,
    color: Colors.text, marginBottom: 3,
  },
  lbl: {
    fontSize: FontSize.xs, color: Colors.muted,
  },
});
