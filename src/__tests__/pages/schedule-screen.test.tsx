import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('@expo/vector-icons', () => ({ MaterialIcons: () => null }));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('react-native-masked-text', () => ({ TextInputMask: () => null }));
jest.mock('../../context', () => {
  const mockContext = {
    user: { sub: 'user123', role: ['admin'], fullName: 'Test', exp: 9999999999, iat: 0 },
    company: 'Empresa A',
    costumer: undefined,
    loading: false,
    startLoading: jest.fn(),
    stopLoading: jest.fn(),
    showDialog: jest.fn(),
  };
  return { Context: require('react').createContext(mockContext) };
});
jest.mock('../../services/scheduling.service', () => ({
  useSchedulingService: jest.fn(() => ({ get: jest.fn().mockResolvedValue([]), post: jest.fn() })),
}));
jest.mock('../../services/scheduling.totalizers.service', () => ({
  useSchedulingTotalizerService: jest.fn(() => ({
    getDaily: jest.fn().mockResolvedValue(null),
    getMontly: jest.fn().mockResolvedValue(null),
  })),
}));
jest.mock('../../services/costumer.service', () => ({
  useCostumerService: jest.fn(() => ({ get: jest.fn().mockResolvedValue([]) })),
}));
jest.mock('../../components/headers/scheduling', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../components/lists/scheduling', () => ({ SchedulingList: () => null }));
jest.mock('../../components/lists/costumers', () => ({ CostumerList: () => null }));
jest.mock('../../components/buttons/floating', () => ({ FloatingButton: () => null }));
jest.mock('../../components/modals/dialog/content', () => ({ ContentDialog: () => null }));
jest.mock('../../components/inputs/search', () => ({ SearchInput: () => null }));
jest.mock('../../components/inputs/text-area', () => ({ TextArea: () => null }));
jest.mock('../../components/inputs/mask', () => ({ MaskedInput: () => null }));
jest.mock('../../components/inputs/default', () => ({ Input: () => null }));
jest.mock('../../components/buttons/button', () => ({ Button: () => null }));

import Scheduling from '../../pages/Scheduling';

const mockNavigation: any = { navigate: jest.fn(), addListener: jest.fn(() => jest.fn()) };
const mockRoute: any = { key: 'Scheduling', name: 'Scheduling', params: undefined };

describe('Scheduling Page', () => {
  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<Scheduling navigation={mockNavigation} route={mockRoute} />);
      expect(toJSON()).toBeTruthy();
    });
  });
});
