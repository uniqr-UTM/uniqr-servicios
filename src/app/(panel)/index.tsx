import { router } from 'expo-router';
import { View } from 'react-native';

import { TextLink } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { Page } from '@/components/page';
import { BuscarAlumno } from '@/components/search';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { ADEUDOS, AREAS } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { colors, spacing } from '@/theme';

export default function Inicio() {
  const { solicitudes, padron, adeudosActivos } = usePanel();
  const porRevisar = solicitudes.filter((s) => s.estado === 'por-revisar');
  const conAdeudo = porRevisar.filter((s) => adeudosActivos(s.matricula).length > 0);
  const listas = solicitudes.filter((s) => s.estado === 'lista');

  const pendientes: { icon: IconName; tone: string; texto: string; accion: string; href: string }[] = [];
  if (porRevisar.length)
    pendientes.push({
      icon: 'certificate', tone: colors.primary, accion: 'Revisar', href: '/constancias',
      texto: porRevisar.length === 1 ? '1 solicitud de constancia espera revisión' : `${porRevisar.length} solicitudes de constancia esperan revisión`,
    });
  if (conAdeudo.length)
    pendientes.push({
      icon: 'warning', tone: colors.warning, accion: 'Ver cuál', href: '/constancias',
      texto: conAdeudo.length === 1 ? '1 de ellas tiene un adeudo registrado después de la solicitud' : `${conAdeudo.length} de ellas tienen adeudos registrados después de la solicitud`,
    });
  if (listas.length)
    pendientes.push({
      icon: 'check', tone: colors.success, accion: 'Ver', href: '/constancias?filtro=lista',
      texto: listas.length === 1 ? '1 constancia está lista para entregar' : `${listas.length} constancias están listas para entregar`,
    });
  if (padron.dias > 30)
    pendientes.push({
      icon: 'upload', tone: colors.warning, accion: 'Cargar padrón', href: '/padron',
      texto: `El padrón se cargó por última vez hace ${padron.dias} días (${padron.ultimaCarga}). Las altas recientes no aparecen.`,
    });

  const porArea = AREAS.map((area) => {
    const lista = ADEUDOS.filter((a) => a.area === area && !a.resuelto).sort((a, b) => a.fecha.localeCompare(b.fecha));
    return { area, total: lista.length, antiguo: lista[0]?.desde ?? '—' };
  });

  return (
    <Page title="Inicio" description="Lo pendiente de hoy y la búsqueda de alumnos.">
      <Card>
        <BuscarAlumno onBuscar={(q) => router.push({ pathname: '/alumnos', params: { q } })} />
      </Card>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xl, alignItems: 'flex-start' }}>
        <Card title="Necesita tu atención" style={{ flexGrow: 3, flexBasis: 420, flexShrink: 1, minWidth: 0 }} padded={false}>
          {pendientes.length === 0 ? (
            <View style={{ flexDirection: 'row', gap: spacing.md, padding: spacing.xl }}>
              <Icon name="check" color={colors.success} />
              <ThemedText style={{ flex: 1 }}>No hay nada pendiente.</ThemedText>
            </View>
          ) : (
            pendientes.map((p, i) => (
              <View key={p.texto} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderTopWidth: i ? 1 : 0, borderColor: colors.separator }}>
                <Icon name={p.icon} color={p.tone} />
                <ThemedText style={{ flex: 1 }}>{p.texto}</ThemedText>
                <TextLink label={p.accion} accessibilityLabel={`${p.accion}: ${p.texto}`} onPress={() => router.navigate(p.href as never)} />
              </View>
            ))
          )}
        </Card>

        <Card title="Adeudos activos por área" style={{ flexGrow: 2, flexBasis: 340, flexShrink: 1, minWidth: 0 }} padded={false}>
          <Table
            rows={porArea}
            rowKey={(r) => r.area}
            empty={null}
            columns={[
              { key: 'a', title: 'Área', flex: 2, render: (r) => r.area },
              { key: 'n', title: 'Adeudos', align: 'right', render: (r) => String(r.total) },
              { key: 'f', title: 'Más antiguo', flex: 1.3, align: 'right', render: (r) => r.antiguo },
            ]}
          />
          <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.sm, borderTopWidth: 1, borderColor: colors.separator, alignItems: 'flex-end' }}>
            <TextLink label="Ver todos los adeudos" onPress={() => router.navigate('/adeudos')} />
          </View>
        </Card>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Icon name="info" color={colors.textSecondary} size={20} />
        <ThemedText variant="small" style={{ flex: 1 }}>
          Aquí solo ves si un alumno tiene adeudos y en qué área. El detalle de préstamos y asistencias lo consulta cada área.
        </ThemedText>
      </View>
    </Page>
  );
}
