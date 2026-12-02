import { View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { Icon, type IconName } from './icon';
import { ThemedText } from './themed-text';

export const tones = {
  neutral: { fg: colors.textSecondary, bg: colors.pressed, icon: 'clock' },
  warning: { fg: colors.warning, bg: colors.warningSoft, icon: 'warning' },
  error: { fg: colors.error, bg: colors.errorSoft, icon: 'error' },
  success: { fg: colors.success, bg: colors.successSoft, icon: 'check' },
  review: { fg: colors.warning, bg: colors.warningSoft, icon: 'review' },
} as const satisfies Record<string, { fg: string; bg: string; icon: IconName }>;

export type Tone = keyof typeof tones;

/** Estado con icono + texto: nunca depende solo del color. */
export function Badge({ tone, label }: { tone: Tone; label: string }) {
  const t = tones[tone];
  return (
    <View
      style={{
        flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: spacing.xs,
        backgroundColor: t.bg, borderRadius: radius.sm, borderCurve: 'continuous',
        paddingHorizontal: spacing.sm, paddingVertical: 3, // ajuste óptico
      }}>
      <Icon name={t.icon} color={t.fg} size={16} />
      <ThemedText variant="smallStrong" style={{ color: t.fg, flexShrink: 1 }}>{label}</ThemedText>
    </View>
  );
}
