import { SourceSans3_400Regular } from '@expo-google-fonts/source-sans-3/400Regular';
import { SourceSans3_600SemiBold } from '@expo-google-fonts/source-sans-3/600SemiBold';
import { SourceSans3_700Bold } from '@expo-google-fonts/source-sans-3/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import Head from 'expo-router/head';

import { PanelProvider, usePanel } from '@/state/panel-state';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <PanelProvider>
      <Head>
        <html lang="es-MX" />
      </Head>
      <Rutas />
    </PanelProvider>
  );
}

function Rutas() {
  const { listo, sesion } = usePanel();
  const [fuentes, errorFuentes] = useFonts({ SourceSans3_400Regular, SourceSans3_600SemiBold, SourceSans3_700Bold });
  if (!listo || !(fuentes || errorFuentes)) return null;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={sesion}>
        <Stack.Screen name="(panel)" options={{ title: 'UniQR · Servicios Escolares' }} />
      </Stack.Protected>
      <Stack.Protected guard={!sesion}>
        <Stack.Screen name="login" options={{ title: 'Entrar · UniQR Servicios Escolares' }} />
      </Stack.Protected>
      <Stack.Screen name="prueba" options={{ title: 'Panel de moderación' }} />
    </Stack>
  );
}
