import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { NavigationButton } from '../../components/buttons/navigation';

jest.mock('@expo/vector-icons', () => ({ MaterialIcons: () => null }));

describe('NavigationButton Component', () => {
  describe('Default props', () => {
    it('should render a button with correct title', async () => {
      const { getByText } = await render(<NavigationButton title="Go Home" icon="home" onPress={() => {}} />);
      expect(getByText('Go Home')).toBeTruthy();
    });
  });

  describe('OnPress handler', () => {
    it('should call onPress when button is pressed', async () => {
      const onPressHandler = jest.fn();
      const { getByText } = await render(<NavigationButton title="Go Home" icon="home" onPress={onPressHandler} />);
      await fireEvent.press(getByText('Go Home'));
      expect(onPressHandler).toHaveBeenCalledTimes(1);
    });
  });
});
