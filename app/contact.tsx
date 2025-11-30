import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { ContactForm } from '../components/ContactForm';
import { Section } from '../components/Section';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';

export default function ContactScreen() {
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const contactInfo = [
    {
      icon: 'mail',
      label: 'Email',
      value: 'paramvir.marwah@example.com',
    },
    {
      icon: 'location',
      label: 'Location',
      value: 'Available for Remote Work',
    },
    {
      icon: 'logo-github',
      label: 'GitHub',
      value: 'github.com/paramvirmarwah',
    },
    {
      icon: 'logo-linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/paramvirmarwah',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Header title="Contact" showBack />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Section>
            <Text style={[styles.introText, { color: colors.textSecondary }]}>
              Have a project in mind or just want to connect? 
              Feel free to reach out. I'd love to hear from you!
            </Text>
          </Section>

          <Section title="Get in Touch">
            <ContactForm />
          </Section>

          <Section title="Contact Information">
            {contactInfo.map((info, index) => (
              <View
                key={index}
                style={[
                  styles.contactInfoCard,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  index !== contactInfo.length - 1 && { marginBottom: spacing.md },
                ]}
              >
                <Ionicons name={info.icon as any} size={24} color={colors.primary} />
                <View style={styles.contactInfoContent}>
                  <Text style={[styles.contactLabel, { color: colors.textSecondary }]}>
                    {info.label}
                  </Text>
                  <Text style={[styles.contactValue, { color: colors.text }]}>
                    {info.value}
                  </Text>
                </View>
              </View>
            ))}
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
  introText: {
    fontSize: 16,
    lineHeight: 24,
  },
  contactInfoCard: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.md,
    alignItems: 'center',
  },
  contactInfoContent: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    marginBottom: spacing.xs,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: '500',
  },
});
