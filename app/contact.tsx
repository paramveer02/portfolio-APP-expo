import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { ContactForm } from '../components/ContactForm';
import { Section } from '../components/Section';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing, borderRadius } from '../lib/theme';
import * as Linking from 'expo-linking';

export default function ContactScreen() {
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const contactInfo = [
    {
      icon: 'mail',
      label: 'Email',
      value: 'hello@paramvir.dev',
      url: 'mailto:hello@paramvir.dev?subject=Project%20Inquiry',
    },
    {
      icon: 'call',
      label: 'Book a call',
      value: '15-minute fit call',
      url: 'https://calendly.com/paramvir-dev/intro',
    },
    {
      icon: 'logo-linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/paramvir-dev',
      url: 'https://linkedin.com/in/paramvir-dev',
    },
    {
      icon: 'logo-github',
      label: 'GitHub',
      value: 'github.com/paramvir-dev',
      url: 'https://github.com/paramvir-dev',
    },
    {
      icon: 'location',
      label: 'Location',
      value: 'Remote · Available worldwide',
    },
  ];

  const handleLink = async (url?: string) => {
    if (!url) return;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  };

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
              <TouchableOpacity
                key={index}
                onPress={() => handleLink(info.url)}
                disabled={!info.url}
                activeOpacity={info.url ? 0.8 : 1}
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
              </TouchableOpacity>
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
