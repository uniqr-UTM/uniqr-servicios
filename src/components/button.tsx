import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, spacing, touch } from '@/theme';

import { Icon, type IconName } from './icon';
import { ThemedText } from './themed-text';

type Props = {
  title: string;
  onPress?: () => void;
  /** Como máximo un botón `primary` por vista (H8). */
  variant?: 'primary' | 'secondary' | 'text' | 'destructive';
  icon?: IconName;
  loading?: boolean;
  loadingTitle?: string;
  disabled?: boolean;
  /** Motivo por el que está deshabilitado: se muestra debajo y lo lee el lector de pantalla (H9). */
  reason?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', icon, loading, loadingTitle, disabled, reason, accessibilityHint, style }: Props) {
  const off = !!(disabled || loading);
  const primary = variant === 'primary';
  const fg = disabled
    ? colors.textSecondary
    : primary
      ? colors.onPrimary
      : variant === 'destructive'
        ? colors.error
        : colors.primary;
  const boton = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={loading ? (loadingTitle ?? title) : title}
      accessibilityHint={reason ?? accessibilityHint}
      accessibilityState={{ disabled: off, busy: !!loading }}
      disabled={off}
      onPress={onPress}
      style={({ pressed, hovered }) => [
        {
          minHeight: touch,
          flexDirection: 'row',
          gap: spacing.sm,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: variant === 'text' ? spacing.sm : spacing.lg,
          paddingVertical: spacing.sm,
          borderRadius: radius.md,
          borderWidth: variant === 'secondary' || variant === 'destructive' ? 1 : 0,
          borderColor: disabled ? colors.separator : variant === 'destructive' ? colors.error : colors.primary,
          backgroundColor: primary
            ? disabled
              ? colors.disabled
              : pressed || hovered
                ? colors.primaryPressed
                : colors.primary
            : !disabled && (pressed || hovered)
              ? colors.primarySoft
              : variant === 'text'
                ? 'transparent'
                : colors.surface,
          cursor: (off ? 'not-allowed' : 'pointer') as 'pointer',
        },
        reason ? null : style,
      ]}>
      {loading ? <ActivityIndicator color={fg} /> : icon ? <Icon name={icon} color={fg} size={20} /> : null}
      <ThemedText variant="strong" style={{ color: fg, textAlign: 'center', flexShrink: 1 }}>
        {loading ? (loadingTitle ?? title) : title}
      </ThemedText>
    </Pressable>
  );
  if (!reason) return boton;
  return (
    <View style={[{ gap: spacing.xs }, style]}>
      {boton}
      <View style={{ flexDirection: 'row', gap: spacing.xs }}>
        <Icon name="info" color={colors.textSecondary} size={18} />
        <ThemedText variant="small" style={{ flex: 1 }}>{reason}</ThemedText>
      </View>
    </View>
  );
}

/** Enlace de texto para acciones dentro de filas o tarjetas. */
export function TextLink({ label, onPress, icon = 'chevron', accessibilityLabel }: { label: string; onPress: () => void; icon?: IconName | null; accessibilityLabel?: string }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={({ hovered, pressed }) => ({
        flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: touch, paddingHorizontal: spacing.xs,
        borderRadius: radius.sm, backgroundColor: hovered || pressed ? colors.primarySoft : 'transparent',
      })}>
      <ThemedText variant="strong" style={{ color: colors.primary, textDecorationLine: 'underline' }}>{label}</ThemedText>
      {icon ? <Icon name={icon} color={colors.primary} size={20} /> : null}
    </Pressable>
  );
}
