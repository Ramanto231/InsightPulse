import * as React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import { ExtensionStorage } from "@bacons/apple-targets";
import { AnalyticsMetric, AIInsight, UserProfile, ActivityData } from "@/constants/Colors";

// Initialize storage with your group ID
const storage = new ExtensionStorage(
  "group.com.<user_name>.<app_name>"
);

type WidgetContextType = {
  refreshWidget: () => void;
  metrics: AnalyticsMetric[];
  insights: AIInsight[];
  userProfile: UserProfile | null;
  activityData: ActivityData[];
  isLoading: boolean;
  error: string | null;
  refreshMetrics: () => Promise<void>;
  updateUserProfile: (profile: UserProfile) => void;
  addInsight: (insight: AIInsight) => void;
};

const WidgetContext = createContext<WidgetContextType | null>(null);

export function WidgetProvider({ children }: { children: React.ReactNode }) {
  const [metrics, setMetrics] = useState<AnalyticsMetric[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activityData, setActivityData] = useState<ActivityData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update widget state whenever what we want to show changes
  React.useEffect(() => {
    // set widget_state to null if we want to reset the widget
    // storage.set("widget_state", null);

    // Refresh widget
    ExtensionStorage.reloadWidget();
  }, []);

  const refreshWidget = useCallback(() => {
    ExtensionStorage.reloadWidget();
  }, []);

  const refreshMetrics = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log('Refreshing analytics metrics...');
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('Metrics refreshed successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to refresh metrics';
      setError(errorMessage);
      console.error('Error refreshing metrics:', errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateUserProfile = useCallback((profile: UserProfile) => {
    setUserProfile(profile);
    console.log('User profile updated:', profile.name);
  }, []);

  const addInsight = useCallback((insight: AIInsight) => {
    setInsights(prev => [insight, ...prev]);
    console.log('New insight added:', insight.title);
  }, []);

  return (
    <WidgetContext.Provider value={{
      refreshWidget,
      metrics,
      insights,
      userProfile,
      activityData,
      isLoading,
      error,
      refreshMetrics,
      updateUserProfile,
      addInsight,
    }}>
      {children}
    </WidgetContext.Provider>
  );
}

export const useWidget = () => {
  const context = useContext(WidgetContext);
  if (!context) {
    throw new Error("useWidget must be used within a WidgetProvider");
  }
  return context;
};
