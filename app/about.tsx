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
    { name: 'React', icon: 'logo-react' },
    { name: 'Node.js', icon: 'logo-nodejs' },
    { name: 'Python', icon: 'logo-python' },
    { name: 'TypeScript', icon: 'code-slash' },
    { name: 'MongoDB', icon: 'server' },
    { name: 'PostgreSQL', icon: 'server' },
    { name: 'Django', icon: 'server' },
    { name: 'React Native', icon: 'phone-portrait' },
  ];

  const experience = [
    {
      title: 'Full Stack Developer',
      company: 'Freelance',
      period: '2022 - Present',
      description: 'Building modern web and mobile applications for clients worldwide',
    },
    {
      title: 'Backend Developer',
      company: 'Tech Startup',
      period: '2020 - 2022',
      description: 'Developed scalable APIs and microservices using Python and Node.js',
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
              a passionate Full Stack Developer with 3 years of experience in building modern, 
              scalable web and mobile applications.
            </Text>
            <Text style={[styles.bioText, { color: colors.textSecondary, marginTop: spacing.md }]}>
              I specialize in the MERN stack, Python/Django, and React Native, combining creativity 
              with technical expertise to deliver high-quality solutions that solve real-world problems.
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
