import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { ThemedText } from './themed-text';

/** Tarjeta blanca con título opcional y acciones a la derecha. */
export function Card({ title, subtitle, right, children, padded = true, style }: {
  title?: string; subtitle?: string; right?: ReactNode; children: ReactNode; padded?: boolean; style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.separator, overflow: 'hidden' }, style]}>
      {title ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: padded ? 0 : spacing.lg }}>
          <View style={{ gap: 2, flexShrink: 1 }}>
            <ThemedText variant="heading">{title}</ThemedText>
            {subtitle ? <ThemedText variant="small">{subtitle}</ThemedText> : null}
          </View>
          {right}
        </View>
      ) : null}
      <View style={padded ? { padding: spacing.xl, paddingTop: title ? spacing.lg : spacing.xl, gap: spacing.lg } : undefined}>{children}</View>
    </View>
  );
}

/** Pares etiqueta–valor en línea, que se acomodan en varias filas si no caben. */
export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.xxl, rowGap: spacing.md }}>
      {items.map((i) => (
        <View key={i.label} style={{ gap: 2 }}>
          <ThemedText variant="label">{i.label}</ThemedText>
          {typeof i.value === 'string' ? <ThemedText variant="strong" selectable>{i.value}</ThemedText> : i.value}
        </View>
      ))}
    </View>
  );
}
