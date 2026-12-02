import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { Icon } from './icon';
import { ThemedText } from './themed-text';

/** Diálogo modal. Se cierra con «Cancelar», con la X o al tocar fuera (H3). */
export function Dialog({ visible, title, onClose, children, actions }: {
  visible: boolean; title: string; onClose: () => void; children: ReactNode; actions: ReactNode;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Cerrar" tabIndex={-1} onPress={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(45,45,45,0.45)' }} />
        <View accessibilityViewIsModal role="dialog" aria-label={title} style={{ width: '100%', maxWidth: 560, maxHeight: '90%', backgroundColor: colors.surface, borderRadius: radius.md, overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, borderBottomWidth: 1, borderColor: colors.separator }}>
            <ThemedText variant="heading" style={{ flex: 1 }}>{title}</ThemedText>
            <Pressable accessibilityRole="button" accessibilityLabel="Cerrar" onPress={onClose} style={({ hovered }) => ({ padding: spacing.sm, borderRadius: radius.full, backgroundColor: hovered ? colors.pressed : 'transparent' })}>
              <Icon name="close" color={colors.textSecondary} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}>{children}</ScrollView>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: spacing.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, borderTopWidth: 1, borderColor: colors.separator }}>
            {actions}
          </View>
        </View>
      </View>
    </Modal>
  );
}
