import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { ThemedText } from '@/components/themed-text';
import { usePanel } from '@/state/panel-state';
import { colors, radius, spacing } from '@/theme';

export default function Login() {
  const { entrar } = usePanel();
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [ver, setVer] = useState(false);
  const [errores, setErrores] = useState<{ usuario?: string; password?: string; general?: string }>({});
  const [entrando, setEntrando] = useState(false);

  const enviar = async () => {
    const e = {
      usuario: usuario.trim() ? undefined : 'Escribe tu usuario institucional.',
      password: password ? undefined : 'Escribe tu contraseña.',
    };
    setErrores(e);
    if (e.usuario || e.password) return;
    setEntrando(true);
    const ok = await entrar(usuario, password);
    setEntrando(false);
    if (!ok) setErrores({ general: 'El usuario o la contraseña no coinciden. Revisa las mayúsculas e inténtalo de nuevo.' });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
      <View style={{ width: '100%', maxWidth: 440, gap: spacing.xl }}>
        <View style={{ alignItems: 'center', gap: spacing.sm }}>
          <View style={{ backgroundColor: colors.primary, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>
            <ThemedText variant="heading" style={{ color: colors.onPrimary }}>UniQR</ThemedText>
          </View>
          <ThemedText variant="title" role="heading" aria-level={1} style={{ textAlign: 'center' }}>Servicios Escolares</ThemedText>
          <ThemedText variant="small" style={{ textAlign: 'center', fontSize: 16 }}>Constancias de no adeudo, padrón y cuentas de las áreas.</ThemedText>
        </View>

        <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.separator, padding: spacing.xl, gap: spacing.lg }}>
          {errores.general ? <Notice tone="error" text={errores.general} /> : null}
          <Field
            label="Usuario institucional"
            value={usuario}
            onChangeText={(t) => { setUsuario(t); setErrores((e) => ({ ...e, usuario: undefined, general: undefined })); }}
            autoCapitalize="none"
            autoComplete="username"
            error={errores.usuario}
            onSubmitEditing={enviar}
          />
          <Field
            label="Contraseña"
            value={password}
            onChangeText={(t) => { setPassword(t); setErrores((e) => ({ ...e, password: undefined, general: undefined })); }}
            secureTextEntry={!ver}
            autoComplete="current-password"
            error={errores.password}
            onSubmitEditing={enviar}
            trailing={
              <Pressable accessibilityRole="button" accessibilityLabel={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'} onPress={() => setVer(!ver)} style={{ padding: spacing.sm }}>
                <ThemedText variant="smallStrong" style={{ color: colors.primary }}>{ver ? 'Ocultar' : 'Mostrar'}</ThemedText>
              </Pressable>
            }
          />
          <Button title="Entrar" loadingTitle="Entrando…" loading={entrando} onPress={enviar} />
          <ThemedText variant="small">¿Olvidaste tu contraseña? Pídele a la Jefatura de Servicios Escolares que la restablezca.</ThemedText>
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Icon name="lock" color={colors.textSecondary} size={18} />
          <ThemedText variant="small" style={{ flex: 1 }}>
            Acceso solo para personal autorizado. Cada consulta queda registrada con tu nombre y la hora.
          </ThemedText>
        </View>
      </View>
    </View>
  );
}
