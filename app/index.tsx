import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Header } from '../components/Header';
import { Section } from '../components/Section';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';
import { Project } from '../data/projects';

const highlightStats = [
  { label: '20+ years', value: 'Building software that ships', icon: 'sparkles-outline' },
  { label: '45 launches', value: 'Products delivered to prod', icon: 'rocket-outline' },
  { label: '4 live builds', value: 'Ready to demo now', icon: 'flash-outline' },
];

const capabilityPillars = [
  {
    title: 'AI Automation',
    copy: 'Workflow orchestration, LLM prompting, retrieval, and guardrails that keep humans in the loop.',
    icon: 'cloud-outline',
  },
  {
    title: 'Web Engineering',
    copy: 'TypeScript-first delivery, performance budgets, and conversion-grade UX for every screen.',
    icon: 'code-slash-outline',
  },
  {
    title: 'Mobile Craft',
    copy: 'Expo-native craft with Reanimated polish, offline-ready flows, and App Store safe defaults.',
    icon: 'phone-portrait-outline',
  },
];

const testimonial = {
  quote: '“The fastest engineering partner we have worked with. From concept to launch in weeks with zero drama.”',
  name: 'Director of Product, Series B SaaS',
};

export default function HomeScreen() {
  const router = useRouter();
  const theme = useStore((state) => state.theme);
  const projects = useStore((state) => state.projects);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const featuredProjects = useMemo<Project[]>(
    () => projects.filter((p) => p.featured).slice(0, 3),
    [projects]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header showSettings />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#0A0A0D', '#111111']}
          style={styles.heroSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroBadgeRow}>
            <View style={[styles.heroBadge, { borderColor: colors.accent }]}>
              <Ionicons name="shield-checkmark-outline" size={16} color="#FFFFFF" />
              <Text style={styles.heroBadgeText}>Enterprise-grade delivery</Text>
            </View>
            <View style={[styles.heroBadge, { borderColor: colors.accent }]}>
              <Ionicons name="time-outline" size={16} color="#FFFFFF" />
              <Text style={styles.heroBadgeText}>Deployable today</Text>
            </View>
          </View>

          <View style={styles.heroCopy}>
            <Text style={styles.heroEyebrow}>Paramvir Marwah · Freelance Full Stack & AI Engineer</Text>
            <Text style={styles.heroTitle}>Black & White. Bold. Built for 2025.</Text>
            <Text style={styles.heroSubtitle}>
              I design, automate, and ship revenue-ready digital products. Modern TypeScript, Expo-native
              polish, AI workflows, and right-aligned CTAs that convert.
            </Text>

            <View style={styles.ctaRow}>
              <TouchableOpacity
                style={[styles.primaryCta, { backgroundColor: colors.primary }]}
                activeOpacity={0.85}
                onPress={() => router.push('/contact')}
              >
                <Text style={styles.primaryCtaText}>Book a build sprint</Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.secondaryCta, { borderColor: colors.accent }]}
                activeOpacity={0.8}
                onPress={() => router.push('/projects')}
              >
                <Text style={[styles.secondaryCtaText, { color: colors.text }]}>See case studies</Text>
                <Ionicons name="open-outline" size={18} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.heroDecorRight}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
              }}
              style={styles.heroImage}
              contentFit="cover"
              transition={200}
            />
            <LinearGradient
              colors={['rgba(255,255,255,0.08)', 'rgba(17,17,17,0.5)']}
              style={styles.heroGlass}
            >
              <Text style={styles.heroGlassLabel}>Realtime AI</Text>
              <Text style={styles.heroGlassValue}>LLM + Automations</Text>
            </LinearGradient>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <Section>
            <Text style={[styles.sectionIntro, { color: colors.textSecondary }]}>I build premium experiences for founders and teams who need reliable execution, motion-rich UX, and real-world automation that reduces busywork.</Text>
          </Section>

          <Section title="Signals">
            <View style={styles.statsRow}>
              {highlightStats.map((stat) => (
                <View
                  key={stat.label}
                  style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}
                >
                  <Ionicons name={stat.icon as any} size={20} color={colors.text} />
                  <View style={styles.statCopy}>
                    <Text style={[styles.statLabel, { color: colors.text }]}>{stat.label}</Text>
                    <Text style={[styles.statValue, { color: colors.textSecondary }]}>{stat.value}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Section>

          <Section title="Featured projects">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.projectRow}
            >
              {featuredProjects.map((project) => (
                <TouchableOpacity
                  key={project.id}
                  style={[styles.projectCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                  activeOpacity={0.85}
                  onPress={() => router.push(`/projects/${project.id}`)}
                >
                  <Image
                    source={{ uri: project.images[0] }}
                    style={styles.projectImage}
                    contentFit="cover"
                    transition={200}
                  />
                  <View style={styles.projectMeta}>
                    <Text style={[styles.projectTitle, { color: colors.text }]} numberOfLines={2}>
                      {project.title}
                    </Text>
                    <Text style={[styles.projectCopy, { color: colors.textSecondary }]} numberOfLines={3}>
                      {project.description}
                    </Text>
                    <View style={styles.projectTags}>
                      {project.tags.slice(0, 3).map((tag) => (
                        <View key={tag} style={[styles.tag, { borderColor: colors.border }]}>
                          <Text style={[styles.tagText, { color: colors.text }]}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Section>

          <Section title="Service pillars">
            <View style={styles.pillarsGrid}>
              {capabilityPillars.map((pillar) => (
                <View
                  key={pillar.title}
                  style={[styles.pillarCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                >
                  <View style={styles.pillarHeader}>
                    <Text style={[styles.pillarTitle, { color: colors.text }]}>{pillar.title}</Text>
                    <Ionicons name={pillar.icon as any} size={18} color={colors.text} />
                  </View>
                  <Text style={[styles.pillarCopy, { color: colors.textSecondary }]}>{pillar.copy}</Text>
                  <TouchableOpacity
                    onPress={() => router.push('/contact')}
                    style={styles.pillarCta}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.pillarCtaText, { color: colors.text }]}>Schedule this</Text>
                    <Ionicons name="arrow-forward" size={16} color={colors.text} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </Section>

          <Section title="Stack & skills">
            <View style={styles.skillsWrap}>
              {[ 'TypeScript everywhere', 'Expo + React Native', 'React + Next.js', 'AI pipelines', 'Edge/serverless', 'Automation (CRMs, ops)', 'Design systems', 'Performance budgets', 'Secure defaults' ].map((skill) => (
                <View key={skill} style={[styles.skillChip, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Ionicons name="ellipse" size={8} color={colors.text} />
                  <Text style={[styles.skillChipText, { color: colors.text }]}>{skill}</Text>
                </View>
              ))}
            </View>
          </Section>

          <Section title="Testimonials">
            <View style={[styles.testimonialCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Text style={[styles.testimonialQuote, { color: colors.text }]}>{testimonial.quote}</Text>
              <Text style={[styles.testimonialName, { color: colors.textSecondary }]}>{testimonial.name}</Text>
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
    padding: spacing.lg,
    paddingTop: spacing.xl,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    letterSpacing: 0.2,
  },
  heroCopy: {
    maxWidth: 520,
  },
  heroEyebrow: {
    color: '#D1D5DB',
    fontSize: 14,
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: spacing.sm,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    color: '#E5E7EB',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  ctaRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  primaryCtaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  secondaryCtaText: {
    fontSize: 15,
    fontWeight: '600',
  },
  heroDecorRight: {
    position: 'absolute',
    right: spacing.lg,
    bottom: -spacing.md,
    width: 180,
    height: 220,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGlass: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  heroGlassLabel: {
    color: '#E5E7EB',
    fontSize: 12,
  },
  heroGlassValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    padding: spacing.lg,
  },
  sectionIntro: {
    fontSize: 16,
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    gap: spacing.sm,
  },
  statCopy: {
    gap: spacing.xs,
  },
  statLabel: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  statValue: {
    fontSize: 13,
  },
  projectRow: {
    gap: spacing.md,
    paddingRight: spacing.md,
  },
  projectCard: {
    width: 260,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  projectImage: {
    width: '100%',
    height: 140,
  },
  projectMeta: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  projectCopy: {
    fontSize: 13,
    lineHeight: 18,
  },
  projectTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  pillarsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  pillarCard: {
    width: '48%',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    gap: spacing.md,
  },
  pillarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pillarTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  pillarCopy: {
    fontSize: 14,
    lineHeight: 20,
  },
  pillarCta: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: spacing.xs,
  },
  pillarCtaText: {
    fontSize: 13,
    fontWeight: '600',
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
  },
  skillChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  testimonialCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    gap: spacing.md,
  },
  testimonialQuote: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  testimonialName: {
    fontSize: 13,
    letterSpacing: 0.2,
  },
});

