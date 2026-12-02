import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import {
  ADEUDOS, BITACORA, CUENTAS, PADRON_ARCHIVO, PADRON_INICIAL, SOLICITUDES, TEST_STAFF,
  type Evento, type Solicitud,
} from '@/data/mock';

type Data = {
  sesion: boolean;
  solicitudes: Solicitud[];
  bitacora: Evento[];
  /** Matrículas a las que ya se avisó de su adeudo, con la hora. */
  avisos: Record<string, string>;
  cuentasInactivas: string[];
  padron: { ultimaCarga: string; dias: number; alumnos: number };
  actualizado: string;
  minuto: number;
  siguienteFolio: number;
};

const INICIAL: Data = {
  sesion: false,
  solicitudes: SOLICITUDES,
  bitacora: BITACORA,
  avisos: {},
  cuentasInactivas: CUENTAS.filter((c) => !c.activa).map((c) => c.id),
  padron: PADRON_INICIAL,
  actualizado: 'hoy, 10:42',
  minuto: 42,
  siguienteFolio: 88,
};

const KEY = 'uniqr-servicios-prototipo-v1';
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type Toast = { id: number; texto: string };

function usePanelValue() {
  const [data, setData] = useState<Data>(INICIAL);
  const [listo, setListo] = useState(false);
  const [actualizando, setActualizando] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const consultados = useRef(new Set<string>());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((s) => s && setData({ ...INICIAL, ...JSON.parse(s) }))
      .catch(() => {})
      .finally(() => setListo(true));
  }, []);

  useEffect(() => {
    if (listo) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, listo]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  return useMemo(() => {
    /** El reloj del escenario avanza un minuto por acción, para que la bitácora quede en orden. */
    const registrar = (d: Data, accion: string, registro: string): Data => {
      const minuto = Math.min(d.minuto + 1, 59);
      const evento: Evento = {
        id: `e${Date.now()}`, fecha: `30 nov, 10:${String(minuto).padStart(2, '0')}`, persona: TEST_STAFF.nombre,
        area: 'Servicios Escolares', accion, registro,
      };
      return { ...d, minuto, bitacora: [evento, ...d.bitacora] };
    };
    const hora = (d: Data) => `30 nov, 10:${String(Math.min(d.minuto + 1, 59)).padStart(2, '0')}`;
    const avisar = (texto: string) => setToast({ id: Date.now(), texto });
    const activos = (m: string) => ADEUDOS.filter((a) => a.matricula === m && !a.resuelto);

    return {
      ...data,
      listo,
      actualizando,
      toast,
      cerrarToast: () => setToast(null),
      adeudosActivos: activos,
      solicitudDe: (m: string) => data.solicitudes.find((s) => s.matricula === m && s.estado !== 'entregada'),

      async entrar(usuario: string, password: string) {
        await espera(600);
        if (usuario.trim().toLowerCase() !== TEST_STAFF.usuario || password !== TEST_STAFF.password) return false;
        setData((d) => ({ ...d, sesion: true }));
        return true;
      },
      salir: () => setData((d) => ({ ...d, sesion: false })),

      async actualizar() {
        setActualizando(true);
        await espera(700);
        setActualizando(false);
        setData((d) => ({ ...d, actualizado: 'hace un momento' }));
      },

      /** Cada ficha abierta queda en la bitácora una vez por sesión de navegador. */
      consultar(m: string) {
        if (consultados.current.has(m)) return;
        consultados.current.add(m);
        setData((d) => registrar(d, 'Consultó el estado por área', m));
      },

      registrarSolicitud(m: string) {
        const folio = `C-${String(data.siguienteFolio).padStart(4, '0')}`;
        setData((d) => {
          const s: Solicitud = { folio, matricula: m, origen: 'Ventanilla', solicitada: hora(d), estado: 'por-revisar' };
          return registrar({ ...d, siguienteFolio: d.siguienteFolio + 1, solicitudes: [s, ...d.solicitudes] }, `Registró la solicitud ${folio}`, m);
        });
        avisar(`Solicitud ${folio} registrada.`);
        return folio;
      },

      emitir(folio: string) {
        setData((d) => {
          const s = d.solicitudes.find((x) => x.folio === folio)!;
          const solicitudes = d.solicitudes.map((x) => (x.folio === folio ? { ...x, estado: 'lista' as const, emitida: hora(d) } : x));
          return registrar({ ...d, solicitudes }, `Emitió la constancia ${folio}`, s.matricula);
        });
        avisar(`Constancia ${folio} emitida. Queda lista para entregar.`);
      },

      entregar(folio: string, recogio: string) {
        setData((d) => {
          const s = d.solicitudes.find((x) => x.folio === folio)!;
          const solicitudes = d.solicitudes.map((x) => (x.folio === folio ? { ...x, estado: 'entregada' as const, entregada: hora(d), recogio } : x));
          return registrar({ ...d, solicitudes }, `Entregó la constancia ${folio}`, s.matricula);
        });
        avisar(`Constancia ${folio} entregada.`);
      },

      avisarAlumno(m: string) {
        setData((d) => registrar({ ...d, avisos: { ...d.avisos, [m]: hora(d) } }, 'Avisó al alumno de su adeudo', m));
        avisar('Aviso enviado como notificación de la app del alumno.');
      },

      cargarPadron() {
        const filas = PADRON_ARCHIVO.filas - PADRON_ARCHIVO.errores.length;
        setData((d) =>
          registrar({ ...d, padron: { ultimaCarga: 'hoy, 30 nov 2026', dias: 0, alumnos: PADRON_ARCHIVO.sinCambios + PADRON_ARCHIVO.altas } },
            `Cargó el padrón (${filas.toLocaleString('es-MX')} filas)`, '—'),
        );
      },

      cambiarCuenta(id: string, usuario: string, activar: boolean) {
        setData((d) =>
          registrar(
            { ...d, cuentasInactivas: activar ? d.cuentasInactivas.filter((x) => x !== id) : [...d.cuentasInactivas, id] },
            `${activar ? 'Reactivó' : 'Desactivó'} la cuenta ${usuario}`, '—',
          ),
        );
        avisar(`Cuenta ${usuario} ${activar ? 'reactivada' : 'desactivada'}.`);
      },

      exportado: (que: string) => {
        setData((d) => registrar(d, `Exportó ${que}`, '—'));
        avisar(`Se descargó ${que}.`);
      },

      reiniciar: () => {
        consultados.current.clear();
        setData({ ...INICIAL, sesion: data.sesion });
      },
    };
  }, [data, listo, actualizando, toast]);
}

const Ctx = createContext<ReturnType<typeof usePanelValue> | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  return <Ctx value={usePanelValue()}>{children}</Ctx>;
}

export function usePanel() {
  const v = use(Ctx);
  if (!v) throw new Error('usePanel debe usarse dentro de PanelProvider');
  return v;
}
