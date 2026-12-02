import React from 'react';
import { render } from '@testing-library/react-native';
import { PasswordInput } from '../../components/inputs/password';

describe('PasswordInput Component', () => {
  describe('Default props', () => {
    it('should render with default Senha placeholder', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput />);
      expect(getByPlaceholderText('Senha')).toBeTruthy();
    });

    it('should use custom placeholder when provided', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput placeholder="Password" />);
      expect(getByPlaceholderText('Password')).toBeTruthy();
    });

    it('should have secureTextEntry set to true', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput />);
      const input = getByPlaceholderText('Senha');
      expect(input.props.secureTextEntry).toBe(true);
    });

    it('should have autoCapitalize set to none', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput />);
      const input = getByPlaceholderText('Senha');
      expect(input.props.autoCapitalize).toBe('none');
    });

    it('should have textContentType set to password', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput />);
      const input = getByPlaceholderText('Senha');
      expect(input.props.textContentType).toBe('password');
    });
  });

  describe('Value and onChange', () => {
    it('should accept a value prop', async () => {
      const { getByPlaceholderText } = await render(<PasswordInput value="secret123" />);
      const input = getByPlaceholderText('Senha');
      expect(input.props.value).toBe('secret123');
    });

    it('should call onChangeText when text changes', async () => {
      const onChangeHandler = jest.fn();
      const { getByPlaceholderText } = await render(<PasswordInput onChangeText={onChangeHandler} />);
      const input = getByPlaceholderText('Senha');
      input.props.onChangeText?.('secret123');
      expect(onChangeHandler).toHaveBeenCalledWith('secret123');
    });
  });
});
