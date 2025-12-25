import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, Gift } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-8 bg-gray-50 rounded-full">
            <ShoppingBag size={64} className="text-gray-300" />
          </div>
        </div>
        <h2 className="text-4xl font-serif font-bold text-deepblue">
          Your bag is empty
        </h2>
        <p className="text-gray-500 max-w-sm mx-auto">
          Looks like you haven't added any handcrafted treasures to your cart
          yet.
        </p>
        <Link
          to="/shop"
          className="inline-block px-8 py-4 bg-gold text-white font-bold rounded-lg hover:bg-gold-600 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-deepblue mb-12">
        Shopping Bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-deepblue hover:text-gold transition-colors">
                      <Link to={`/product/${item.id}`}>{item.name}</Link>
                    </h3>
                    <p className="text-xs text-gold font-bold uppercase tracking-widest mt-1">
                      {item.category}
                    </p>
                    <p className="text-sm text-gray-500 mt-2 line-clamp-1">
                      {item.material}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-50 font-medium"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 border-x border-gray-200 text-sm font-bold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-50 font-medium"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-deepblue">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <p className="text-xs text-gray-400 font-medium">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sticky top-24 space-y-6">
            <h2 className="text-2xl font-serif font-bold text-deepblue">
              Order Summary
            </h2>

            <div className="space-y-4 pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">
                  {totalPrice > 200 ? 'FREE' : '$15.00'}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 pb-4 border-b border-gray-100">
                <span>Estimated Tax</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-deepblue pt-2">
                <span>Total</span>
                <span>
                  ${(totalPrice + (totalPrice > 200 ? 0 : 15)).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="bg-gold/5 p-4 rounded-xl flex items-start space-x-3">
              <Gift size={20} className="text-gold flex-shrink-0" />
              <p className="text-xs text-gold-800 leading-relaxed">
                Add a gift message and luxury packaging at checkout.
              </p>
            </div>

            <Link
              to="/checkout"
              className="w-full py-4 bg-deepblue hover:bg-black text-white font-bold rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-deepblue/20"
            >
              <span>Checkout Now</span>
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/shop"
              className="block text-center text-sm text-gray-400 hover:text-gold transition-colors font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
