import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button, TextLink } from '@/components/button';
import { Card } from '@/components/card';
import { Chips } from '@/components/chips';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { ADEUDOS, alumno, AREAS, type Area } from '@/data/mock';
import { descargarCSV } from '@/lib/csv';
import { usePanel } from '@/state/panel-state';
import { spacing } from '@/theme';

type Estado = 'activos' | 'resueltos';

export default function Adeudos() {
  const { exportado } = usePanel();
  const [estado, setEstado] = useState<Estado>('activos');
  const [area, setArea] = useState<Area | 'todas'>('todas');
  const filas = ADEUDOS
    .filter((a) => (estado === 'activos' ? !a.resuelto : !!a.resuelto))
    .filter((a) => area === 'todas' || a.area === area)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  const exportar = () => {
    descargarCSV(
      `adeudos_${estado}_30nov2026.csv`,
      ['Folio', 'Matrícula', 'Alumno', 'Área', 'Detalle', 'Para cerrarlo', 'Desde', 'Resuelto'],
      filas.map((a) => [a.folio, a.matricula, alumno(a.matricula)!.nombre, a.area, a.detalle, a.solucion, a.desde, a.resuelto ?? '']),
    );
    exportado(`la lista de adeudos ${estado} (${filas.length})`);
  };

  return (
    <Page
      title="Adeudos"
      description="Adeudos que registraron las áreas. Solo el área que lo registró puede cerrarlo."
      right={<Button variant="secondary" icon="download" title="Exportar a Excel (.csv)" disabled={!filas.length} onPress={exportar} />}>
      <Card padded={false}>
        <View style={{ gap: spacing.lg, padding: spacing.xl }}>
          <Chips<Estado> label="Estado" showLabel value={estado} onChange={setEstado} options={[
            { value: 'activos', label: `Activos (${ADEUDOS.filter((a) => !a.resuelto).length})` },
            { value: 'resueltos', label: `Resueltos (${ADEUDOS.filter((a) => a.resuelto).length})` },
          ]} />
          <Chips<Area | 'todas'> label="Área" showLabel value={area} onChange={setArea} options={[
            { value: 'todas', label: 'Todas las áreas' },
            ...AREAS.map((a) => ({ value: a, label: a })),
          ]} />
        </View>
        <Table
          rows={filas}
          rowKey={(a) => a.folio}
          empty={
            <View style={{ gap: spacing.xs }}>
              <ThemedText variant="strong">No hay adeudos {estado} {area === 'todas' ? '' : `en ${area}`}.</ThemedText>
              {area !== 'todas' ? <TextLink label="Ver todas las áreas" icon={null} onPress={() => setArea('todas')} /> : null}
            </View>
          }
          columns={[
            { key: 'a', title: 'Alumno', flex: 1.6, render: (d) => {
              const a = alumno(d.matricula)!;
              return (
                <View>
                  <ThemedText variant="strong">{a.nombre}</ThemedText>
                  <ThemedText variant="small">{a.matricula}</ThemedText>
                </View>
              );
            } },
            { key: 'r', title: 'Área', flex: 1.2, render: (d) => d.area },
            { key: 'd', title: 'Detalle', flex: 2.4, render: (d) => (
              <View>
                <ThemedText>{d.detalle}</ThemedText>
                <ThemedText variant="small">Folio {d.folio}. Para cerrarlo: {d.solucion.toLowerCase()}.</ThemedText>
              </View>
            ) },
            { key: 'f', title: estado === 'activos' ? 'Desde' : 'Resuelto', flex: 1, render: (d) =>
              d.resuelto ? <Badge tone="success" label={d.resuelto} /> : d.desde },
            { key: 'x', title: '', flex: 0.8, align: 'right', render: (d) => (
              <TextLink label="Ficha" accessibilityLabel={`Ver ficha de ${alumno(d.matricula)!.nombre}`} onPress={() => router.push({ pathname: '/alumnos/[matricula]', params: { matricula: d.matricula } })} />
            ) },
          ]}
        />
      </Card>
    </Page>
  );
}
