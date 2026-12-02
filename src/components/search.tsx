import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { Button } from './button';
import { Field } from './field';
import { Icon } from './icon';

/** Búsqueda por matrícula o nombre. Es el único botón relleno de la vista donde aparece (H8). */
export function BuscarAlumno({ inicial = '', onBuscar }: { inicial?: string; onBuscar: (q: string) => void }) {
  const [q, setQ] = useState(inicial);
  const [error, setError] = useState<string>();
  const buscar = () => {
    if (!q.trim()) return setError('Escribe una matrícula o un nombre.');
    setError(undefined);
    onBuscar(q.trim());
  };
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: spacing.md }}>
      <View style={{ flexGrow: 1, flexBasis: 320, flexShrink: 1, minWidth: 0 }}>
        <Field
          label="Buscar alumno"
          help="Matrícula o nombre. No importan los acentos ni las mayúsculas."
          placeholder="Ej. 2023020145 o Mariana López"
          value={q}
          error={error}
          onChangeText={(t) => { setQ(t); setError(undefined); }}
          onSubmitEditing={buscar}
          returnKeyType="search"
          trailing={
            q ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Borrar búsqueda" onPress={() => setQ('')} style={{ padding: spacing.xs }}>
                <Icon name="clear" color={colors.textSecondary} size={20} />
              </Pressable>
            ) : null
          }
        />
      </View>
      <Button title="Buscar" icon="search" onPress={buscar} style={{ marginTop: 26 }} />
    </View>
  );
}
