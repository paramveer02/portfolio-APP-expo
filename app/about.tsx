import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/Header';
import { Section } from '../components/Section';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';

export default function AboutScreen() {
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const skills = [
    { name: 'TypeScript', icon: 'code-slash' },
    { name: 'React / Next.js', icon: 'logo-react' },
    { name: 'Expo / React Native', icon: 'phone-portrait' },
    { name: 'AI Automation', icon: 'sparkles' },
    { name: 'Node.js & Python', icon: 'logo-nodejs' },
    { name: 'Serverless / Edge', icon: 'cloud-outline' },
    { name: 'PostgreSQL / MongoDB', icon: 'server' },
    { name: 'Design Systems', icon: 'color-palette-outline' },
  ];

  const experience = [
    {
      title: 'Fractional Head of Engineering',
      company: 'Freelance',
      period: '2016 - Present',
      description: 'Partnering with founders and product teams to ship automation-heavy web and mobile apps with measurable business outcomes.',
    },
    {
      title: 'Principal Engineer',
      company: 'Product Teams & Agencies',
      period: '2005 - 2016',
      description: 'Built platforms across finance, media, and health with a focus on resilience, performance budgets, and secure defaults.',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header title="About Me" showBack />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Section>
            <Text style={[styles.bioText, { color: colors.textSecondary }]}>
              Hi, I'm <Text style={[styles.highlight, { color: colors.primary }]}>Paramvir Marwah</Text>,
              a full-stack software engineer with over 20 years of shipping production systems
              across web, mobile, and AI automation.
            </Text>
            <Text style={[styles.bioText, { color: colors.textSecondary, marginTop: spacing.md }]}>
              I pair TypeScript-first delivery with automation pipelines that remove busywork.
              Expect right-aligned CTAs, glassy motion design, and a build partner who knows how to navigate stores,
              compliance, and continuous delivery.
            </Text>
          </Section>

          <Section title="Skills & Technologies">
            <View style={styles.skillsGrid}>
              {skills.map((skill) => (
                <View
                  key={skill.name}
                  style={[styles.skillCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                >
                  <Ionicons name={skill.icon as any} size={32} color={colors.primary} />
                  <Text style={[styles.skillName, { color: colors.text }]}>{skill.name}</Text>
                </View>
              ))}
            </View>
          </Section>

          <Section title="Experience">
            {experience.map((exp, index) => (
              <View
                key={index}
                style={[
                  styles.experienceCard,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  index !== experience.length - 1 && { marginBottom: spacing.md },
                ]}
              >
                <Text style={[styles.expTitle, { color: colors.text }]}>{exp.title}</Text>
                <Text style={[styles.expCompany, { color: colors.primary }]}>{exp.company}</Text>
                <Text style={[styles.expPeriod, { color: colors.textSecondary }]}>{exp.period}</Text>
                <Text style={[styles.expDescription, { color: colors.textSecondary }]}>
                  {exp.description}
                </Text>
              </View>
            ))}
          </Section>

          <Section title="Education">
            <View style={[styles.educationCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="school" size={32} color={colors.primary} />
              <View style={styles.educationContent}>
                <Text style={[styles.eduTitle, { color: colors.text }]}>
                  Bachelor's in Computer Science
                </Text>
                <Text style={[styles.eduDetail, { color: colors.textSecondary }]}>
                  University • 2017 - 2021
                </Text>
              </View>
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
  content: {
    padding: spacing.lg,
  },
  bioText: {
    fontSize: 16,
    lineHeight: 24,
  },
  highlight: {
    fontWeight: '600',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  skillCard: {
    width: '47%',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  skillName: {
    fontSize: 14,
    fontWeight: '600',
  },
  experienceCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  expTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  expCompany: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  expPeriod: {
    fontSize: 14,
    marginBottom: spacing.md,
  },
  expDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  educationCard: {
    flexDirection: 'row',
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.md,
  },
  educationContent: {
    flex: 1,
  },
  eduTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  eduDetail: {
    fontSize: 14,
  },
});
