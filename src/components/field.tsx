import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, spacing, touch, type } from '@/theme';

import { Icon } from './icon';
import { ThemedText } from './themed-text';

type Props = TextInputProps & { label: string; help?: string; error?: string; trailing?: React.ReactNode };

export function Field({ label, help, error, trailing, style, ...props }: Props) {
  const [foco, setFoco] = useState(false);
  return (
    <View style={{ gap: spacing.xs }}>
      <ThemedText variant="strong">{label}</ThemedText>
      <View
        style={{
          flexDirection: 'row', alignItems: 'center', minHeight: touch, backgroundColor: colors.surface,
          borderRadius: radius.md, borderCurve: 'continuous', borderWidth: foco || error ? 2 : 1,
          borderColor: error ? colors.error : foco ? colors.primary : colors.control, paddingHorizontal: spacing.md,
        }}>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={error ?? help}
          placeholderTextColor={colors.textSecondary}
          onFocus={() => setFoco(true)}
          onBlur={() => setFoco(false)}
          style={[type.body, { flex: 1, minWidth: 0, paddingVertical: spacing.md, outlineWidth: 0 }, style]}
          {...props}
        />
        {trailing}
      </View>
      {error ? (
        <View accessibilityLiveRegion="assertive" style={{ flexDirection: 'row', gap: spacing.xs }}>
          <Icon name="error" color={colors.error} size={20} />
          <ThemedText variant="small" style={{ color: colors.error, flex: 1 }}>{error}</ThemedText>
        </View>
      ) : help ? (
        <ThemedText variant="small">{help}</ThemedText>
      ) : null}
    </View>
  );
}
