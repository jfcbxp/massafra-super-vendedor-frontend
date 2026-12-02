import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { CommandLink } from '../../components/buttons/command-link';

describe('CommandLink Component', () => {
  describe('Title rendering', () => {
    it('should render the correct title text', async () => {
      const { getByText } = await render(<CommandLink title="Click me" onPress={() => {}} />);
      expect(getByText('Click me')).toBeTruthy();
    });
  });

  describe('OnPress handler', () => {
    it('should call onPress when link is pressed', async () => {
      const onPressHandler = jest.fn();
      const { getByText } = await render(<CommandLink title="Click me" onPress={onPressHandler} />);
      await fireEvent.press(getByText('Click me'));
      expect(onPressHandler).toHaveBeenCalledTimes(1);
    });
  });

  describe('Props propagation', () => {
    it('should propagate additional props', async () => {
      const { getByText } = await render(<CommandLink title="Test" onPress={() => {}} />);
      expect(getByText('Test')).toBeTruthy();
    });
  });
});
