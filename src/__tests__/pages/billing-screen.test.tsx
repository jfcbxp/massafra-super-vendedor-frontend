import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('@expo/vector-icons', () => ({ MaterialIcons: () => null }));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('../../context', () => {
  const mockContext = {
    user: { sub: 'user123', role: ['admin'], fullName: 'Test', exp: 9999999999, iat: 0 },
    company: 'Empresa A',
    date: '01/01/2024',
    loading: false,
    startLoading: jest.fn(),
    stopLoading: jest.fn(),
    showDialog: jest.fn(),
    handleChangeCompany: jest.fn(),
  };
  return { Context: require('react').createContext(mockContext) };
});
jest.mock('../../services/billing.service', () => ({
  useBillingService: jest.fn(() => ({ get: jest.fn().mockResolvedValue([]) })),
}));
jest.mock('../../services/billing.progress.service', () => ({
  useBillingProgressService: jest.fn(() => ({ get: jest.fn().mockResolvedValue([]) })),
}));
jest.mock('../../services/billing.totalizer.service', () => ({
  useBillingDailyTotalizer: jest.fn(() => ({ get: jest.fn().mockResolvedValue(null) })),
}));
jest.mock('../../components/headers/billing', () => ({ BillingHeader: () => null }));
jest.mock('../../components/lists/billing', () => ({ BillingList: () => null }));
jest.mock('../../components/modals/loading', () => ({ AlternateLoading: () => null, Loading: () => null }));

import Billing from '../../pages/Billing';

const mockNavigation: any = { navigate: jest.fn(), addListener: jest.fn(() => jest.fn()) };
const mockRoute: any = { key: 'Billing', name: 'Billing', params: undefined };

describe('Billing Page', () => {
  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<Billing navigation={mockNavigation} route={mockRoute} />);
      expect(toJSON()).toBeTruthy();
    });
  });
});
