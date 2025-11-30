import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../components/Header';
import { ProjectCard } from '../../components/ProjectCard';
import { useStore } from '../../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../../lib/theme';
import { Project } from '../../data/projects';

export default function ProjectsScreen() {
  const theme = useStore((state) => state.theme);
  const filterTag = useStore((state) => state.filterTag);
  const setFilterTag = useStore((state) => state.setFilterTag);
  const getFilteredProjects = useStore((state) => state.getFilteredProjects);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const filteredProjects = useMemo(() => getFilteredProjects(), [filterTag, getFilteredProjects]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    useStore.getState().projects.forEach((project) => {
      project.tags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, []);

  const renderProject = useCallback(({ item }: { item: Project }) => {
    return <ProjectCard project={item} />;
  }, []);

  const keyExtractor = useCallback((item: Project) => item.id, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header title="Projects" showBack={false} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        <TouchableOpacity
          style={[
            styles.filterTag,
            {
              backgroundColor: filterTag === null ? colors.primary : colors.surface,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setFilterTag(null)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.filterTagText,
              { color: filterTag === null ? '#FFFFFF' : colors.text },
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        {allTags.map((tag) => (
          <TouchableOpacity
            key={tag}
            style={[
              styles.filterTag,
              {
                backgroundColor: filterTag === tag ? colors.primary : colors.surface,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setFilterTag(tag)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterTagText,
                { color: filterTag === tag ? '#FFFFFF' : colors.text },
              ]}
            >
              {tag}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredProjects}
        renderItem={renderProject}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={21}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterContainer: {
    maxHeight: 60,
    borderBottomWidth: 1,
  },
  filterContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  filterTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  },
  filterTagText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    padding: spacing.md,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
