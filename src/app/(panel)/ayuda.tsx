import { View } from 'react-native';

import { Card } from '@/components/card';
import { Page } from '@/components/page';
import { ThemedText } from '@/components/themed-text';
import { spacing } from '@/theme';

const PREGUNTAS = [
  { t: '¿Cómo emito una constancia de no adeudo?', d: 'Abre la solicitud en Constancias o busca al alumno. Si ninguna área tiene adeudos, pulsa «Emitir constancia». Después, al entregarla, pulsa «Registrar entrega» y di quién la recoge.' },
  { t: 'El alumno dice que su adeudo es un error', d: 'Servicios Escolares no modifica adeudos. El alumno puede reportarlo desde su app y el área que lo registró responde. Cuando el área lo cierra, la constancia se puede emitir.' },
  { t: '¿Por qué no puedo buscar por CURP?', d: 'UniQR guarda solo los datos necesarios: matrícula, nombre, carrera, semestre y estatus. Consulta la matrícula en el sistema escolar.' },
  { t: 'Un alumno de nuevo ingreso no aparece', d: 'Puede que todavía no esté en el padrón. Revisa la fecha de la última carga en Padrón y carga el archivo más reciente.' },
  { t: 'Alguien dejó de trabajar en un área', d: 'En Cuentas y bitácora, desactiva su cuenta. Sus registros se conservan.' },
  { t: 'No hay conexión o UniQR no responde', d: 'Atiende como hoy: pide a cada área su firma de no adeudo en papel. Cuando vuelva el servicio, registra la entrega.' },
];

export default function Ayuda() {
  return (
    <Page title="Ayuda" description="Respuestas a las dudas más comunes.">
      <Card>
        {PREGUNTAS.map((p) => (
          <View key={p.t} style={{ gap: spacing.xs }}>
            <ThemedText variant="strong">{p.t}</ThemedText>
            <ThemedText>{p.d}</ThemedText>
          </View>
        ))}
      </Card>
    </Page>
  );
}
