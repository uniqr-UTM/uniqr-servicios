import { useState } from 'react';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips } from '@/components/chips';
import { confirmar } from '@/components/confirm';
import { Field } from '@/components/field';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { CUENTAS, PERMISOS, TEST_STAFF, type Rol } from '@/data/mock';
import { descargarCSV } from '@/lib/csv';
import { usePanel } from '@/state/panel-state';
import { spacing } from '@/theme';

type Tab = 'cuentas' | 'bitacora';

export default function Accesos() {
  const [tab, setTab] = useState<Tab>('cuentas');
  return (
    <Page title="Cuentas y bitácora" description="Quién puede entrar a UniQR y qué ha hecho cada quien.">
      <Chips<Tab> label="Ver" value={tab} onChange={setTab} options={[
        { value: 'cuentas', label: 'Cuentas' },
        { value: 'bitacora', label: 'Bitácora' },
      ]} />
      {tab === 'cuentas' ? <Cuentas /> : <Bitacora />}
    </Page>
  );
}

function Cuentas() {
  const { cuentasInactivas, cambiarCuenta } = usePanel();
  return (
    <>
      <Card title="Cuentas" subtitle="Una por área o por persona. Desactiva las cuentas de quien ya no trabaja en el área." padded={false}>
        <View style={{ height: spacing.lg }} />
        <Table
          rows={CUENTAS}
          rowKey={(c) => c.id}
          empty={null}
          columns={[
            { key: 'u', title: 'Cuenta', flex: 1.4, render: (c) => (
              <View>
                <ThemedText variant="strong">{c.persona}</ThemedText>
                <ThemedText variant="small">{c.usuario}</ThemedText>
              </View>
            ) },
            { key: 'a', title: 'Área', flex: 1.5, render: (c) => c.area },
            { key: 'r', title: 'Rol', flex: 1.2, render: (c) => c.rol },
            { key: 'l', title: 'Último acceso', flex: 1, render: (c) => c.ultimoAcceso },
            { key: 'e', title: 'Estado', render: (c) => {
              const on = !cuentasInactivas.includes(c.id);
              return <Badge tone={on ? 'success' : 'neutral'} label={on ? 'Activa' : 'Desactivada'} />;
            } },
            { key: 'x', title: '', flex: 1.2, align: 'right', render: (c) => {
              const on = !cuentasInactivas.includes(c.id);
              if (c.usuario === TEST_STAFF.usuario) return <ThemedText variant="small">Tu cuenta</ThemedText>;
              return (
                <Button
                  variant={on ? 'destructive' : 'secondary'}
                  title={on ? 'Desactivar' : 'Reactivar'}
                  accessibilityHint={`${c.persona}, ${c.area}`}
                  onPress={() => on
                    ? confirmar({
                      titulo: `¿Desactivar ${c.usuario}?`,
                      texto: `${c.persona} (${c.area}) ya no podrá entrar. Sus registros se conservan y puedes reactivarla después.`,
                      si: 'Desactivar', no: 'Cancelar', onSi: () => cambiarCuenta(c.id, c.usuario, false),
                    })
                    : cambiarCuenta(c.id, c.usuario, true)}
                />
              );
            } },
          ]}
        />
      </Card>
      <Card title="Qué puede hacer cada rol">
        {(Object.keys(PERMISOS) as Rol[]).map((r) => (
          <View key={r} style={{ gap: 2 }}>
            <ThemedText variant="strong">{r}</ThemedText>
            <ThemedText>{PERMISOS[r]}</ThemedText>
          </View>
        ))}
      </Card>
    </>
  );
}

function Bitacora() {
  const { bitacora, exportado } = usePanel();
  const areas = ['Todas', ...new Set(bitacora.map((e) => e.area))];
  const [area, setArea] = useState('Todas');
  const [q, setQ] = useState('');
  const filas = bitacora.filter((e) => (area === 'Todas' || e.area === area) && (!q.trim() || e.registro.startsWith(q.trim())));

  return (
    <Card
      title="Bitácora"
      subtitle="Cada consulta y cambio queda registrado: quién, cuándo y sobre qué alumno. No se puede editar ni borrar."
      padded={false}
      right={
        <Button variant="secondary" icon="download" title="Exportar a Excel (.csv)" disabled={!filas.length} onPress={() => {
          descargarCSV('bitacora_uniqr.csv', ['Fecha y hora', 'Persona', 'Área', 'Acción', 'Alumno o registro'], filas.map((e) => [e.fecha, e.persona, e.area, e.accion, e.registro]));
          exportado('la bitácora');
        }} />
      }>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', gap: spacing.lg, padding: spacing.xl }}>
        <View style={{ flexGrow: 2, flexBasis: 360, flexShrink: 1, minWidth: 0 }}>
          <Chips label="Área" showLabel value={area} onChange={setArea} options={areas.map((a) => ({ value: a, label: a }))} />
        </View>
        <View style={{ flexGrow: 1, flexBasis: 220, flexShrink: 1, minWidth: 0, maxWidth: 300 }}>
          <Field label="Matrícula" placeholder="Ej. 2023020145" value={q} onChangeText={(t) => setQ(t.replace(/\D/g, ''))} keyboardType="number-pad" maxLength={10} />
        </View>
      </View>
      <Table
        rows={filas}
        rowKey={(e) => e.id}
        empty={<ThemedText variant="strong">No hay movimientos con esos filtros.</ThemedText>}
        columns={[
          { key: 'f', title: 'Fecha y hora', render: (e) => e.fecha },
          { key: 'p', title: 'Persona', render: (e) => e.persona },
          { key: 'a', title: 'Área', flex: 1.2, render: (e) => e.area },
          { key: 'c', title: 'Acción', flex: 2, render: (e) => e.accion },
          { key: 'r', title: 'Alumno o registro', render: (e) => e.registro },
        ]}
      />
    </Card>
  );
}
