import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: [
      'src/__tests__/services/**/*.test.ts',
      'src/__tests__/models/**/*.test.ts',
      'src/__tests__/utils/**/*.test.ts',
      'src/__tests__/services.test.ts',
      'src/__tests__/models.test.ts',
    ],
    exclude: [
      '**/node_modules/**',
      'src/__tests__/pages/**',
      'src/__tests__/components/**',
    ],
    setupFiles: ['./src/__tests__/setup.ts'],
    alias: {
      'react-native': path.resolve(__dirname, 'src/__tests__/__mocks__/react-native.ts'),
      '@react-navigation/native': path.resolve(__dirname, 'src/__tests__/__mocks__/@react-navigation/native.ts'),
      '@react-navigation/stack': path.resolve(__dirname, 'src/__tests__/__mocks__/@react-navigation/stack.ts'),
      '@react-native-async-storage/async-storage': path.resolve(__dirname, 'src/__tests__/__mocks__/async-storage.ts'),
      'expo-updates': path.resolve(__dirname, 'src/__tests__/__mocks__/expo-updates.ts'),
      'jwt-decode': path.resolve(__dirname, 'src/__tests__/__mocks__/jwt-decode.ts'),
      '@expo/vector-icons': path.resolve(__dirname, 'src/__tests__/__mocks__/@expo/vector-icons.ts'),
      'expo-status-bar': path.resolve(__dirname, 'src/__tests__/__mocks__/expo-status-bar.ts'),
      'react-native-dropdown-picker': path.resolve(__dirname, 'src/__tests__/__mocks__/react-native-dropdown-picker.ts'),
    },
  },
});
