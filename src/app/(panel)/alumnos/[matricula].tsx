import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Card, Facts } from '@/components/card';
import { RadioList } from '@/components/chips';
import { Dialog } from '@/components/dialog';
import { Field } from '@/components/field';
import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { Table } from '@/components/table';
import { ThemedText } from '@/components/themed-text';
import { alumno, AREAS, PRESTAMOS_VIGENTES, pronombre, type Alumno, type Solicitud } from '@/data/mock';
import { usePanel } from '@/state/panel-state';
import { colors, spacing } from '@/theme';

export default function Ficha() {
  const { matricula } = useLocalSearchParams<{ matricula: string }>();
  const a = alumno(matricula);
  const { consultar } = usePanel();
  useEffect(() => {
    if (a) consultar(a.matricula);
  }, [a, consultar]);

  if (!a) {
    return (
      <Page title="Alumno no encontrado" crumbs={[{ label: 'Alumnos', href: '/alumnos' }]}>
        <Notice tone="info" text={`No hay ningún alumno con la matrícula ${matricula} en el padrón.`}>
          <Button variant="secondary" title="Buscar otro alumno" onPress={() => router.navigate('/alumnos')} style={{ alignSelf: 'flex-start' }} />
        </Notice>
      </Page>
    );
  }
  return <FichaAlumno a={a} />;
}

function FichaAlumno({ a }: { a: Alumno }) {
  const { adeudosActivos, solicitudDe } = usePanel();
  const adeudos = adeudosActivos(a.matricula);
  const prestamos = PRESTAMOS_VIGENTES[a.matricula] ?? [];
  const solicitud = solicitudDe(a.matricula);

  const filas = AREAS.map((area) => ({
    area,
    adeudo: adeudos.find((d) => d.area === area),
    prestamos: prestamos.filter((p) => p.area === area),
  }));

  return (
    <Page title={a.nombre} crumbs={[{ label: 'Alumnos', href: '/alumnos' }]}>
      <Card>
        <Facts
          items={[
            { label: 'Matrícula', value: a.matricula },
            { label: 'Carrera', value: a.carrera },
            { label: 'Semestre', value: a.semestre },
            { label: 'Estatus', value: <Badge tone={a.estatus === 'Baja en trámite' ? 'neutral' : 'success'} label={a.estatus} /> },
          ]}
        />
      </Card>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xl, alignItems: 'flex-start' }}>
        <View style={{ flexGrow: 3, flexBasis: 480, flexShrink: 1, minWidth: 0, gap: spacing.xl }}>
          {adeudos.length ? (
            <Notice
              tone="warning"
              title={adeudos.length === 1 ? `Tiene 1 adeudo, en ${adeudos[0].area}` : `Tiene ${adeudos.length} adeudos`}
              text="No se puede emitir la constancia de no adeudo hasta que el área lo cierre."
            />
          ) : (
            <Notice tone="success" title="Sin adeudos" text={`Ninguna de las ${AREAS.length} áreas tiene adeudos registrados.`} />
          )}

          <Card title="Estado por área" subtitle={`Las ${AREAS.length} áreas que firman la constancia`} padded={false}>
            <Table
              rows={filas}
              rowKey={(f) => f.area}
              empty={null}
              highlight={(f) => !!f.adeudo}
              columns={[
                { key: 'a', title: 'Área', flex: 1.4, render: (f) => <ThemedText variant="strong">{f.area}</ThemedText> },
                { key: 'e', title: 'Estado', flex: 1.1, render: (f) => <Badge tone={f.adeudo ? 'warning' : 'success'} label={f.adeudo ? 'Con adeudo' : 'Sin adeudo'} /> },
                { key: 'd', title: 'Detalle', flex: 2.6, render: (f) =>
                  f.adeudo ? (
                    <View style={{ gap: 2 }}>
                      <ThemedText selectable>{f.adeudo.detalle}. Folio {f.adeudo.folio}.</ThemedText>
                      <ThemedText variant="small">Para cerrarlo: {f.adeudo.solucion.toLowerCase()}.</ThemedText>
                    </View>
                  ) : f.prestamos.length ? (
                    <ThemedText variant="small">
                      {f.prestamos.length === 1 ? '1 préstamo vigente' : `${f.prestamos.length} préstamos vigentes`}, vence {f.prestamos[0].vence}. No es adeudo.
                    </ThemedText>
                  ) : (
                    <ThemedText variant="small">Nada pendiente</ThemedText>
                  ) },
                { key: 'f', title: 'Desde', render: (f) => f.adeudo?.desde ?? '—' },
              ]}
            />
            <View style={{ flexDirection: 'row', gap: spacing.sm, padding: spacing.xl, borderTopWidth: 1, borderColor: colors.separator }}>
              <Icon name="info" color={colors.textSecondary} size={20} />
              <ThemedText variant="small" style={{ flex: 1 }}>
                Servicios Escolares no modifica adeudos. Si {pronombre(a)} no está de acuerdo, puede reportarlo desde su app y el área responde.
              </ThemedText>
            </View>
          </Card>
        </View>

        <View style={{ flexGrow: 1, flexBasis: 300, flexShrink: 1, minWidth: 0, gap: spacing.xl }}>
          <PanelConstancia a={a} solicitud={solicitud} conAdeudo={adeudos.length > 0} areaAdeudo={adeudos[0]?.area} prestamos={prestamos.length} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Icon name="lock" color={colors.textSecondary} size={18} />
        <ThemedText variant="small">Esta consulta quedó registrada en la bitácora con tu nombre y la hora.</ThemedText>
      </View>
    </Page>
  );
}

