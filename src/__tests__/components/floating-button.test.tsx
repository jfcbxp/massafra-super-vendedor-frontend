import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { FloatingButton } from '../../components/buttons/floating';

jest.mock('@expo/vector-icons', () => ({ MaterialIcons: () => null }));

describe('FloatingButton Component', () => {
  describe('Default props', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<FloatingButton onPress={() => {}} />);
      expect(toJSON()).toBeTruthy();
    });
  });

  describe('OnPress handler', () => {
    it('should call onPress when button is pressed', async () => {
      const onPressHandler = jest.fn();
      const { root } = await render(<FloatingButton onPress={onPressHandler} />);
      await fireEvent.press(root!);
      expect(onPressHandler).toHaveBeenCalledTimes(1);
    });
  });
});
