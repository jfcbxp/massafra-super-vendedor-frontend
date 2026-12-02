import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('../../context', () => {
  const mockContext = {
    user: { sub: 'user123', role: ['admin'], fullName: 'Test', exp: 9999999999, iat: 0 },
    loading: false,
    startLoading: jest.fn(),
    stopLoading: jest.fn(),
    showDialog: jest.fn(),
  };
  return { Context: require('react').createContext(mockContext) };
});
jest.mock('../../services/wallet.service', () => ({
  useWalletService: jest.fn(() => ({ get: jest.fn().mockResolvedValue([]) })),
}));
jest.mock('../../services/wallet.totalizers.service', () => ({
  useWalletWalletTotalizerService: jest.fn(() => ({
    getActives: jest.fn().mockResolvedValue(null),
    getInactives: jest.fn().mockResolvedValue(null),
  })),
}));
jest.mock('../../components/headers/wallet', () => ({ WalletHeader: () => null }));
jest.mock('../../components/lists/wallet', () => ({ WalletList: () => null }));
jest.mock('../../components/buttons/picker', () => ({ Picker: () => null }));

import Wallet from '../../pages/Wallet';

const mockNavigation: any = { navigate: jest.fn(), addListener: jest.fn(() => jest.fn()) };
const mockRoute: any = { key: 'Wallet', name: 'Wallet', params: undefined };

describe('Wallet Page', () => {
  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<Wallet navigation={mockNavigation} route={mockRoute} />);
      expect(toJSON()).toBeTruthy();
    });
  });
});
