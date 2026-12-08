'use strict';

const noop = () => {};

const Dimensions = {
  get: () => ({ width: 375, height: 812, scale: 2, fontScale: 2 }),
  addEventListener: noop,
  removeEventListener: noop,
};

const StyleSheet = {
  create: (s) => s,
  flatten: (s) => s,
  compose: (...s) => s,
};

const Platform = {
  OS: 'ios',
  select: (spec) => spec.ios || spec.default,
};

const Alert = { alert: noop };
const Linking = {
  openURL: () => Promise.resolve(),
  canOpenURL: () => Promise.resolve(true),
  addEventListener: noop,
};
const Keyboard = { dismiss: noop, addListener: () => ({ remove: noop }) };
const Animated = {
  View: 'Animated.View',
  Text: 'Animated.Text',
  createAnimatedComponent: (c) => c,
  timing: () => ({ start: noop }),
  spring: () => ({ start: noop }),
  sequence: () => ({ start: noop }),
  Value: class {
    constructor() {}
    interpolate() {}
    setValue() {}
  },
};
const AppState = {
  currentState: 'active',
  addEventListener: () => ({ remove: noop }),
};

module.exports = {
  View: 'View',
  Text: 'Text',
  TextInput: 'TextInput',
  TouchableOpacity: 'TouchableOpacity',
  Pressable: 'Pressable',
  Image: 'Image',
  ScrollView: 'ScrollView',
  FlatList: 'FlatList',
  SectionList: 'SectionList',
  SafeAreaView: 'SafeAreaView',
  KeyboardAvoidingView: 'KeyboardAvoidingView',
  Modal: 'Modal',
  ActivityIndicator: 'ActivityIndicator',
  Button: 'Button',
  Alert,
  Platform,
  StyleSheet,
  Animated,
  Dimensions,
  useWindowDimensions: () => Dimensions.get('window'),
  Linking,
  Keyboard,
  AppState,
  NativeModules: {},
  DeviceEventEmitter: { addListener: () => ({ remove: noop }) },
  BackHandler: { addEventListener: () => ({ remove: noop }), exitApp: noop },
  StatusBar: 'StatusBar',
  PixelRatio: { get: () => 2, getFontScale: () => 1 },
  Share: { share: () => Promise.resolve() },
  Vibration: { vibrate: noop, cancel: noop },
};
