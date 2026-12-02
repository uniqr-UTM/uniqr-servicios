/**
 * Datos FICTICIOS para la prueba de usabilidad. No corresponden a ninguna persona entrevistada.
 * Mismo escenario que la app del estudiante: lunes 30 de noviembre de 2026, 10:42.
 * Mariana López (2023020145) y su adeudo en el Lab. de Química coinciden con esa app.
 */
export const TEST_STAFF = { usuario: 'lgomez', password: 'uniqr2026', nombre: 'Laura Gómez', puesto: 'Ventanilla 2' };

export const CORTE = 'lunes 30 nov 2026, 10:42';

export const AREAS = ['Lab. de Química', 'Biblioteca', 'Lab. de Electrónica', 'Centro de Actividades Culturales'] as const;
export type Area = (typeof AREAS)[number];

export type Alumno = {
  matricula: string;
  nombre: string;
  carrera: string;
  semestre: string;
  estatus: 'Inscrito' | 'Inscrita' | 'Baja en trámite';
};

export const ALUMNOS: Alumno[] = [
  { matricula: '2023020145', nombre: 'Mariana López', carrera: 'Ingeniería Industrial', semestre: '7.º', estatus: 'Inscrita' },
  { matricula: '2024020311', nombre: 'Mariana Lopez Ortiz', carrera: 'Ingeniería en Mecatrónica', semestre: '3.º', estatus: 'Inscrita' },
  { matricula: '2022010233', nombre: 'Jorge Ramírez Cruz', carrera: 'Ingeniería en Electrónica', semestre: '9.º', estatus: 'Inscrito' },
  { matricula: '2024060112', nombre: 'Luis Hernández Cruz', carrera: 'Física Aplicada', semestre: '3.º', estatus: 'Inscrito' },
  { matricula: '2021030087', nombre: 'Ana Sofía Pérez Ruiz', carrera: 'Ingeniería en Alimentos', semestre: '10.º', estatus: 'Baja en trámite' },
  { matricula: '2023050078', nombre: 'Daniela Torres Méndez', carrera: 'Ingeniería en Computación', semestre: '5.º', estatus: 'Inscrita' },
  { matricula: '2025010044', nombre: 'Héctor Jiménez Luna', carrera: 'Ingeniería en Diseño', semestre: '1.º', estatus: 'Inscrito' },
  { matricula: '2022070019', nombre: 'Sofía Martínez Reyes', carrera: 'Matemáticas Aplicadas', semestre: '9.º', estatus: 'Inscrita' },
  { matricula: '2020040056', nombre: 'Rubén Aquino Salas', carrera: 'Ingeniería en Mecatrónica', semestre: '10.º', estatus: 'Inscrito' },
];

export type Adeudo = {
  folio: string;
  matricula: string;
  area: Area;
  detalle: string;
  /** Qué debe hacer el alumno para cerrarlo; lo define el área. */
  solucion: string;
  desde: string;
  /** Para ordenar: aaaa-mm-dd. */
  fecha: string;
  resuelto?: string;
};

export const ADEUDOS: Adeudo[] = [
  {
    folio: 'A-0087', matricula: '2023020145', area: 'Lab. de Química', detalle: 'Probeta de 100 ml devuelta astillada (préstamo P-1042)',
    solucion: 'Reponer una pieza con las mismas especificaciones', desde: '25 nov 2026', fecha: '2026-11-25',
  },
  {
    folio: 'A-0083', matricula: '2023050078', area: 'Lab. de Química', detalle: 'Matraz Erlenmeyer de 250 ml roto (préstamo P-1038)',
    solucion: 'Reponer una pieza con las mismas especificaciones', desde: '20 nov 2026', fecha: '2026-11-20',
  },
  {
    folio: 'A-0091', matricula: '2024060112', area: 'Biblioteca', detalle: 'Libro sin devolver: Física, de Resnick (préstamo P-0998)',
    solucion: 'Devolver el libro en el mostrador', desde: '13 nov 2026', fecha: '2026-11-13',
  },
  {
    folio: 'A-0093', matricula: '2025010044', area: 'Lab. de Electrónica', detalle: 'Punta de osciloscopio no devuelta (préstamo P-1049)',
    solucion: 'Devolverla o reponer una igual', desde: '27 nov 2026', fecha: '2026-11-27',
  },
  {
    folio: 'A-0079', matricula: '2022010233', area: 'Lab. de Electrónica', detalle: 'Multímetro devuelto sin batería (préstamo P-0961)',
    solucion: 'Reponer la batería', desde: '9 nov 2026', fecha: '2026-11-09', resuelto: '16 nov 2026',
  },
];

/** Préstamos vigentes: solo se cuentan; el detalle lo consulta cada área. */
export const PRESTAMOS_VIGENTES: Record<string, { area: Area; vence: string }[]> = {
  '2023020145': [
    { area: 'Biblioteca', vence: 'jue 3 dic' },
    { area: 'Lab. de Electrónica', vence: 'hoy, 14:00' },
  ],
  '2022070019': [{ area: 'Biblioteca', vence: 'vie 4 dic' }],
};

export type EstadoSolicitud = 'por-revisar' | 'lista' | 'entregada';
export type Solicitud = {
  folio: string;
  matricula: string;
  origen: 'App del alumno' | 'Ventanilla';
  solicitada: string;
  estado: EstadoSolicitud;
  emitida?: string;
  entregada?: string;
  recogio?: string;
};