function PanelConstancia({ a, solicitud, conAdeudo, areaAdeudo, prestamos }: {
  a: Alumno; solicitud?: Solicitud; conAdeudo: boolean; areaAdeudo?: string; prestamos: number;
}) {
  const { registrarSolicitud, emitir, avisos, avisarAlumno } = usePanel();
  const [dialogo, setDialogo] = useState<'emitir' | 'entregar' | null>(null);
  const bloqueo = conAdeudo ? `No disponible: adeudo en ${areaAdeudo}.` : undefined;

  let estado: React.ReactNode;
  let accion: React.ReactNode;
  if (!solicitud) {
    estado = <ThemedText>Sin solicitud abierta.</ThemedText>;
    accion = <Button title="Registrar solicitud" icon="add" disabled={conAdeudo} reason={bloqueo} onPress={() => registrarSolicitud(a.matricula)} />;
  } else if (solicitud.estado === 'por-revisar') {
    estado = <Estado folio={solicitud.folio} badge={<Badge tone="review" label="Por revisar" />} linea={`Solicitada el ${solicitud.solicitada} · ${solicitud.origen}`} />;
    accion = <Button title="Emitir constancia" disabled={conAdeudo} reason={bloqueo} onPress={() => setDialogo('emitir')} />;
  } else {
    estado = <Estado folio={solicitud.folio} badge={<Badge tone="success" label="Lista para entregar" />} linea={`Emitida el ${solicitud.emitida}`} />;
    accion = (
      <>
        <Button title="Registrar entrega" onPress={() => setDialogo('entregar')} />
        <Button variant="secondary" icon="print" title="Ver e imprimir constancia" onPress={() => router.push({ pathname: '/constancia/[folio]', params: { folio: solicitud.folio } })} />
      </>
    );
  }

  return (
    <Card title="Constancia de no adeudo">
      {estado}
      {accion}
      {conAdeudo ? (
        avisos[a.matricula] ? (
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Icon name="bell" color={colors.success} size={20} />
            <ThemedText variant="small" style={{ flex: 1 }}>Se avisó del adeudo el {avisos[a.matricula]}.</ThemedText>
          </View>
        ) : (
          <Button variant="secondary" icon="bell" title={`Avisar a ${pronombre(a)}`} accessibilityHint="Le llega una notificación en la app con el área y qué hacer." onPress={() => avisarAlumno(a.matricula)} />
        )
      ) : null}
      <Button variant="text" icon="print" title="Imprimir estado por área" onPress={() => window.print()} style={{ alignSelf: 'flex-start' }} />

      {solicitud ? (
        <>
          <DialogoEmitir visible={dialogo === 'emitir'} a={a} folio={solicitud.folio} prestamos={prestamos} onClose={() => setDialogo(null)} onEmitir={() => { emitir(solicitud.folio); setDialogo(null); }} />
          <DialogoEntregar visible={dialogo === 'entregar'} a={a} folio={solicitud.folio} onClose={() => setDialogo(null)} />
        </>
      ) : null}
    </Card>
  );
}

