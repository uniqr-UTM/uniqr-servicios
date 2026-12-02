import { Pressable, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { ThemedText } from './themed-text';

/** Filtro de selección única. El seleccionado se marca con relleno y con el estado accesible. */
export function Chips<T extends string>({ label, showLabel, options, value, onChange }: {
  label: string; showLabel?: boolean; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <View style={{ gap: spacing.xs }}>
    {showLabel ? <ThemedText variant="strong">{label}</ThemedText> : null}
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {options.map((o) => {
        const sel = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: sel }}
            aria-checked={sel}
            onPress={() => onChange(o.value)}
            style={({ hovered }) => ({
              minHeight: 40, justifyContent: 'center', paddingHorizontal: spacing.lg, borderRadius: radius.full, borderWidth: 1,
              borderColor: sel ? colors.primary : colors.control,
              backgroundColor: sel ? colors.primary : hovered ? colors.primarySoft : colors.surface,
            })}>
            <ThemedText variant="smallStrong" style={{ color: sel ? colors.onPrimary : colors.text }}>{o.label}</ThemedText>
          </Pressable>
        );
      })}
    </View>
    </View>
  );
}

/** Opciones de radio en vertical, sin preselección (H5). */
export function RadioList<T extends string>({ label, options, value, onChange }: {
  label: string; options: { value: T; label: string; help?: string }[]; value: T | null; onChange: (v: T) => void;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ gap: spacing.sm }}>
      <ThemedText variant="strong">{label}</ThemedText>
      {options.map((o) => {
        const sel = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: sel }}
            aria-checked={sel}
            onPress={() => onChange(o.value)}
            style={({ hovered }) => ({
              flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: sel ? 2 : 1,
              borderColor: sel ? colors.primary : colors.control, backgroundColor: hovered && !sel ? colors.pressed : colors.surface,
            })}>
            <View style={{ width: 20, height: 20, marginTop: 1, borderRadius: 10, borderWidth: 2, borderColor: sel ? colors.primary : colors.control, alignItems: 'center', justifyContent: 'center' }}>
              {sel ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary }} /> : null}
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText variant="strong">{o.label}</ThemedText>
              {o.help ? <ThemedText variant="small">{o.help}</ThemedText> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
