import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Project } from '../data/projects';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.md * 3) / 2;

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = React.memo<ProjectCardProps>(({ project }) => {
  const router = useRouter();
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.shadow }]}
      onPress={() => router.push(`/projects/${project.id}`)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: project.images[0] }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {project.title}
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {project.description}
        </Text>
        <View style={styles.tagsContainer}>
          {project.tags.slice(0, 2).map((tag) => (
            <View key={tag} style={[styles.tag, { backgroundColor: colors.primary + '20' }]}>
              <Text style={[styles.tagText, { color: colors.primary }]}>{tag}</Text>
            </View>
          ))}
          {project.tags.length > 2 && (
            <Text style={[styles.moreText, { color: colors.textSecondary }]}>
              +{project.tags.length - 2}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
  },
  content: {
    padding: spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 13,
    marginBottom: spacing.sm,
    lineHeight: 18,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '500',
  },
  moreText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
