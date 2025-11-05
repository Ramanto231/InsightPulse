// Analytics Service for InsightPulse
import { AnalyticsMetric, AIInsight, ActivityData } from "@/constants/Colors";

export interface AnalyticsService {
  generateInsights: (activityData: ActivityData[]) => AIInsight[];
  calculateTrends: (metrics: AnalyticsMetric[]) => number;
  aggregateData: (data: any[]) => any;
}

export const analyticsService: AnalyticsService = {
  generateInsights: (activityData: ActivityData[]): AIInsight[] => {
    console.log('Generating AI insights from activity data...');
    const insights: AIInsight[] = [];

    if (activityData.length === 0) {
      return insights;
    }

    // Calculate average focus score
    const avgFocus = activityData.reduce((sum, d) => sum + d.focusScore, 0) / activityData.length;
    if (avgFocus > 80) {
      insights.push({
        id: 'insight_focus_high',
        title: 'Excellent Focus Performance',
        description: `Your average focus score is ${Math.round(avgFocus)}%. Keep maintaining your current routine!`,
        icon: 'target',
        color: '#6200ee',
        confidence: 0.95,
        actionable: true,
      });
    }

    // Sleep analysis
    const avgSleep = activityData.reduce((sum, d) => sum + d.sleepHours, 0) / activityData.length;
    if (avgSleep < 7) {
      insights.push({
        id: 'insight_sleep_low',
        title: 'Sleep Improvement Needed',
        description: `Your average sleep is ${avgSleep.toFixed(1)} hours. Aim for 7-9 hours for optimal performance.`,
        icon: 'moon.stars.fill',
        color: '#2196f3',
        confidence: 0.88,
        actionable: true,
      });
    }

    // Streak analysis
    const currentStreak = activityData[activityData.length - 1]?.activityStreak || 0;
    if (currentStreak > 20) {
      insights.push({
        id: 'insight_streak_high',
        title: 'Amazing Consistency',
        description: `You've maintained a ${currentStreak}-day streak! You're in the top 5% of users.`,
        icon: 'flame.fill',
        color: '#ff4081',
        confidence: 0.99,
        actionable: false,
      });
    }

    return insights;
  },

  calculateTrends: (metrics: AnalyticsMetric[]): number => {
    if (metrics.length < 2) return 0;
    const recent = metrics[metrics.length - 1];
    const previous = metrics[metrics.length - 2];
    const recentValue = typeof recent.value === 'number' ? recent.value : 0;
    const previousValue = typeof previous.value === 'number' ? previous.value : 0;
    return ((recentValue - previousValue) / previousValue) * 100;
  },

  aggregateData: (data: any[]): any => {
    console.log('Aggregating data from multiple sources...');
    return {
      totalRecords: data.length,
      timestamp: new Date().toISOString(),
      aggregated: true,
    };
  },
};

// Global error logging for runtime errors

import { Platform } from "react-native";

// Simple debouncing to prevent duplicate errors
const recentErrors: { [key: string]: boolean } = {};
const clearErrorAfterDelay = (errorKey: string) => {
  setTimeout(() => delete recentErrors[errorKey], 100);
};

// Function to send errors to parent window (React frontend)
const sendErrorToParent = (level: string, message: string, data: any) => {
  // Create a simple key to identify duplicate errors
  const errorKey = `${level}:${message}:${JSON.stringify(data)}`;

  // Skip if we've seen this exact error recently
  if (recentErrors[errorKey]) {
    return;
  }

  // Mark this error as seen and schedule cleanup
  recentErrors[errorKey] = true;
  clearErrorAfterDelay(errorKey);

  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
      window.parent.postMessage({
        type: 'EXPO_ERROR',
        level: level,
        message: message,
        data: data,
        timestamp: new Date().toISOString(),
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
        source: 'expo-template'
      }, '*');
    } else {
      // Fallback to console if no parent window
      console.error('🚨 ERROR (no parent):', level, message, data);
    }
  } catch (error) {
    console.error('❌ Failed to send error to parent:', error);
  }
};

// Function to extract meaningful source location from stack trace
const extractSourceLocation = (stack: string): string => {
  if (!stack) return '';

  // Look for various patterns in the stack trace
  const patterns = [
    // Pattern for app files: app/filename.tsx:line:column
    /at .+\/(app\/[^:)]+):(\d+):(\d+)/,
    // Pattern for components: components/filename.tsx:line:column
    /at .+\/(components\/[^:)]+):(\d+):(\d+)/,
    // Pattern for any .tsx/.ts files
    /at .+\/([^/]+\.tsx?):(\d+):(\d+)/,
    // Pattern for bundle files with source maps
    /at .+\/([^/]+\.bundle[^:]*):(\d+):(\d+)/,
    // Pattern for any JavaScript file
    /at .+\/([^/\s:)]+\.[jt]sx?):(\d+):(\d+)/
  ];

  for (const pattern of patterns) {
    const match = stack.match(pattern);
    if (match) {
      return ` | Source: ${match[1]}:${match[2]}:${match[3]}`;
    }
  }

  // If no specific pattern matches, try to find any file reference
  const fileMatch = stack.match(/at .+\/([^/\s:)]+\.[jt]sx?):(\d+)/);
  if (fileMatch) {
    return ` | Source: ${fileMatch[1]}:${fileMatch[2]}`;
  }

  return '';
};

