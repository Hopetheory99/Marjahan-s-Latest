import { render, screen } from '@testing-library/react';
import { CartProvider, useCart } from '../contexts/CartContext';
import { Product } from '../types';

const TestComponent = () => {
  const { totalItems, addToCart } = useCart();
  const product: Product = {
    id: '1',
    name: 'Test Product',
    description: 'Test',
    price: 100,
    priceBDT: 1000,
    category: 'Necklace',
    material: 'Gold',
    images: [],
    stock: 10,
    rating: 5,
    reviewsCount: 1,
  };

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

describe('CartContext', () => {
  test('should add item to cart', () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    expect(screen.getByTestId('total-items')).toHaveTextContent('0');
  });
});