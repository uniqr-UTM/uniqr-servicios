import 'react-native';

/** react-native-web añade `hovered` al estado de Pressable. */
declare module 'react-native' {
  interface PressableStateCallbackType {
    readonly hovered?: boolean;
  }
}
