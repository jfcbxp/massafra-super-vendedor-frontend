const path = require('path');

/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./jest.setup.ts'],
  testMatch: [
    '**/src/__tests__/components/**/*.test.tsx',
    '**/src/__tests__/pages/**/*.test.tsx',
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      '@react-native' +
      '|react-native' +
      '|@expo' +
      '|expo' +
      '|@unimodules' +
      '|unimodules' +
      '|@react-navigation' +
      '|react-native-dropdown-picker' +
      '|react-native-masked-text' +
      '|react-native-gesture-handler' +
      '|react-native-reanimated' +
      '|react-native-safe-area-context' +
      '|react-native-screens' +
      ')/)',
  ],
  moduleNameMapper: {
    '^react-native$': path.resolve(__dirname, 'src/__tests__/__mocks__/react-native-full.js'),
    '^react-native/(.*)$': path.resolve(__dirname, 'src/__tests__/__mocks__/react-native-full.js'),
    '^@react-native-async-storage/async-storage$': path.resolve(__dirname, 'src/__tests__/__mocks__/async-storage.ts'),
    '^expo-updates$': path.resolve(__dirname, 'src/__tests__/__mocks__/expo-updates.ts'),
    '^jwt-decode$': path.resolve(__dirname, 'src/__tests__/__mocks__/jwt-decode.ts'),
    '^@expo/vector-icons$': path.resolve(__dirname, 'src/__tests__/__mocks__/@expo/vector-icons.ts'),
    '^@expo/vector-icons/(.*)$': path.resolve(__dirname, 'src/__tests__/__mocks__/@expo/vector-icons.ts'),
    '^@react-navigation/native$': path.resolve(__dirname, 'src/__tests__/__mocks__/@react-navigation/native.ts'),
    '^@react-navigation/stack$': path.resolve(__dirname, 'src/__tests__/__mocks__/@react-navigation/stack.ts'),
    '^expo-status-bar$': path.resolve(__dirname, 'src/__tests__/__mocks__/expo-status-bar.ts'),
    '^react-native-dropdown-picker$': path.resolve(__dirname, 'src/__tests__/__mocks__/react-native-dropdown-picker.ts'),
    '\\.(png|jpg|jpeg|gif|svg|ico|webp)$': '<rootDir>/src/__tests__/__mocks__/fileMock.ts',
  },
};
