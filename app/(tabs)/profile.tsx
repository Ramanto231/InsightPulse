import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { GlassView } from "expo-glass-effect";
import { useTheme } from "@react-navigation/native";
import { colors } from "@/styles/commonStyles";
import Animated, { FadeIn, SlideInUp } from "react-native-reanimated";

interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export default function ProfileScreen() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [stats] = useState<StatItem[]>([
    { label: 'Total Insights', value: '247', icon: 'lightbulb.fill', color: '#ffc107' },
    { label: 'Streak Days', value: '24', icon: 'flame.fill', color: '#ff4081' },
    { label: 'Avg Focus', value: '87%', icon: 'target', color: '#6200ee' },
    { label: 'Goals Met', value: '18/20', icon: 'checkmark.circle.fill', color: '#4caf50' },
  ]);

  const [settings] = useState([
    { id: '1', title: 'Connected Apps', icon: 'link', description: 'Spotify, Apple Health, Google Calendar' },
    { id: '2', title: 'Notifications', icon: 'bell.fill', description: 'Daily insights at 9 AM' },
    { id: '3', title: 'Privacy & Security', icon: 'lock.fill', description: 'End-to-end encrypted' },
    { id: '4', title: 'Data Export', icon: 'arrow.down.doc.fill', description: 'Download your data' },
    { id: '5', title: 'About InsightPulse', icon: 'info.circle.fill', description: 'Version 1.0.0' },
  ]);

  const StatCard = ({ stat, index }: { stat: StatItem; index: number }) => (
    <Animated.View
      entering={SlideInUp.delay(index * 100)}
      style={styles.statCardWrapper}
    >
      <GlassView
        style={[
          styles.statCard,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          }
        ]}
        glassEffectStyle="regular"
      >
        <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
          <IconSymbol name={stat.icon} color={stat.color} size={20} />
        </View>
        <Text style={[styles.statValue, { color: isDark ? colors.darkText : colors.text }]}>
          {stat.value}
        </Text>
        <Text style={[styles.statLabel, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          {stat.label}
        </Text>
      </GlassView>
    </Animated.View>
  );

  const SettingItem = ({ item, index }: { item: typeof settings[0]; index: number }) => (
    <Animated.View entering={FadeIn.delay(index * 100)}>
      <Pressable
        style={[
          styles.settingItem,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          }
        ]}
      >
        <View style={styles.settingLeft}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primary + '20' }]}>
            <IconSymbol name={item.icon} color={colors.primary} size={18} />
          </View>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: isDark ? colors.darkText : colors.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.settingDescription, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              {item.description}
            </Text>
          </View>
        </View>
        <IconSymbol name="chevron.right" color={isDark ? colors.darkTextSecondary : colors.textSecondary} size={18} />
      </Pressable>
    </Animated.View>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}
      edges={['top']}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn} style={styles.profileHeader}>
          <View style={[styles.avatarContainer, { backgroundColor: colors.primary + '20' }]}>
            <IconSymbol name="person.circle.fill" size={80} color={colors.primary} />
          </View>
          <Text style={[styles.name, { color: isDark ? colors.darkText : colors.text }]}>
            Alex Johnson
          </Text>
          <Text style={[styles.email, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            alex.johnson@example.com
          </Text>
          <View style={styles.memberBadge}>
            <IconSymbol name="star.fill" color="#ffc107" size={14} />
            <Text style={styles.memberText}>Premium Member</Text>
          </View>
        </Animated.View>

        <View style={styles.statsSection}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkText : colors.text }]}>
            Your Stats
          </Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkText : colors.text }]}>
            Settings
          </Text>
          <View style={styles.settingsList}>
            {settings.map((item, index) => (
              <SettingItem key={item.id} item={item} index={index} />
            ))}
          </View>
        </View>

        <Pressable
          style={[
            styles.logoutButton,
            { backgroundColor: colors.error + '20', borderColor: colors.error }
          ]}
        >
          <IconSymbol name="arrow.right.circle.fill" color={colors.error} size={20} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  contentContainerWithTabBar: {
    paddingBottom: 120,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ffc107' + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  memberText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffc107',
  },
  statsSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCardWrapper: {
    width: '48%',
  },
  statCard: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  settingsSection: {
    marginBottom: 24,
  },
  settingsList: {
    gap: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    fontWeight: '400',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1,
    marginTop: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
