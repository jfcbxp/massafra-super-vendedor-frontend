import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Button } from '../../components/buttons/button';

describe('Button Component', () => {
  describe('Title rendering', () => {
    it('should render the correct title text', async () => {
      const { getByText } = await render(<Button title="Click me" onPress={() => {}} />);
      expect(getByText('Click me')).toBeTruthy();
    });
  });

  describe('Disabled state', () => {
    it('should be disabled when disabled prop is true', async () => {
      const { getByText } = await render(<Button title="Disabled" disabled onPress={() => {}} />);
      const button = getByText('Disabled').parent!;
      expect(button.props.disabled).toBe(true);
    });

    it('should not be disabled when disabled prop is false', async () => {
      const { getByText } = await render(<Button title="Enabled" disabled={false} onPress={() => {}} />);
      const button = getByText('Enabled').parent!;
      expect(button.props.disabled).toBe(false);
    });

    it('should not be disabled when disabled prop is omitted', async () => {
      const { getByText } = await render(<Button title="Enabled" onPress={() => {}} />);
      const button = getByText('Enabled').parent!;
      expect(button.props.disabled).toBeUndefined();
    });
  });

  describe('OnPress handler', () => {
    it('should call onPress when button is pressed', async () => {
      const onPressHandler = jest.fn();
      const { getByText } = await render(<Button title="Click me" onPress={onPressHandler} />);
      await fireEvent.press(getByText('Click me'));
      expect(onPressHandler).toHaveBeenCalledTimes(1);
    });
  });

  describe('Render', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(<Button title="Styled" onPress={() => {}} />);
      expect(toJSON()).toBeTruthy();
    });
  });
});
