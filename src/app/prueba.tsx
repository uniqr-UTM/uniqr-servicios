import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { confirmar } from '@/components/confirm';
import { ThemedText } from '@/components/themed-text';
import { TEST_STAFF } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { colors, spacing } from '@/theme';

/** Solo para quien modera la prueba. */
export default function Prueba() {
  const { reiniciar, salir, sesion } = usePanel();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.xl, gap: spacing.xl, maxWidth: 640, width: '100%', alignSelf: 'center' }}>
      <ThemedText variant="title">Panel de moderación</ThemedText>
      <Card title="Acceso de prueba">
        <ThemedText>Usuario: {TEST_STAFF.usuario}</ThemedText>
        <ThemedText>Contraseña: {TEST_STAFF.password}</ThemedText>
        <ThemedText variant="small">Escenario: lunes 30 de noviembre de 2026, 10:42 (igual que en la app del estudiante).</ThemedText>
      </Card>
      <Card title="Entre participantes">
        <Button variant="destructive" title="Reiniciar datos y cerrar sesión" onPress={() => confirmar({
          titulo: '¿Reiniciar el prototipo?', texto: 'Se borran las acciones de la sesión anterior.', si: 'Reiniciar', no: 'Cancelar',
          onSi: () => { reiniciar(); salir(); router.replace('/login'); },
        })} />
      </Card>
      <View>
        <Button variant="secondary" title={sesion ? 'Volver al panel' : 'Ir a Entrar'} onPress={() => router.replace(sesion ? '/' : '/login')} style={{ alignSelf: 'flex-start' }} />
      </View>
    </ScrollView>
  );
}
