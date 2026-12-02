import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { TextLink } from '@/components/button';
import { Card } from '@/components/card';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { BuscarAlumno } from '@/components/search';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { ALUMNOS, normalizar } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { spacing } from '@/theme';

const pareceCurp = (q: string) => /^[a-z]{4}\d{6}[a-z0-9]{6,8}$/i.test(q.replace(/\s/g, ''));

export default function Alumnos() {
  const { q = '' } = useLocalSearchParams<{ q?: string }>();
  const { adeudosActivos, solicitudDe } = usePanel();
  const query = normalizar(q);
  const curp = pareceCurp(q);
  const resultados = !query || curp
    ? []
    : /^\d+$/.test(query)
      ? ALUMNOS.filter((a) => a.matricula.startsWith(query))
      : ALUMNOS.filter((a) => query.split(/\s+/).every((t) => normalizar(a.nombre).includes(t)));

  return (
    <Page title="Alumnos" description="Busca a un alumno para ver si tiene adeudos y atender su constancia.">
      <Card>
        <BuscarAlumno key={q} inicial={q} onBuscar={(nuevo) => router.setParams({ q: nuevo })} />
      </Card>

      {curp ? (
        <Notice
          tone="info"
          title="UniQR no guarda el CURP"
          text="Para proteger los datos del alumno, aquí solo se busca por matrícula o nombre. Consulta la matrícula en el sistema escolar y búscala aquí."
        />
      ) : query ? (
        <Card title={resultados.length === 1 ? '1 resultado' : `${resultados.length} resultados`} subtitle={`Para «${q}»`} padded={false}>
          <Table
            rows={resultados}
            rowKey={(a) => a.matricula}
            empty={
              <View style={{ gap: spacing.xs }}>
                <ThemedText variant="strong">No hay alumnos con esa matrícula o nombre.</ThemedText>
                <ThemedText variant="small">Revisa la escritura. Si es de nuevo ingreso, puede que aún no esté en el padrón: revisa la fecha de la última carga en Padrón.</ThemedText>
              </View>
            }
            columns={[
              { key: 'n', title: 'Alumno', flex: 2, render: (a) => (
                <View>
                  <ThemedText variant="strong">{a.nombre}</ThemedText>
                  <ThemedText variant="small">{a.carrera} · {a.semestre} semestre</ThemedText>
                </View>
              ) },
              { key: 'm', title: 'Matrícula', render: (a) => a.matricula },
              { key: 'e', title: 'Adeudos', flex: 1.3, render: (a) => {
                const n = adeudosActivos(a.matricula).length;
                return <Badge tone={n ? 'warning' : 'success'} label={n ? (n === 1 ? '1 adeudo' : `${n} adeudos`) : 'Sin adeudos'} />;
              } },
              { key: 's', title: 'Constancia', flex: 1.2, render: (a) => {
                const s = solicitudDe(a.matricula);
                return s ? `${s.folio}, ${s.estado === 'lista' ? 'lista para entregar' : 'por revisar'}` : 'Sin solicitud';
              } },
              { key: 'x', title: '', align: 'right', render: (a) => (
                <TextLink label="Ver ficha" accessibilityLabel={`Ver ficha de ${a.nombre}`} onPress={() => router.push({ pathname: '/alumnos/[matricula]', params: { matricula: a.matricula } })} />
              ) },
            ]}
          />
        </Card>
      ) : null}
    </Page>
  );
}
