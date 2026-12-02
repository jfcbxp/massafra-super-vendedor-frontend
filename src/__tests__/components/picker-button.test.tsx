import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { PickerButton } from '../../components/buttons/picker';

describe('PickerButton Component', () => {
  describe('Default props', () => {
    it('should render without crashing', async () => {
      const { toJSON } = await render(
        <PickerButton
          items={[]}
          value={undefined}
          setValue={jest.fn()}
          open={false}
          setOpen={jest.fn()}
          placeholder="Select"
        />,
      );
      expect(toJSON()).toBeTruthy();
    });

    it('should use label as button title when provided', async () => {
      const { getByText } = await render(
        <PickerButton
          items={[]}
          value={undefined}
          setValue={jest.fn()}
          open={false}
          setOpen={jest.fn()}
          placeholder="Select"
          label="Escolher"
        />,
      );
      expect(getByText('Escolher')).toBeTruthy();
    });

    it('should call setOpen when button is pressed', async () => {
      const setOpen = jest.fn();
      const { getByText } = await render(
        <PickerButton
          items={[]}
          value={undefined}
          setValue={jest.fn()}
          open={false}
          setOpen={setOpen}
          placeholder="Select"
          label="Abrir"
        />,
      );
      await fireEvent.press(getByText('Abrir'));
      expect(setOpen).toHaveBeenCalledWith(true);
    });
  });
});
