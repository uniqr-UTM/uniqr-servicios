import { router, Slot, usePathname } from 'expo-router';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/button';
import { confirmar } from '@/components/confirm';
import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { TEST_STAFF } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { colors, narrow, radius, sidebarWidth, spacing } from '@/theme';

type Item = { href: string; label: string; icon: IconName; match: (p: string) => boolean };

const NAV: Item[] = [
  { href: '/', label: 'Inicio', icon: 'home', match: (p) => p === '/' },
  { href: '/alumnos', label: 'Alumnos', icon: 'students', match: (p) => p.startsWith('/alumnos') },
  { href: '/constancias', label: 'Constancias de no adeudo', icon: 'certificate', match: (p) => p.startsWith('/constancia') },
  { href: '/adeudos', label: 'Adeudos', icon: 'debt', match: (p) => p.startsWith('/adeudos') },
  { href: '/padron', label: 'Padrón', icon: 'upload', match: (p) => p.startsWith('/padron') },
  { href: '/reportes', label: 'Reportes', icon: 'report', match: (p) => p.startsWith('/reportes') },
  { href: '/accesos', label: 'Cuentas y bitácora', icon: 'log', match: (p) => p.startsWith('/accesos') },
];

export default function PanelLayout() {
  const { width } = useWindowDimensions();
  const compacto = width < narrow;
  return (
    <View style={{ flex: 1, flexDirection: compacto ? 'column' : 'row', backgroundColor: colors.background }}>
      {compacto ? <MenuSuperior /> : <BarraLateral />}
      <View style={{ flex: 1, minWidth: 0 }}>
        <BarraSuperior compacto={compacto} />
        <View role="main" style={{ flex: 1 }}>
          <Slot />
        </View>
        <Toast />
      </View>
    </View>
  );
}

function usePendientes() {
  return usePanel().solicitudes.filter((s) => s.estado === 'por-revisar').length;
}

function salir(fn: () => void) {
  confirmar({ titulo: '¿Cerrar sesión?', texto: 'Tendrás que volver a escribir tu contraseña.', si: 'Cerrar sesión', no: 'Seguir aquí', onSi: fn });
}

