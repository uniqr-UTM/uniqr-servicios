import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { Icon } from './icon';
import { ThemedText } from './themed-text';

/** Contenedor de cada sección: migas, título, descripción y contenido con ancho máximo legible. */
export function Page({ title, description, crumbs, right, children }: {
  title: string; description?: string; crumbs?: { label: string; href: string }[]; right?: ReactNode; children: ReactNode;
}) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.xl, paddingBottom: 64, gap: spacing.xl, width: '100%', maxWidth: 1200 }}>
      <View style={{ gap: spacing.sm }}>
        {crumbs ? (
          <View accessibilityRole="navigation" aria-label="Ruta" style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.xs }}>
            {crumbs.map((c) => (
              <View key={c.href} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <Pressable accessibilityRole="link" onPress={() => router.navigate(c.href as never)}>
                  {({ hovered }) => (
                    <ThemedText variant="small" style={{ color: colors.primary, textDecorationLine: hovered ? 'underline' : 'none' }}>{c.label}</ThemedText>
                  )}
                </Pressable>
                <Icon name="chevron" color={colors.textSecondary} size={16} />
              </View>
            ))}
            <ThemedText variant="small">{title}</ThemedText>
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: spacing.lg }}>
          <View style={{ gap: spacing.xs, flexShrink: 1 }}>
            <ThemedText variant="title" role="heading" aria-level={1}>{title}</ThemedText>
            {description ? <ThemedText variant="small" style={{ fontSize: 16 }}>{description}</ThemedText> : null}
          </View>
          {right}
        </View>
      </View>
      {children}
    </ScrollView>
  );
}
