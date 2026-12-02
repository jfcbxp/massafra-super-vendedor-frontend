export const View = 'View';
export const Text = 'Text';
export const TextInput = 'TextInput';
export const TouchableOpacity = 'TouchableOpacity';
export const Pressable = 'Pressable';
export const Image = 'Image';
export const Alert = { alert: () => {} };
export const Keyboard = { dismiss: () => {} };
export const Platform = { OS: 'ios' };
export const StyleSheet = { create: (s: any) => s };
export const Animated = {};
export const Linking = {
  openURL: () => Promise.resolve(),
  canOpenURL: () => Promise.resolve(true),
};
