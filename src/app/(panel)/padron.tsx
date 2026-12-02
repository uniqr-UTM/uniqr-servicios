import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { PADRON_ARCHIVO as F } from '@/data/mock';
import { descargarCSV } from '@/lib/csv';
import { usePanel } from '@/state/panel-state';
import { colors, radius, spacing } from '@/theme';

type Paso = 1 | 2 | 3;
const n = (x: number) => x.toLocaleString('es-MX');

export default function Padron() {
  const { padron, cargarPadron } = usePanel();
  const [paso, setPaso] = useState<Paso>(1);
  const [cargando, setCargando] = useState(false);
  const correctas = F.filas - F.errores.length;

  const elegir = async () => {
    setCargando(true);
    await new Promise((r) => setTimeout(r, 900));
    setCargando(false);
    setPaso(2);
  };
  const confirmar = async () => {
    setCargando(true);
    await new Promise((r) => setTimeout(r, 900));
    cargarPadron();
    setCargando(false);
    setPaso(3);
  };

  return (
    <Page title="Padrón de alumnos" description="Carga la lista de alumnos desde Excel. Sirve para que las áreas reconozcan la matrícula al escanear la credencial.">
      <Pasos actual={paso} />

      {paso === 1 ? (
        <Card title="Elegir archivo">
          <ThemedText>
            Última carga: {padron.ultimaCarga}, con {n(padron.alumnos)} alumnos.
            {padron.dias > 30 ? ` Hace ${padron.dias} días: los alumnos dados de alta después no aparecen.` : ''}
          </ThemedText>
          <View style={{ gap: spacing.xs }}>
            <ThemedText variant="strong">Columnas que se leen</ThemedText>
            <ThemedText>Matrícula, Nombre, Carrera, Semestre y Estatus. Cualquier otra columna se ignora.</ThemedText>
            <ThemedText variant="small">No se cargan CURP, domicilio, teléfono ni calificaciones.</ThemedText>
          </View>
          <Notice tone="info" text={`En el prototipo, el botón usa siempre el archivo de ejemplo ${F.nombre}.`} />
          <Button title="Elegir archivo de Excel" icon="upload" loading={cargando} loadingTitle="Revisando el archivo…" onPress={elegir} style={{ alignSelf: 'flex-start' }} />
        </Card>
      ) : null}

      {paso === 2 ? (
        <>
          <Card title={F.nombre} subtitle={`${n(F.filas)} filas revisadas`}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg }}>
              <Resumen icon="check" color={colors.success} bg={colors.successSoft} valor={n(F.sinCambios)} texto="alumnos sin cambios o actualizados" />
              <Resumen icon="add" color={colors.primary} bg={colors.primarySoft} valor={n(F.altas)} texto="altas nuevas" />
              <Resumen icon="error" color={colors.error} bg={colors.errorSoft} valor={n(F.errores.length)} texto="filas con errores, que no se cargarán" />
            </View>
          </Card>
          <Card title="Filas con errores" subtitle="Corrígelas en el Excel y vuelve a cargarlo cuando quieras." padded={false}>
            <Table
              rows={F.errores}
              rowKey={(e) => e.fila}
              empty={null}
              columns={[
                { key: 'f', title: 'Fila', flex: 0.5, render: (e) => n(Number(e.fila)) },
                { key: 'm', title: 'Matrícula', render: (e) => e.matricula },
                { key: 'n', title: 'Nombre', flex: 1.4, render: (e) => e.nombre || <ThemedText variant="small">(vacío)</ThemedText> },
                { key: 'p', title: 'Problema', flex: 1.8, render: (e) => (
                  <View style={{ flexDirection: 'row', gap: spacing.xs }}>
                    <Icon name="error" color={colors.error} size={20} />
                    <ThemedText style={{ flex: 1 }}>{e.problema}</ThemedText>
                  </View>
                ) },
                { key: 's', title: 'Cómo corregirlo', flex: 1.4, render: (e) => e.solucion },
              ]}
            />
          </Card>
          <Card>
            <ThemedText>Puedes cargar ahora las {n(correctas)} filas correctas y corregir las otras después. Nada se borra: los alumnos que ya estaban se conservan.</ThemedText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
                <Button variant="secondary" title="Cancelar" onPress={() => setPaso(1)} />
                <Button
                  variant="secondary" icon="download" title="Descargar errores (.csv)"
                  onPress={() => descargarCSV('errores_padron.csv', ['Fila', 'Matrícula', 'Nombre', 'Problema', 'Cómo corregirlo'], F.errores.map((e) => [e.fila, e.matricula, e.nombre, e.problema, e.solucion]))}
                />
              </View>
              <Button title={`Cargar ${n(correctas)} filas`} loading={cargando} loadingTitle="Cargando…" onPress={confirmar} />
            </View>
          </Card>
        </>
      ) : null}

      {paso === 3 ? (
        <Notice tone="success" title="Padrón actualizado" text={`Se cargaron ${n(correctas)} filas: ${n(F.altas)} altas nuevas. Las áreas ya reconocen a los alumnos nuevos. Quedaron ${F.errores.length} filas sin cargar.`}>
          <Button variant="secondary" title="Hecho" onPress={() => setPaso(1)} style={{ alignSelf: 'flex-start' }} />
        </Notice>
      ) : null}
    </Page>
  );
}

function Pasos({ actual }: { actual: Paso }) {
  const pasos = ['Elegir archivo', 'Revisar', 'Listo'];
  return (
    <View aria-label={`Paso ${actual} de 3`} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
      {pasos.map((p, i) => {
        const num = (i + 1) as Paso;
        const hecho = num < actual || actual === 3;
        const activo = num === actual && actual !== 3;
        return (
          <View key={p} aria-current={activo ? 'step' : undefined} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.md, borderWidth: activo ? 2 : 1, borderColor: activo ? colors.primary : colors.separator, backgroundColor: colors.surface }}>
            {hecho ? <Icon name="check" color={colors.success} size={22} /> : (
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: activo ? colors.primary : colors.disabled, alignItems: 'center', justifyContent: 'center' }}>
                <ThemedText variant="smallStrong" style={{ color: activo ? colors.onPrimary : colors.textSecondary, fontSize: 13 }}>{num}</ThemedText>
              </View>
            )}
            <ThemedText variant={activo ? 'strong' : 'body'}>{p}{hecho ? ' (hecho)' : ''}</ThemedText>
          </View>
        );
      })}
    </View>
  );
}

function Resumen({ icon, color, bg, valor, texto }: { icon: IconName; color: string; bg: string; valor: string; texto: string }) {
  return (
    <View style={{ flexGrow: 1, flexBasis: 200, flexShrink: 1, minWidth: 0, flexDirection: 'row', gap: spacing.md, padding: spacing.lg, borderRadius: radius.md, backgroundColor: bg }}>
      <Icon name={icon} color={color} size={26} />
      <View style={{ flex: 1 }}>
        <ThemedText variant="heading" style={{ color }}>{valor}</ThemedText>
        <ThemedText>{texto}</ThemedText>
      </View>
    </View>
  );
}
