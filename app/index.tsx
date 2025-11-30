import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Section } from '../components/Section';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const gradientColors = theme === 'light' 
    ? ['#2563EB', '#3B82F6', '#60A5FA'] as const
    : ['#1E3A8A', '#2563EB', '#3B82F6'] as const;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={gradientColors}
          style={styles.heroSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.heroTitle}>Paramvir Marwah</Text>
          <Text style={styles.heroSubtitle}>Full Stack Developer</Text>
          <Text style={styles.heroPitch}>
            Building modern, scalable web and mobile applications with cutting-edge technologies
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          <Section>
            <Text style={[styles.sectionText, { color: colors.textSecondary }]}>
              Passionate about creating beautiful, functional applications that solve real-world problems. 
              With expertise in MERN stack, Python/Django, and React Native, I bring ideas to life.
            </Text>
          </Section>

          <Section title="Quick Links">
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: colors.primary }]}
                onPress={() => router.push('/projects')}
                activeOpacity={0.8}
              >
                <Ionicons name="folder-outline" size={24} color="#FFFFFF" />
                <Text style={styles.buttonText}>View Projects</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: colors.accent }]}
                onPress={() => router.push('/about')}
                activeOpacity={0.8}
              >
                <Ionicons name="person-outline" size={24} color="#FFFFFF" />
                <Text style={styles.buttonText}>About Me</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: colors.success }]}
                onPress={() => router.push('/contact')}
                activeOpacity={0.8}
              >
                <Ionicons name="mail-outline" size={24} color="#FFFFFF" />
                <Text style={styles.buttonText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </Section>

          <Section title="Featured Skills">
            <View style={styles.skillsContainer}>
              {['React', 'Node.js', 'Python', 'Django', 'TypeScript', 'Expo', 'MongoDB', 'PostgreSQL'].map((skill) => (
                <View key={skill} style={[styles.skillTag, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text style={[styles.skillText, { color: colors.text }]}>{skill}</Text>
                </View>
              ))}
            </View>
          </Section>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroSection: {
    padding: spacing.xl,
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  heroSubtitle: {
    fontSize: 20,
    fontWeight: '500',
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  heroPitch: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.85,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
  content: {
    padding: spacing.lg,
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
  },
  buttonContainer: {
    gap: spacing.md,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  skillTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  },
  skillText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
