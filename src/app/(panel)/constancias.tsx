import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { TextLink } from '@/components/button';
import { Card } from '@/components/card';
import { Chips } from '@/components/chips';
import { Field } from '@/components/field';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { alumno, normalizar, type EstadoSolicitud, type Solicitud } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { spacing } from '@/theme';

type Filtro = EstadoSolicitud | 'todas';

export default function Constancias() {
  const params = useLocalSearchParams<{ filtro?: Filtro }>();
  const { solicitudes, adeudosActivos } = usePanel();
  const [filtro, setFiltro] = useState<Filtro>(params.filtro ?? 'por-revisar');
  const [q, setQ] = useState('');
  const cuenta = (e: EstadoSolicitud) => solicitudes.filter((s) => s.estado === e).length;

  const query = normalizar(q);
  const filas = solicitudes
    .filter((s) => filtro === 'todas' || s.estado === filtro)
    .filter((s) => !query || s.matricula.startsWith(query) || normalizar(alumno(s.matricula)!.nombre).includes(query) || normalizar(s.folio).includes(query));

  const estado = (s: Solicitud) => {
    if (s.estado === 'entregada') return <Badge tone="neutral" label={`Entregada el ${s.entregada}`} />;
    if (s.estado === 'lista') return <Badge tone="success" label="Lista para entregar" />;
    const ad = adeudosActivos(s.matricula);
    return ad.length ? <Badge tone="warning" label={`Adeudo en ${ad[0].area}`} /> : <Badge tone="neutral" label="Sin adeudos, por emitir" />;
  };

  return (
    <Page title="Constancias de no adeudo" description="Las piden los alumnos desde su app o en ventanilla. Se emiten solo si ninguna área tiene adeudos.">
      <Notice
        tone="info"
        title="Al entregar"
        text="Confirma quién recoge la constancia. Si no es el alumno, pide el formato firmado por él y una identificación oficial."
      />
      <Card padded={false}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: spacing.lg, padding: spacing.xl }}>
          <Chips<Filtro>
            label="Mostrar" showLabel
            value={filtro}
            onChange={setFiltro}
            options={[
              { value: 'por-revisar', label: `Por revisar (${cuenta('por-revisar')})` },
              { value: 'lista', label: `Listas para entregar (${cuenta('lista')})` },
              { value: 'entregada', label: `Entregadas (${cuenta('entregada')})` },
              { value: 'todas', label: `Todas (${solicitudes.length})` },
            ]}
          />
          <View style={{ flexBasis: 300, flexShrink: 1, minWidth: 0, flexGrow: 1, maxWidth: 380 }}>
            <Field label="Filtrar" placeholder="Folio, matrícula o nombre" value={q} onChangeText={setQ} />
          </View>
        </View>
        <Table
          rows={filas}
          rowKey={(s) => s.folio}
          empty={
            <View style={{ gap: spacing.xs }}>
              <ThemedText variant="strong">No hay solicitudes {filtro === 'todas' ? '' : 'en este estado'}{q ? ' que coincidan' : ''}.</ThemedText>
              <ThemedText variant="small">{q ? 'Borra el filtro o elige «Todas».' : 'Cuando un alumno la pida, aparecerá aquí.'}</ThemedText>
            </View>
          }
          columns={[
            { key: 'f', title: 'Folio', flex: 0.7, render: (s) => <ThemedText variant="strong">{s.folio}</ThemedText> },
            { key: 'a', title: 'Alumno', flex: 2, render: (s) => {
              const a = alumno(s.matricula)!;
              return (
                <View>
                  <ThemedText variant="strong">{a.nombre}</ThemedText>
                  <ThemedText variant="small">{a.matricula} · {a.carrera}</ThemedText>
                </View>
              );
            } },
            { key: 's', title: 'Solicitada', flex: 1.2, render: (s) => (
              <View>
                <ThemedText>{s.solicitada}</ThemedText>
                <ThemedText variant="small">{s.origen}</ThemedText>
              </View>
            ) },
            { key: 'e', title: 'Estado', flex: 1.8, render: estado },
            { key: 'x', title: '', flex: 1, align: 'right', render: (s) => (
              <TextLink
                label={s.estado === 'entregada' ? 'Ver ficha' : s.estado === 'lista' ? 'Entregar' : adeudosActivos(s.matricula).length ? 'Ver ficha' : 'Revisar y emitir'}
                accessibilityLabel={`Abrir ${s.folio} de ${alumno(s.matricula)!.nombre}`}
                onPress={() => router.push({ pathname: '/alumnos/[matricula]', params: { matricula: s.matricula } })}
              />
            ) },
          ]}
        />
      </Card>
    </Page>
  );
}
