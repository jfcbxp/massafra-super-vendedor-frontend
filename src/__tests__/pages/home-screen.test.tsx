import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('@expo/vector-icons', () => ({ MaterialIcons: () => null }));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('../../context', () => {
  const mockContext = {
    user: { sub: 'user123', role: ['admin'], fullName: 'Test User', exp: 9999999999, iat: 0 },
    company: 'Empresa A',
    loading: false,
    startLoading: jest.fn(),
    stopLoading: jest.fn(),
    showDialog: jest.fn(),
    handleChangeCompany: jest.fn(),
  };
  return { Context: require('react').createContext(mockContext) };
});
jest.mock('../../services/meta.service', () => ({
  useMetaService: jest.fn(() => ({ get: jest.fn().mockResolvedValue(null) })),
}));
jest.mock('../../components/headers/home', () => ({ HomeHeader: () => null }));
jest.mock('../../components/container', () => ({ Container: ({ children }: any) => children }));
jest.mock('../../components/buttons/navigation', () => ({
  NavigationButton: ({ title, onPress }: any) =>
    require('react').createElement(
      require('react-native').Pressable,
      { onPress, testID: `nav-button-${title.toLowerCase()}` },
      require('react').createElement(require('react-native').Text, null, title),
    ),
}));
jest.mock('../../components/progress_bar', () => ({ ProgressBar: () => null }));
jest.mock('../../components/divider', () => ({ Divider: () => null }));

import Home from '../../pages/Home';

const mockNavigation: any = {
  navigate: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
};
const mockRoute: any = { key: 'Home', name: 'Home', params: undefined };

describe('Home Page', () => {
  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<Home navigation={mockNavigation} route={mockRoute} />);
      expect(toJSON()).toBeTruthy();
    });

    it('should show navigation buttons', async () => {
      const { getByText } = await render(<Home navigation={mockNavigation} route={mockRoute} />);
      expect(getByText('Carteira')).toBeTruthy();
      expect(getByText('Faturamento')).toBeTruthy();
      expect(getByText('Novo orçamento')).toBeTruthy();
    });

    it('should provide a scrollable area for the home content', async () => {
      const { getByTestId } = await render(<Home navigation={mockNavigation} route={mockRoute} />);
      expect(getByTestId('home-content-scroll')).toBeTruthy();
    });

    it('should navigate to the wallet screen', async () => {
      const { getByTestId } = await render(<Home navigation={mockNavigation} route={mockRoute} />);
      fireEvent.press(getByTestId('nav-button-carteira'));
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Wallet');
    });
  });
});
