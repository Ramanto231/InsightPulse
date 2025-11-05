import { StyleSheet, Text, View, Pressable, ScrollView, TextInput, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { GlassView } from 'expo-glass-effect';
import { useTheme } from '@react-navigation/native';
import { colors } from '@/styles/commonStyles';
import { useState } from 'react';
import { IconSymbol } from '@/components/IconSymbol';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

export default function Modal() {
  const theme = useTheme();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = () => {
    console.log(isLogin ? 'Logging in...' : 'Signing up...');
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeIn} style={styles.header}>
          <View style={[{ width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primary + '20', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }]}>
            <IconSymbol name="sparkles" color={colors.primary} size={32} />
          </View>
          <Text style={[styles.title, { color: isDark ? colors.darkText : colors.text }]}>
            {isLogin ? 'Welcome Back' : 'Join InsightPulse'}
          </Text>
          <Text style={[styles.subtitle, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
            {isLogin ? 'Sign in to your account' : 'Create your analytics dashboard'}
          </Text>
        </Animated.View>

        <Animated.View entering={SlideInUp} style={styles.form}>
          <View style={[
            styles.inputContainer,
            {
              backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
              borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            }
          ]}>
            <IconSymbol name="envelope.fill" color={colors.primary} size={20} />
            <TextInput
              style={[styles.input, { color: isDark ? colors.darkText : colors.text }]}
              placeholder="Email"
              placeholderTextColor={isDark ? colors.darkTextSecondary : colors.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          <View style={[
            styles.inputContainer,
            {
              backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
              borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            }
          ]}>
            <IconSymbol name="lock.fill" color={colors.primary} size={20} />
            <TextInput
              style={[styles.input, { color: isDark ? colors.darkText : colors.text }]}
              placeholder="Password"
              placeholderTextColor={isDark ? colors.darkTextSecondary : colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <Pressable style={styles.button} onPress={handleAuth}>
            <Text style={styles.buttonText}>{isLogin ? 'Sign In' : 'Create Account'}</Text>
          </Pressable>

          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: isDark ? colors.darkGrey : colors.grey }]} />
            <Text style={[styles.dividerText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              or
            </Text>
            <View style={[styles.dividerLine, { backgroundColor: isDark ? colors.darkGrey : colors.grey }]} />
          </View>

          <View style={styles.socialButtons}>
            <Pressable style={[
              styles.socialButton,
              {
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              }
            ]}>
              <IconSymbol name="apple.logo" color={isDark ? colors.darkText : colors.text} size={24} />
            </Pressable>
            <Pressable style={[
              styles.socialButton,
              {
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.02)',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              }
            ]}>
              <IconSymbol name="globe" color={isDark ? colors.darkText : colors.text} size={24} />
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
            </Text>
            <Pressable onPress={() => setIsLogin(!isLogin)}>
              <Text style={[styles.footerText, styles.link]}>
                {isLogin ? 'Sign Up' : 'Sign In'}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>

      <Pressable
        style={[styles.closeButton, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }]}
        onPress={() => router.back()}
      >
        <IconSymbol name="xmark" color={isDark ? colors.darkText : colors.text} size={20} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  form: {
    width: '100%',
    gap: 16,
  },
  inputContainer: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  socialButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  socialButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  link: {
    color: colors.primary,
    fontWeight: '600',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
