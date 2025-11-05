import React from "react";
import { View, ViewStyle, Text, useColorScheme } from "react-native";
import { colors } from "@/styles/commonStyles";

interface IconCircleProps {
  emoji: string;
  backgroundColor?: string;
  size?: number;
  style?: ViewStyle;
}

interface ProgressCircleProps {
  percentage: number;
  size?: number;
  color?: string;
  label?: string;
  showPercentage?: boolean;
}

export function IconCircle({
  emoji,
  backgroundColor = "lightblue",
  size = 48,
  style,
}: IconCircleProps) {
  return (
    <View
      style={[
        {
          backgroundColor,
          width: size,
          height: size,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      <Text style={{ fontSize: 22 }}>{emoji}</Text>
    </View>
  );
}

export function ProgressCircle({
  percentage,
  size = 100,
  color = colors.primary,
  label,
  showPercentage = true,
}: ProgressCircleProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const radius = size / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <View style={[
      {
        width: size,
        height: size,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
      }
    ]}>
      <svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isDark ? colors.darkGrey : colors.grey}
          strokeWidth="4"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        {showPercentage && (
          <Text style={{ fontSize: 20, fontWeight: '700', color: isDark ? colors.darkText : colors.text }}>
            {Math.round(percentage)}%
          </Text>
        )}
        {label && (
          <Text style={{ fontSize: 12, fontWeight: '500', marginTop: 4, color: isDark ? colors.darkTextSecondary : colors.textSecondary }}>
            {label}
          </Text>
        )}
      </View>
    </View>
  );
}
