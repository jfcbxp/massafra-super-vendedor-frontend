import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('../../context', () => {
  const mockContext = {
    loading: false,
    stopLoading: jest.fn(),
    signIn: jest.fn(),
  };
  return {
    Context: require('react').createContext(mockContext),
  };
});
jest.mock('../../components/inputs/code', () => ({ CodeInput: () => null }));
jest.mock('../../components/inputs/password', () => ({ PasswordInput: () => null }));
jest.mock('../../components/buttons/picker', () => ({
  Picker: ({ items }: any) =>
    require('react').createElement(
      require('react-native').View,
      null,
      ...items.map((item: any) => require('react').createElement(
        require('react-native').Text,
        { key: item.value },
        item.label,
      )),
    ),
}));
jest.mock('../../components/buttons/button', () => ({
  Button: ({ title }: any) => require('react').createElement(require('react-native').Text, null, title),
}));

import SignIn from '../../pages/SignIn';

const mockNavigation: any = { navigate: jest.fn() };
const mockRoute: any = { key: 'SignIn', name: 'SignIn', params: undefined };

describe('SignIn Page', () => {
  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<SignIn navigation={mockNavigation} route={mockRoute} />);
      expect(toJSON()).toBeTruthy();
    });

    it('should display welcome text', async () => {
      const { getByText } = await render(<SignIn navigation={mockNavigation} route={mockRoute} />);
      expect(getByText('Olá, vendedor')).toBeTruthy();
    });

    it('should display login button', async () => {
      const { getByText } = await render(<SignIn navigation={mockNavigation} route={mockRoute} />);
      expect(getByText('Entrar')).toBeTruthy();
    });

    it('should offer the Massafra and Design stores', async () => {
      const { getByText } = await render(<SignIn navigation={mockNavigation} route={mockRoute} />);
      expect(getByText('01 - Massafra')).toBeTruthy();
      expect(getByText('08 - Design')).toBeTruthy();
    });
  });
});
