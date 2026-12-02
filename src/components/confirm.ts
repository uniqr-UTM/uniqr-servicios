import { Alert } from 'react-native';

/** Confirmación para acciones poco frecuentes o que descartan trabajo. En web, Alert no hace nada. */
export function confirmar(o: { titulo: string; texto: string; si: string; no: string; onSi: () => void }) {
  if (process.env.EXPO_OS === 'web') {
    if (window.confirm(`${o.titulo}\n\n${o.texto}`)) o.onSi();
    return;
  }
  Alert.alert(o.titulo, o.texto, [
    { text: o.no, style: 'cancel' },
    { text: o.si, style: 'destructive', onPress: o.onSi },
  ]);
}
