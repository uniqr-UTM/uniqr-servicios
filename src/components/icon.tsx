import { SymbolView, type SymbolViewProps } from 'expo-symbols';

/** Nombres de Material Symbols (web). */
const names = {
  home: 'home',
  students: 'group',
  certificate: 'task',
  debt: 'receipt_long',
  upload: 'upload_file',
  report: 'summarize',
  log: 'manage_history',
  help: 'help',
  logout: 'logout',
  clock: 'schedule',
  warning: 'warning',
  error: 'error',
  check: 'check_circle',
  review: 'hourglass_top',
  chevron: 'chevron_right',
  back: 'chevron_left',
  search: 'search',
  clear: 'cancel',
  info: 'info',
  download: 'download',
  refresh: 'refresh',
  bell: 'notifications',
  print: 'print',
  lock: 'lock',
  add: 'add_circle',
  person: 'person',
  close: 'close',
} as const satisfies Record<string, NonNullable<Extract<SymbolViewProps['name'], { web?: unknown }>['web']>>;

export type IconName = keyof typeof names;

/** Decorativo: el texto que acompaña al icono siempre lleva el significado. */
export function Icon({ name, color, size = 22 }: { name: IconName; color: string; size?: number }) {
  const n = names[name];
  return (
    <SymbolView
      name={{ ios: 'circle', android: n, web: n }}
      tintColor={color}
      size={size}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
