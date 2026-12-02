import { View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { tones, type Tone } from './badge';
import { Icon, type IconName } from './icon';
import { ThemedText } from './themed-text';

type Props = { tone: Tone | 'info'; title?: string; text: string; icon?: IconName; children?: React.ReactNode };

export function Notice({ tone, title, text, icon, children }: Props) {
  const t = tone === 'info' ? { fg: colors.textSecondary, bg: colors.pressed, icon: 'info' as const } : tones[tone];
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ flexDirection: 'row', gap: spacing.md, backgroundColor: t.bg, padding: spacing.lg, borderRadius: radius.md, borderCurve: 'continuous' }}>
      <Icon name={icon ?? t.icon} color={t.fg} />
      <View style={{ flex: 1, gap: spacing.xs }}>
        {title ? <ThemedText variant="strong" style={{ color: t.fg }}>{title}</ThemedText> : null}
        <ThemedText selectable style={{ color: colors.text }}>{text}</ThemedText>
        {children}
      </View>
    </View>
  );
}