function BarraLateral() {
  const path = usePathname();
  const pendientes = usePendientes();
  const { salir: cerrar } = usePanel();
  return (
    <View role="navigation" aria-label="Secciones" style={{ width: sidebarWidth, backgroundColor: colors.primary, paddingVertical: spacing.lg }}>
      <View style={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: 2 }}>
        <ThemedText variant="heading" style={{ color: colors.onPrimary }}>UniQR</ThemedText>
        <ThemedText variant="small" style={{ color: colors.onPrimaryMuted }}>Servicios Escolares</ThemedText>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.md, gap: spacing.xs }}>
        {NAV.map((i) => (
          <NavItem key={i.href} item={i} active={i.match(path)} badge={i.href === '/constancias' ? pendientes : 0} />
        ))}
      </ScrollView>
      <View style={{ paddingHorizontal: spacing.md, gap: spacing.xs, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.15)', paddingTop: spacing.md }}>
        <NavItem item={{ href: '/ayuda', label: 'Ayuda', icon: 'help', match: () => false }} active={path === '/ayuda'} />
        <NavButton label="Cerrar sesión" icon="logout" onPress={() => salir(cerrar)} />
        <Pressable accessibilityRole="link" onPress={() => router.push('/prueba')} style={{ paddingHorizontal: spacing.md, paddingTop: spacing.sm }}>
          <ThemedText variant="small" style={{ color: colors.onPrimaryMuted }}>UniQR, prototipo 1.0</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

function NavItem({ item, active, badge }: { item: Item; active: boolean; badge?: number }) {
  return (
    <NavButton
      label={item.label}
      icon={item.icon}
      active={active}
      badge={badge}
      onPress={() => router.navigate(item.href as never)}
    />
  );
}

function NavButton({ label, icon, active, badge, onPress }: { label: string; icon: IconName; active?: boolean; badge?: number; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      aria-current={active ? 'page' : undefined}
      accessibilityLabel={badge ? `${label}, ${badge} por revisar` : label}
      onPress={onPress}
      style={({ hovered }) => ({
        flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 44, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
        borderRadius: radius.md, backgroundColor: active ? 'rgba(255,255,255,0.16)' : hovered ? 'rgba(255,255,255,0.08)' : 'transparent',
        borderLeftWidth: 3, borderLeftColor: active ? colors.onPrimary : 'transparent',
      })}>
      <Icon name={icon} color={colors.onPrimary} size={22} />
      <ThemedText variant={active ? 'strong' : 'body'} style={{ color: colors.onPrimary, flex: 1 }}>{label}</ThemedText>
      {badge ? (
        <View style={{ minWidth: 24, paddingHorizontal: 6, height: 24, borderRadius: 12, backgroundColor: colors.onPrimary, alignItems: 'center', justifyContent: 'center' }}>
          <ThemedText variant="smallStrong" style={{ color: colors.primary }}>{badge}</ThemedText>
        </View>
      ) : null}
    </Pressable>
  );
}

/** En pantallas angostas: menú horizontal desplazable, mismas secciones y mismo orden (H4). */
function MenuSuperior() {
  const path = usePathname();
  const pendientes = usePendientes();
  return (
    <View role="navigation" aria-label="Secciones" style={{ backgroundColor: colors.primary }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md }}>
        <ThemedText variant="strong" style={{ color: colors.onPrimary }}>UniQR · Servicios Escolares</ThemedText>
      </View>
      <ScrollView horizontal contentContainerStyle={{ padding: spacing.sm, gap: spacing.xs }}>
        {[...NAV, { href: '/ayuda', label: 'Ayuda', icon: 'help' as const, match: (p: string) => p === '/ayuda' }].map((i) => (
          <NavItem key={i.href} item={i} active={i.match(path)} badge={i.href === '/constancias' ? pendientes : 0} />
        ))}
      </ScrollView>
    </View>
  );
}

function BarraSuperior({ compacto }: { compacto: boolean }) {
  const { actualizado, actualizando, actualizar, salir: cerrar } = usePanel();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, minHeight: 64, backgroundColor: colors.surface, borderBottomWidth: 1, borderColor: colors.separator }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, flexWrap: 'wrap' }}>
        <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Icon name="clock" color={colors.textSecondary} size={18} />
          <ThemedText variant="small">{actualizando ? 'Actualizando…' : `Datos actualizados ${actualizado}`}</ThemedText>
        </View>
        <Button variant="secondary" icon="refresh" title="Actualizar" loading={actualizando} loadingTitle="Actualizando…" onPress={() => void actualizar()} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText variant="smallStrong">{TEST_STAFF.nombre}</ThemedText>
          <ThemedText variant="small">Servicios Escolares · {TEST_STAFF.puesto}</ThemedText>
        </View>
        {compacto ? <Button variant="text" icon="logout" title="Salir" onPress={() => salir(cerrar)} /> : null}
      </View>
    </View>
  );
}

function Toast() {
  const { toast, cerrarToast } = usePanel();
  return (
    <View accessibilityLiveRegion="polite" aria-live="polite" pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: spacing.xl, alignItems: 'center', paddingHorizontal: spacing.lg }}>
      {toast ? (
        <View key={toast.id} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.text, borderRadius: radius.md, paddingLeft: spacing.lg, paddingRight: spacing.xs, paddingVertical: spacing.xs, maxWidth: 560, boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
          <Icon name="check" color="#86EFAC" size={20} />
          <ThemedText style={{ color: colors.onPrimary, flexShrink: 1 }}>{toast.texto}</ThemedText>
          <Pressable accessibilityRole="button" accessibilityLabel="Cerrar aviso" onPress={cerrarToast} style={{ padding: spacing.sm }}>
            <Icon name="close" color={colors.onPrimary} size={20} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
