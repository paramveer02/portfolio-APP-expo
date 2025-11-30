import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../../components/Header';
import { useStore } from '../../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../../lib/theme';

const { width } = Dimensions.get('window');

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useStore((state) => state.theme);
  const projects = useStore((state) => state.projects);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Project Not Found" showBack />
        <View style={styles.centerContent}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            Project not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const openLink = (url?: string) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header title={project.title} showBack />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.imageCarousel}
        >
          {project.images.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
          ))}
        </ScrollView>

        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>{project.title}</Text>

          <View style={styles.tagsContainer}>
            {project.tags.map((tag) => (
              <View key={tag} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {project.fullDescription}
          </Text>

          {(project.githubUrl || project.liveUrl) && (
            <View style={styles.linksContainer}>
              {project.githubUrl && (
                <TouchableOpacity
                  style={[styles.linkButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => openLink(project.githubUrl)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="logo-github" size={20} color={colors.text} />
                  <Text style={[styles.linkText, { color: colors.text }]}>View Code</Text>
                </TouchableOpacity>
              )}

              {project.liveUrl && (
                <TouchableOpacity
                  style={[styles.linkButton, { backgroundColor: colors.primary }]}
                  onPress={() => openLink(project.liveUrl)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="open-outline" size={20} color="#FFFFFF" />
                  <Text style={[styles.linkText, { color: '#FFFFFF' }]}>Live Demo</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  imageCarousel: {
    height: 280,
  },
  image: {
    width,
    height: 280,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  linksContainer: {
    gap: spacing.md,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
    borderWidth: 1,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
  },
});