// Function to get caller information from stack trace
const getCallerInfo = (): string => {
  const stack = new Error().stack || '';
  const lines = stack.split('\n');

  // Skip the first few lines (Error, getCallerInfo, console override)
  for (let i = 3; i < lines.length; i++) {
    const line = lines[i];
    if (line.indexOf('app/') !== -1 || line.indexOf('components/') !== -1 || line.indexOf('.tsx') !== -1 || line.indexOf('.ts') !== -1) {
      const match = line.match(/at .+\/([^/\s:)]+\.[jt]sx?):(\d+):(\d+)/);
      if (match) {
        return ` | Called from: ${match[1]}:${match[2]}:${match[3]}`;
      }
    }
  }

  return '';
};

export const setupErrorLogging = () => {
  // Capture unhandled errors in web environment
  if (typeof window !== 'undefined') {
    // Override window.onerror to catch JavaScript errors
    window.onerror = (message, source, lineno, colno, error) => {
      const sourceFile = source ? source.split('/').pop() : 'unknown';
      const errorData = {
        message: message,
        source: `${sourceFile}:${lineno}:${colno}`,
        line: lineno,
        column: colno,
        error: error?.stack || error,
        timestamp: new Date().toISOString()
      };

      console.error('🚨 RUNTIME ERROR:', errorData);
      sendErrorToParent('error', 'JavaScript Runtime Error', errorData);
      return false; // Don't prevent default error handling
    };
    // check if platform is web
    if (Platform.OS === 'web') {
      // Capture unhandled promise rejections
      window.addEventListener('unhandledrejection', (event) => {
          const errorData = {
          reason: event.reason,
          timestamp: new Date().toISOString()
        };

        console.error('🚨 UNHANDLED PROMISE REJECTION:', errorData);
        sendErrorToParent('error', 'Unhandled Promise Rejection', errorData);
      });
    }
  }

  // Store original console methods
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  const originalConsoleLog = console.log;

  // UNCOMMENT BELOW CODE TO GET MORE SENSITIVE ERROR LOGGING (usually many errors triggered per 1 uncaught runtime error)

  // Override console.error to capture more detailed information
  // console.error = (...args: any[]) => {
  //   const stack = new Error().stack || '';
  //   const sourceInfo = extractSourceLocation(stack);
  //   const callerInfo = getCallerInfo();

  //   // Create enhanced message with source information
  //   const enhancedMessage = args.join(' ') + sourceInfo + callerInfo;

  //   // Add timestamp and make it stand out in Metro logs
  //   originalConsoleError('🔥🔥🔥 ERROR:', new Date().toISOString(), enhancedMessage);

  //   // Also send to parent
  //   sendErrorToParent('error', 'Console Error', enhancedMessage);
  // };

  // Override console.warn to capture warnings with source location
  // console.warn = (...args: any[]) => {
  //   const stack = new Error().stack || '';
  //   const sourceInfo = extractSourceLocation(stack);
  //   const callerInfo = getCallerInfo();

  //   // Create enhanced message with source information
  //   const enhancedMessage = args.join(' ') + sourceInfo + callerInfo;

  //   originalConsoleWarn('⚠️ WARNING:', new Date().toISOString(), enhancedMessage);

  //   // Also send to parent
  //   sendErrorToParent('warn', 'Console Warning', enhancedMessage);
  // };

  // // Also override console.log to catch any logs that might contain error information
  // console.log = (...args: any[]) => {
  //   const message = args.join(' ');

  //   // Check if this log message contains warning/error keywords
  //   if (message.indexOf('deprecated') !== -1 || message.indexOf('warning') !== -1 || message.indexOf('error') !== -1) {
  //     const stack = new Error().stack || '';
  //     const sourceInfo = extractSourceLocation(stack);
  //     const callerInfo = getCallerInfo();

  //     const enhancedMessage = message + sourceInfo + callerInfo;

  //     originalConsoleLog('📝 LOG (potential issue):', new Date().toISOString(), enhancedMessage);
  //     sendErrorToParent('info', 'Console Log (potential issue)', enhancedMessage);
  //   } else {
  //     // Normal log, just pass through
  //     originalConsoleLog(...args);
  //   }
  // };

  // Try to intercept React Native warnings at a lower level
  if (typeof window !== 'undefined' && (window as any).__DEV__) {
    // Override React's warning system if available
    const originalWarn = (window as any).console?.warn || console.warn;

    // Monkey patch any React warning functions
    if ((window as any).React && (window as any).React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) {
      const internals = (window as any).React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      if (internals.ReactDebugCurrentFrame) {
        const originalGetStackAddendum = internals.ReactDebugCurrentFrame.getStackAddendum;
        internals.ReactDebugCurrentFrame.getStackAddendum = function() {
          const stack = originalGetStackAddendum ? originalGetStackAddendum.call(this) : '';
          return stack + ' | Enhanced by error logger';
        };
      }
    }
  }
};