export const SOLICITUDES: Solicitud[] = [
  { folio: 'C-0087', matricula: '2022010233', origen: 'App del alumno', solicitada: '30 nov, 8:50', estado: 'por-revisar' },
  { folio: 'C-0086', matricula: '2024060112', origen: 'App del alumno', solicitada: '12 nov, 17:25', estado: 'por-revisar' },
  { folio: 'C-0085', matricula: '2022070019', origen: 'Ventanilla', solicitada: '27 nov, 12:05', estado: 'por-revisar' },
  { folio: 'C-0084', matricula: '2021030087', origen: 'App del alumno', solicitada: '26 nov, 9:30', estado: 'lista', emitida: '30 nov, 10:12' },
  {
    folio: 'C-0082', matricula: '2020040056', origen: 'Ventanilla', solicitada: '23 nov, 11:00', estado: 'entregada',
    emitida: '24 nov, 9:40', entregada: '26 nov, 13:15', recogio: 'El alumno, con su credencial',
  },
  {
    folio: 'C-0081', matricula: '2024020311', origen: 'App del alumno', solicitada: '20 nov, 16:45', estado: 'entregada',
    emitida: '23 nov, 10:05', entregada: '23 nov, 12:30', recogio: 'Otra persona, con formato firmado: Rosa Ortiz Vega',
  },
];

export type Evento = { id: string; fecha: string; persona: string; area: string; accion: string; registro: string };

export const BITACORA: Evento[] = [
  { id: 'e6', fecha: '30 nov, 10:12', persona: 'Laura Gómez', area: 'Servicios Escolares', accion: 'Emitió la constancia C-0084', registro: '2021030087' },
  { id: 'e5', fecha: '30 nov, 9:10', persona: 'Encargado de turno', area: 'Lab. de Electrónica', accion: 'Registró el préstamo P-1051', registro: '2023020145' },
  { id: 'e4', fecha: '27 nov, 12:40', persona: 'Encargado de turno', area: 'Lab. de Electrónica', accion: 'Registró el adeudo A-0093', registro: '2025010044' },
  { id: 'e3', fecha: '26 nov, 13:15', persona: 'Carlos Ruiz', area: 'Servicios Escolares', accion: 'Entregó la constancia C-0082', registro: '2020040056' },
  { id: 'e2', fecha: '25 nov, 13:20', persona: 'Encargado de turno', area: 'Lab. de Química', accion: 'Registró el adeudo A-0087', registro: '2023020145' },
  { id: 'e1', fecha: '13 nov, 20:00', persona: 'Sistema', area: 'Biblioteca', accion: 'Registró el adeudo A-0091 (préstamo vencido)', registro: '2024060112' },
];

export type Rol = 'Administración' | 'Padrón' | 'Encargado de área';
export type Cuenta = { id: string; usuario: string; persona: string; area: string; rol: Rol; ultimoAcceso: string; activa: boolean };

export const CUENTAS: Cuenta[] = [
  { id: 'c1', usuario: 'lgomez', persona: 'Laura Gómez', area: 'Servicios Escolares', rol: 'Administración', ultimoAcceso: 'Hoy, 10:31', activa: true },
  { id: 'c2', usuario: 'cruiz', persona: 'Carlos Ruiz', area: 'Servicios Escolares', rol: 'Padrón', ultimoAcceso: '29 nov, 18:02', activa: true },
  { id: 'c3', usuario: 'lab.quimica', persona: 'Encargado de turno', area: 'Lab. de Química', rol: 'Encargado de área', ultimoAcceso: 'Hoy, 9:55', activa: true },
  { id: 'c4', usuario: 'lab.electronica', persona: 'Encargado de turno', area: 'Lab. de Electrónica', rol: 'Encargado de área', ultimoAcceso: 'Hoy, 9:10', activa: true },
  { id: 'c5', usuario: 'biblioteca', persona: 'Encargado de turno', area: 'Biblioteca', rol: 'Encargado de área', ultimoAcceso: 'Hoy, 8:02', activa: true },
  { id: 'c6', usuario: 'cac', persona: 'Encargado de turno', area: 'Centro de Actividades Culturales', rol: 'Encargado de área', ultimoAcceso: 'Sáb 28 nov, 10:00', activa: true },
  { id: 'c7', usuario: 'aux.biblioteca', persona: 'Auxiliar temporal', area: 'Biblioteca', rol: 'Encargado de área', ultimoAcceso: '15 nov, 14:00', activa: false },
];

export const PERMISOS: Record<Rol, string> = {
  Administración: 'Ve si un alumno tiene adeudos y en qué área; emite y entrega constancias; administra cuentas.',
  Padrón: 'Carga el padrón de alumnos. No ve adeudos.',
  'Encargado de área': 'Registra préstamos y asistencias de su área; ve si el alumno tiene un adeudo en otra área.',
};

/** Vista previa del archivo de ejemplo que se «carga» en Padrón. */
export const PADRON_ARCHIVO = {
  nombre: 'padron_licenciatura_nov2026.xlsx',
  filas: 1842,
  sinCambios: 1830,
  altas: 9,
  errores: [
    { fila: '214', matricula: '202301014', nombre: 'Pedro Ávila Santos', problema: 'La matrícula tiene 9 dígitos', solucion: 'Escribe los 10 dígitos' },
    { fila: '887', matricula: '2022040101', nombre: '', problema: 'Falta el nombre', solucion: 'Completa la columna Nombre' },
    { fila: '1503', matricula: '2023020145', nombre: 'Mariana López', problema: 'Matrícula repetida (también en la fila 1204)', solucion: 'Deja una sola fila' },
  ],
};

export const PADRON_INICIAL = { ultimaCarga: '26 oct 2026', dias: 35, alumnos: 1830 };

export const alumno = (m: string) => ALUMNOS.find((a) => a.matricula === m);
export const pronombre = (a: Alumno) => (a.estatus === 'Inscrita' ? 'la alumna' : 'el alumno');

/** Minúsculas y sin acentos, para buscar sin importar cómo se escriba. */
export const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
