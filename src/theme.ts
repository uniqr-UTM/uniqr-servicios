import type { TextStyle } from 'react-native';

/** Paleta «1. Guinda institucional – Fiel a la UTM» de uniqr_paletas_estilo_utm.html. Solo modo claro. */
export const colors = {
  primary: '#4A1110',
  primaryPressed: '#330B0B',
  primarySoft: '#F4E8E7',
  onPrimary: '#FFFFFF',
  /** Texto secundario sobre la barra lateral guinda (contraste 9:1). */
  onPrimaryMuted: '#E9D6D4',
  background: '#F7F3F2',
  surface: '#FFFFFF',
  pressed: '#F1EAE8',
  text: '#2D2D2D',
  textSecondary: '#5F5757',
  separator: '#E2D9D7',
  /** Borde de controles: 3:1 o más sobre blanco (WCAG 1.4.11). */
  control: '#857777',
  disabled: '#E6DEDB',
  success: '#15803D',
  successSoft: '#F0FDF4',
  warning: '#B23C0A',
  warningSoft: '#FFF4ED',
  error: '#B91C1C',
  errorSoft: '#FEF2F2',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 6, md: 8, full: 999 } as const;
/** Altura mínima de los controles. */
export const touch = 44;
export const sidebarWidth = 240;
/** Por debajo de este ancho, la barra lateral pasa arriba y las tablas se vuelven tarjetas. */
export const narrow = 900;

export const fonts = { regular: 'SourceSans3_400Regular', semibold: 'SourceSans3_600SemiBold', bold: 'SourceSans3_700Bold' } as const;

export const type = {
  title: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, color: colors.text },
  heading: { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 26, color: colors.text },
  strong: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22, color: colors.text },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 22, color: colors.text },
  small: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  smallStrong: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20, color: colors.text },
  label: { fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18, color: colors.textSecondary, letterSpacing: 0.3 },
} as const satisfies Record<string, TextStyle>;
