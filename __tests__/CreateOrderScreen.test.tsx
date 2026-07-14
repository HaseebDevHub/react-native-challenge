import React from 'react';
import {act, fireEvent, render} from '@testing-library/react-native';
import {CreateOrderScreen} from '../src/screens/CreateOrderScreen';

describe('CreateOrderScreen', () => {
  it('submits trimmed form values and reports success', async () => {
    const createOrder = jest.fn().mockResolvedValue({
      id: 'order-1',
      customerName: 'Aisha',
      item: 'Pizza',
    });
    const onSuccess = jest.fn();
    const screen = render(
      <CreateOrderScreen createOrder={createOrder} onSuccess={onSuccess} />,
    );

    fireEvent.changeText(screen.getByLabelText('Customer name'), ' Aisha ');
    fireEvent.changeText(screen.getByLabelText('Item'), ' Pizza ');
    fireEvent.press(screen.getByRole('button'));

    await act(async () => {
      await Promise.resolve();
    });

    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(createOrder).toHaveBeenCalledWith({
      customerName: 'Aisha',
      item: 'Pizza',
    });
  });
});
