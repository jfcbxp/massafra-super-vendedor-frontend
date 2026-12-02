// Suppress __DEV__ warning in tests
(global as any).__DEV__ = false;

// Keep React Native's module-level APIs available while page styles are loaded.
jest.mock('react-native', () =>
  require('./src/__tests__/__mocks__/react-native-full.js'),
);

// Mock expo-updates
jest.mock('expo-updates', () => ({
  checkForUpdateAsync: jest.fn().mockResolvedValue({ isAvailable: false }),
  fetchUpdateAsync: jest.fn(),
  reloadAsync: jest.fn(),
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(null),
    removeItem: jest.fn().mockResolvedValue(null),
    clear: jest.fn().mockResolvedValue(null),
  },
}));

// Mock jwt-decode
jest.mock('jwt-decode', () => ({
  jwtDecode: jest.fn().mockReturnValue({
    sub: 'mock-user',
    role: ['user'],
    fullName: 'Mock User',
    exp: 9999999999,
    iat: 0,
  }),
}));