function Estado({ folio, badge, linea }: { folio: string; badge: React.ReactNode; linea: string }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
        <ThemedText variant="strong">Folio {folio}</ThemedText>
        {badge}
      </View>
      <ThemedText variant="small">{linea}</ThemedText>
    </View>
  );
}

function DialogoEmitir({ visible, a, folio, prestamos, onClose, onEmitir }: {
  visible: boolean; a: Alumno; folio: string; prestamos: number; onClose: () => void; onEmitir: () => void;
}) {
  return (
    <Dialog
      visible={visible}
      title="¿Emitir la constancia?"
      onClose={onClose}
      actions={
        <>
          <Button variant="secondary" title="Cancelar" onPress={onClose} />
          <Button title={`Emitir ${folio}`} onPress={onEmitir} />
        </>
      }>
      <ThemedText>
        {a.nombre} ({a.matricula}) no tiene adeudos en las {AREAS.length} áreas al día de hoy. La constancia quedará lista para entregar.
      </ThemedText>
      {prestamos ? (
        <Notice
          tone="info"
          title={prestamos === 1 ? 'Tiene 1 préstamo vigente' : `Tiene ${prestamos} préstamos vigentes`}
          text="No son adeudos. Si la constancia es para una baja, pide que los devuelva antes de entregarla."
        />
      ) : null}
    </Dialog>
  );
}

type Quien = 'alumno' | 'otra';

function DialogoEntregar({ visible, a, folio, onClose }: { visible: boolean; a: Alumno; folio: string; onClose: () => void }) {
  const { entregar } = usePanel();
  const [quien, setQuien] = useState<Quien | null>(null);
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState<string>();
  const [errorNombre, setErrorNombre] = useState<string>();
  const cerrar = () => { setQuien(null); setNombre(''); setError(undefined); setErrorNombre(undefined); onClose(); };
  const confirmar = () => {
    if (!quien) return setError('Elige quién recoge la constancia.');
    if (quien === 'otra' && !nombre.trim()) return setErrorNombre('Escribe el nombre de quien la recoge.');
    entregar(folio, quien === 'alumno' ? `${a.estatus === 'Inscrita' ? 'La alumna' : 'El alumno'}, con su credencial` : `Otra persona, con formato firmado: ${nombre.trim()}`);
    cerrar();
  };
  return (
    <Dialog
      visible={visible}
      title={`Registrar entrega de ${folio}`}
      onClose={cerrar}
      actions={
        <>
          <Button variant="secondary" title="Cancelar" onPress={cerrar} />
          <Button title="Registrar entrega" onPress={confirmar} />
        </>
      }>
      <RadioList<Quien>
        label="¿Quién la recoge?"
        value={quien}
        onChange={(v) => { setQuien(v); setError(undefined); }}
        options={[
          { value: 'alumno', label: a.nombre, help: 'Revisa su credencial física con resello.' },
          { value: 'otra', label: 'Otra persona', help: 'Un familiar o compañero. Pide el formato firmado por el alumno y una identificación oficial con fotografía.' },
        ]}
      />
      {quien === 'otra' ? (
        <Field label="Nombre de quien la recoge" value={nombre} error={errorNombre} onChangeText={(t) => { setNombre(t); setErrorNombre(undefined); }} autoComplete="name" />
      ) : null}
      {error ? <Notice tone="error" text={error} /> : null}
    </Dialog>
  );
}
