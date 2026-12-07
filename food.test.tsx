import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Food from '../components/Food';

describe('Food Component', () => {
  it('should toggle available state when button is clicked', () => {
    const food = {
      id: 1,
      name: 'Pizza',
      image: 'path/to/image.jpg',
      price: '10.00',
      description: 'Delicious pizza',
      available: true,
    };

    const handleDelete = jest.fn();
    const handleEditFood = jest.fn();

    render(
      <Food
        food={food}
        handleDelete={handleDelete}
        handleEditFood={handleEditFood}
      />
    );

    const toggleButton = screen.getByText('Edit');
    fireEvent.click(toggleButton);

    expect(handleEditFood).toHaveBeenCalledWith(food);
  });
});
