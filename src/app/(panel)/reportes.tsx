import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips } from '@/components/chips';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { ADEUDOS, AREAS } from '@/data/mock';
import { descargarCSV } from '@/lib/csv';
import { usePanel } from '@/state/panel-state';
import { colors, spacing } from '@/theme';

type Reporte = 'adeudos' | 'constancias';

/** Reportes del mes, calculados con los registros: no hay que transcribir listas (N1, H2). */
export default function Reportes() {
  const { solicitudes, exportado } = usePanel();
  const [reporte, setReporte] = useState<Reporte>('adeudos');

  const adeudos = AREAS.map((area) => {
    const de = ADEUDOS.filter((a) => a.area === area);
    return [area, de.length, de.filter((a) => !a.resuelto).length, de.filter((a) => a.resuelto).length] as const;
  });
  const constancias = (['App del alumno', 'Ventanilla'] as const).map((origen) => {
    const de = solicitudes.filter((s) => s.origen === origen);
    return [origen, de.length, de.filter((s) => s.estado !== 'por-revisar').length, de.filter((s) => s.estado === 'entregada').length] as const;
  });

  const def = reporte === 'adeudos'
    ? { titulo: 'Adeudos por área', cols: ['Área', 'Registrados', 'Activos', 'Resueltos'], filas: adeudos, archivo: 'adeudos_por_area_nov2026.csv' }
    : { titulo: 'Constancias de no adeudo', cols: ['Origen', 'Solicitadas', 'Emitidas', 'Entregadas'], filas: constancias, archivo: 'constancias_nov2026.csv' };
  const total = def.cols.slice(1).map((_, i) => def.filas.reduce((s, f) => s + (f[i + 1] as number), 0));

  return (
    <Page title="Reportes" description="Noviembre de 2026, del 1 al 30. Se calculan con los registros de UniQR.">
      <Chips<Reporte> label="Reporte" value={reporte} onChange={setReporte} options={[
        { value: 'adeudos', label: 'Adeudos por área' },
        { value: 'constancias', label: 'Constancias de no adeudo' },
      ]} />
      <Card
        title={def.titulo}
        subtitle="Noviembre de 2026"
        padded={false}
        right={
          <Button variant="secondary" icon="download" title="Exportar a Excel (.csv)" onPress={() => {
            descargarCSV(def.archivo, def.cols, [...def.filas.map((f) => [...f]), ['Total', ...total]]);
            exportado(`el reporte «${def.titulo}»`);
          }} />
        }>
        <View style={{ height: spacing.lg }} />
        <Table
          rows={[...def.filas.map((f) => [...f]), ['Total', ...total]]}
          rowKey={(f) => String(f[0])}
          empty={null}
          columns={def.cols.map((c, i) => ({
            key: c, title: c, flex: i === 0 ? 2 : 1, align: i ? 'right' as const : undefined,
            render: (f: (string | number)[]) => <ThemedText variant={f[0] === 'Total' ? 'strong' : 'body'} style={{ textAlign: i ? 'right' : 'left' }}>{String(f[i])}</ThemedText>,
          }))}
        />
      </Card>
      <ThemedText variant="small" style={{ color: colors.textSecondary }}>
        Los reportes de cada área (uso del laboratorio, estadística de la biblioteca) se generan en la app de esa área.
      </ThemedText>
    </Page>
  );
}
