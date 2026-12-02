import { Text, type TextProps } from 'react-native';

import { type } from '@/theme';

export function ThemedText({ variant = 'body', style, ...props }: TextProps & { variant?: keyof typeof type }) {
  const header = variant === 'title' || variant === 'heading';
  return <Text accessibilityRole={header ? 'header' : undefined} {...props} style={[type[variant], style]} />;
}
