import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { Product, CartItem, Currency } from '../types';

interface CartContextType {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  totalPriceBDT: number;
  vatAmount: number;
  vatAmountBDT: number;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  formatPrice: (usd: number, bdt: number) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Jewelry VAT in Bangladesh is typically 5% for gold and diamonds
const JEWELRY_VAT_RATE = 0.05;

/**
 * Provides cart and wishlist state management for the application.
 * Handles adding/removing items, quantity updates, currency switching, and price calculations.
 * Persists data to localStorage.
 * @param children - The child components to render within the provider.
 */
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('marjahan_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('marjahan_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    return (localStorage.getItem('marjahan_currency') as Currency) || 'BDT';
  });

  // Sync state to storage
  useEffect(() => {
    localStorage.setItem('marjahan_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('marjahan_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('marjahan_currency', currency);
  }, [currency]);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + quantity,
        };
        return newCart;
      }
      return [...prev, { ...product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    },
    [removeFromCart]
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const formatPrice = useCallback(
    (usd: number, bdt: number) => {
      if (currency === 'BDT') {
        return `৳${Math.round(bdt).toLocaleString('en-IN')}`;
      }
      return `$${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    },
    [currency]
  );

  // Fix: useMemo correctly imported from React
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const totalPriceBDT = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceBDT * item.quantity, 0),
    [cart]
  );

  const vatAmount = useMemo(() => totalPrice * JEWELRY_VAT_RATE, [totalPrice]);
  const vatAmountBDT = useMemo(
    () => totalPriceBDT * JEWELRY_VAT_RATE,
    [totalPriceBDT]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        isInWishlist,
        clearCart,
        totalItems,
        totalPrice,
        totalPriceBDT,
        vatAmount,
        vatAmountBDT,
        currency,
        setCurrency,
        formatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/**
 * Hook to access the cart context.
 * Must be used within a CartProvider.
 * @returns The cart context value.
 * @throws Error if used outside CartProvider.
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
