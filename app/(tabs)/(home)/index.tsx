import React, { useState, useEffect } from "react";
import { Stack } from "expo-router";
import { ScrollView, Pressable, StyleSheet, View, Text, Platform, useColorScheme } from "react-native";
import { IconSymbol } from "@/components/IconSymbol";
import { GlassView } from "expo-glass-effect";
import { useTheme } from "@react-navigation/native";
import { colors } from "@/styles/commonStyles";
import Animated, { FadeIn, SlideInUp } from "react-native-reanimated";

interface MetricCard {
  id: string;
  title: string;
  value: string;
  unit: string;
  icon: string;
  color: string;
  trend: number;
}

interface Insight {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function HomeScreen() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [metrics, setMetrics] = useState<MetricCard[]>([
    {
      id: '1',
      title: 'Focus Score',
      value: '87',
      unit: '%',
      icon: 'target',
      color: '#6200ee',
      trend: 12,
    },
    {
      id: '2',
      title: 'Activity Streak',
      value: '24',
      unit: 'days',
      icon: 'flame.fill',
      color: '#ff4081',
      trend: 5,
    },
    {
      id: '3',
      title: 'Sleep Quality',
      value: '7.5',
      unit: 'hrs',
      icon: 'moon.stars.fill',
      color: '#03dac6',
      trend: -2,
    },
    {
      id: '4',
      title: 'Productivity',
      value: '92',
      unit: '%',
      icon: 'checkmark.circle.fill',
      color: '#4caf50',
      trend: 8,
    },
  ]);

  const [insights, setInsights] = useState<Insight[]>([
    {
      id: '1',
      title: 'Peak Productivity Hours',
      description: 'You\'re most productive between 10 AM – 2 PM. Schedule important tasks during this window.',
      icon: 'sun.max.fill',
      color: '#ff9800',
    },
    {
      id: '2',
      title: 'Music & Focus',
      description: 'Listening to upbeat playlists improves your focus score by 15%. Try it tomorrow!',
      icon: 'music.note',
      color: '#9c27b0',
    },
    {
      id: '3',
      title: 'Sleep Pattern',
      description: 'Your sleep quality improved 8% this week. Keep maintaining your 11 PM bedtime.',
      icon: 'moon.stars.fill',
      color: '#2196f3',
    },
  ]);

  const renderHeaderRight = () => (
    <Pressable style={styles.headerButtonContainer}>
      <IconSymbol name="bell.fill" color={colors.primary} size={24} />
    </Pressable>
  );

  const renderHeaderLeft = () => (
    <Pressable style={styles.headerButtonContainer}>
      <IconSymbol name="gear" color={colors.primary} size={24} />
    </Pressable>
  );

  const MetricCardComponent = ({ metric, index }: { metric: MetricCard; index: number }) => (
    <Animated.View
      entering={SlideInUp.delay(index * 100)}
      style={styles.metricCardWrapper}
    >
      <GlassView
        style={[
          styles.metricCard,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          }
        ]}
        glassEffectStyle="regular"
      >
        <View style={styles.metricHeader}>
          <View style={[styles.metricIcon, { backgroundColor: metric.color + '20' }]}>
            <IconSymbol name={metric.icon} color={metric.color} size={20} />
          </View>
          <View style={styles.metricTrend}>
            <IconSymbol
              name={metric.trend >= 0 ? 'arrow.up.right' : 'arrow.down.right'}
              color={metric.trend >= 0 ? colors.success : colors.error}
              size={14}
            />
            <Text style={[styles.trendText, { color: metric.trend >= 0 ? colors.success : colors.error }]}>
              {Math.abs(metric.trend)}%
            </Text>
          </View>
        </View>
        <Text style={[styles.metricTitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          {metric.title}
        </Text>
        <View style={styles.metricValue}>
          <Text style={[styles.value, { color: isDark ? colors.darkText : colors.text }]}>
            {metric.value}
          </Text>
          <Text style={[styles.unit, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            {metric.unit}
          </Text>
        </View>
      </GlassView>
    </Animated.View>
  );

  const InsightCardComponent = ({ insight, index }: { insight: Insight; index: number }) => (
    <Animated.View
      entering={FadeIn.delay(index * 150)}
      style={styles.insightCardWrapper}
    >
      <GlassView
        style={[
          styles.insightCard,
          {
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          }
        ]}
        glassEffectStyle="regular"
      >
        <View style={[styles.insightIconContainer, { backgroundColor: insight.color + '20' }]}>
          <IconSymbol name={insight.icon} color={insight.color} size={24} />
        </View>
        <View style={styles.insightContent}>
          <Text style={[styles.insightTitle, { color: isDark ? colors.darkText : colors.text }]}>
            {insight.title}
          </Text>
          <Text style={[styles.insightDescription, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            {insight.description}
          </Text>
        </View>
      </GlassView>
    </Animated.View>
  );

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: "InsightPulse",
            headerRight: renderHeaderRight,
            headerLeft: renderHeaderLeft,
          }}
        />
      )}
      <ScrollView
        style={[
          styles.container,
          { backgroundColor: isDark ? colors.darkBackground : colors.background }
        ]}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn} style={styles.header}>
          <Text style={[styles.greeting, { color: isDark ? colors.darkText : colors.text }]}>
            Welcome back, Alex
          </Text>
          <Text style={[styles.subGreeting, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            Here's your daily pulse
          </Text>
        </Animated.View>

        <View style={styles.metricsSection}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkText : colors.text }]}>
            Key Metrics
          </Text>
          <View style={styles.metricsGrid}>
            {metrics.map((metric, index) => (
              <MetricCardComponent key={metric.id} metric={metric} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.insightsSection}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.darkText : colors.text }]}>
            AI Insights
          </Text>
          {insights.map((insight, index) => (
            <InsightCardComponent key={insight.id} insight={insight} index={index} />
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            Last updated: Today at 2:45 PM
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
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
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    fontWeight: '500',
  },
  headerButtonContainer: {
    padding: 8,
  },
  metricsSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCardWrapper: {
    width: '48%',
  },
  metricCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
  },
  unit: {
    fontSize: 12,
    fontWeight: '500',
  },
  insightsSection: {
    marginBottom: 24,
  },
  insightCardWrapper: {
    marginBottom: 12,
  },
  insightCard: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
  },
  insightIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  insightDescription: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
