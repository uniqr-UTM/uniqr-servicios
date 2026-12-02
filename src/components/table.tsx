import { Fragment, type ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';

import { colors, narrow, spacing } from '@/theme';

import { ThemedText } from './themed-text';

export type Column<T> = { key: string; title: string; flex?: number; render: (row: T) => ReactNode; align?: 'right' };

/**
 * Tabla accesible: en pantallas angostas cada fila se vuelve una tarjeta con sus etiquetas,
 * para no truncar ni obligar a desplazarse en horizontal (H6).
 */
export function Table<T>({ columns, rows, rowKey, empty, highlight }: {
  columns: Column<T>[]; rows: T[]; rowKey: (r: T) => string; empty: ReactNode; highlight?: (r: T) => boolean;
}) {
  const { width } = useWindowDimensions();
  const cards = width < narrow;
  if (rows.length === 0) return <View style={{ padding: spacing.xl }}>{empty}</View>;

  const cell = (c: Column<T>, r: T) => {
    const v = c.render(r);
    return typeof v === 'string' ? <ThemedText selectable style={{ textAlign: c.align }}>{v}</ThemedText> : v;
  };

  if (cards) {
    return (
      <View>
        {rows.map((r, i) => (
          <View key={rowKey(r)} style={{ padding: spacing.lg, gap: spacing.sm, borderTopWidth: i ? 1 : 0, borderColor: colors.separator, backgroundColor: highlight?.(r) ? colors.warningSoft : undefined }}>
            {columns.map((c) => (
              <View key={c.key} style={{ gap: 2 }}>
                {c.title ? <ThemedText variant="label">{c.title}</ThemedText> : null}
                {cell(c, r)}
              </View>
            ))}
          </View>
        ))}
      </View>
    );
  }

  return (
    <View accessibilityRole="table" role="table">
      <View role="row" style={{ flexDirection: 'row', gap: spacing.lg, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, backgroundColor: colors.pressed, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.separator }}>
        {columns.map((c) => (
          <View key={c.key} role="columnheader" style={{ flex: c.flex ?? 1, minWidth: 0 }}>
            <ThemedText variant="label" style={{ textAlign: c.align }}>{c.title}</ThemedText>
          </View>
        ))}
      </View>
      {rows.map((r, i) => (
        <Fragment key={rowKey(r)}>
          <View role="row" style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, minHeight: 56, borderTopWidth: i ? 1 : 0, borderColor: colors.separator, backgroundColor: highlight?.(r) ? colors.warningSoft : undefined }}>
            {columns.map((c) => (
              <View key={c.key} role="cell" style={{ flex: c.flex ?? 1, minWidth: 0, alignItems: c.align === 'right' ? 'flex-end' : 'flex-start' }}>
                {cell(c, r)}
              </View>
            ))}
          </View>
        </Fragment>
      ))}
    </View>
  );
}
