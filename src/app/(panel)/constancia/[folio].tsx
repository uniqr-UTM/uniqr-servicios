import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { ThemedText } from '@/components/themed-text';
import { alumno, AREAS } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { colors, radius, spacing } from '@/theme';

/** Vista previa imprimible. El formato oficial, sellos y firmas los define Servicios Escolares. */
export default function Constancia() {
  const { folio } = useLocalSearchParams<{ folio: string }>();
  const s = usePanel().solicitudes.find((x) => x.folio === folio);
  const a = s && alumno(s.matricula);

  if (!s || !a || s.estado === 'por-revisar') {
    return (
      <Page title={`Constancia ${folio}`} crumbs={[{ label: 'Constancias de no adeudo', href: '/constancias' }]}>
        <Notice tone="info" text="Esta constancia todavía no se ha emitido." />
      </Page>
    );
  }
  return (
    <Page
      title={`Constancia ${folio}`}
      crumbs={[{ label: 'Alumnos', href: '/alumnos' }, { label: a.nombre, href: `/alumnos/${a.matricula}` }]}
      right={<Button icon="print" title="Imprimir" onPress={() => window.print()} />}>
      <Notice tone="info" text="Formato de ejemplo para el prototipo. El texto, los sellos y las firmas oficiales los define Servicios Escolares." />
      <View style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.separator, borderRadius: radius.md, padding: 48, gap: spacing.xl, maxWidth: 760 }}>
        <View style={{ gap: spacing.xs }}>
          <ThemedText variant="label">SERVICIOS ESCOLARES</ThemedText>
          <ThemedText variant="title">Constancia de no adeudo</ThemedText>
          <ThemedText variant="small">Folio {s.folio} · Emitida el {s.emitida} de 2026</ThemedText>
        </View>
        <ThemedText style={{ fontSize: 17, lineHeight: 26 }}>
          Se hace constar que {a.nombre}, con matrícula {a.matricula}, de la carrera de {a.carrera}, no tiene adeudos de material
          ni de préstamos en las siguientes áreas a la fecha de emisión:
        </ThemedText>
        <View style={{ gap: spacing.sm }}>
          {AREAS.map((area) => (
            <View key={area} style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: colors.separator, paddingVertical: spacing.sm }}>
              <ThemedText>{area}</ThemedText>
              <ThemedText variant="strong">Sin adeudo</ThemedText>
            </View>
          ))}
        </View>
        <View style={{ marginTop: 48, alignSelf: 'center', alignItems: 'center', gap: spacing.xs, borderTopWidth: 1, borderColor: colors.text, paddingTop: spacing.sm, width: 280 }}>
          <ThemedText>Firma y sello</ThemedText>
          <ThemedText variant="small">Servicios Escolares</ThemedText>
        </View>
      </View>
    </Page>
  );
}
