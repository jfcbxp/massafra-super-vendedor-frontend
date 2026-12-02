import React from 'react';
import { render } from '@testing-library/react-native';
import { EmailInput } from '../../components/inputs/email';

describe('EmailInput Component', () => {
  describe('Default props', () => {
    it('should render with default email placeholder', async () => {
      const { getByPlaceholderText } = await render(<EmailInput />);
      expect(getByPlaceholderText('E-mail')).toBeTruthy();
    });

    it('should have keyboardType set to email-address', async () => {
      const { getByPlaceholderText } = await render(<EmailInput />);
      const input = getByPlaceholderText('E-mail');
      expect(input.props.keyboardType).toBe('email-address');
    });

    it('should have autoCapitalize set to none', async () => {
      const { getByPlaceholderText } = await render(<EmailInput />);
      const input = getByPlaceholderText('E-mail');
      expect(input.props.autoCapitalize).toBe('none');
    });

    it('should have textContentType set to emailAddress', async () => {
      const { getByPlaceholderText } = await render(<EmailInput />);
      const input = getByPlaceholderText('E-mail');
      expect(input.props.textContentType).toBe('emailAddress');
    });
  });

  describe('Value and onChange', () => {
    it('should accept a value prop', async () => {
      const { getByPlaceholderText } = await render(<EmailInput value="test@example.com" />);
      const input = getByPlaceholderText('E-mail');
      expect(input.props.value).toBe('test@example.com');
    });

    it('should call onChangeText when text changes', async () => {
      const onChangeHandler = jest.fn();
      const { getByPlaceholderText } = await render(<EmailInput onChangeText={onChangeHandler} />);
      const input = getByPlaceholderText('E-mail');
      input.props.onChangeText?.('user@test.com');
      expect(onChangeHandler).toHaveBeenCalledWith('user@test.com');
    });
  });
});
