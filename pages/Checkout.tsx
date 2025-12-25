import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  ShieldCheck,
  CreditCard,
  Truck,
  MapPin,
  Smartphone,
  Info,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    totalPrice,
    totalPriceBDT,
    vatAmount,
    vatAmountBDT,
    clearCart,
    currency,
    formatPrice,
  } = useCart();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mfs'>('mfs');

  const shipping = totalPrice > 200 ? 0 : 15;
  const shippingBDT = totalPriceBDT > 25000 ? 0 : 150;

  const total = totalPrice + vatAmount + shipping;
  const totalBDT = totalPriceBDT + vatAmountBDT + shippingBDT;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else {
      // Save order to history
      const newOrder = {
        id: `MJH-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        totalUSD: total,
        totalBDT: totalBDT,
        totalDisplay: formatPrice(total, totalBDT),
        itemCount: cart.length,
        status: 'Delivered',
      };

      const existingOrders = JSON.parse(
        localStorage.getItem('marjahan_orders') || '[]'
      );
      localStorage.setItem(
        'marjahan_orders',
        JSON.stringify([newOrder, ...existingOrders])
      );

      setTimeout(() => {
        clearCart();
        navigate('/order-success');
      }, 1500);
    }
  };

  const steps = [
    { id: 1, label: 'Details', icon: <MapPin size={18} /> },
    { id: 2, label: 'Delivery', icon: <Truck size={18} /> },
    { id: 3, label: 'Payment', icon: <CreditCard size={18} /> },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Progress */}
      <div className="flex justify-between mb-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
        {steps.map((s) => (
          <div key={s.id} className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ scale: step >= s.id ? 1.1 : 1 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors shadow-lg ${
                step >= s.id
                  ? 'bg-gold text-white'
                  : 'bg-white border-2 border-gray-100 text-gray-300'
              }`}
            >
              {step > s.id ? <CheckCircle size={24} /> : s.icon}
            </motion.div>
            <span
              className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-3 ${
                step >= s.id ? 'text-gold' : 'text-gray-300'
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form
            onSubmit={handleNext}
            className="space-y-8 bg-white p-10 rounded-3xl border border-gray-100 shadow-xl"
          >
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key="step1"
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif font-bold text-emerald-900">
                    Delivery Details
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="First Name"
                      className="p-4 border border-gray-100 bg-gray-50 rounded-xl focus:ring-1 focus:ring-gold outline-none"
                    />
                    <input
                      required
                      placeholder="Last Name"
                      className="p-4 border border-gray-100 bg-gray-50 rounded-xl focus:ring-1 focus:ring-gold outline-none"
                    />
                  </div>
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl focus:ring-1 focus:ring-gold outline-none"
                  />
                  <input
                    required
                    placeholder="Phone (e.g., 017...)"
                    className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl focus:ring-1 focus:ring-gold outline-none"
                  />
                  <input
                    required
                    placeholder="Street Address"
                    className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl focus:ring-1 focus:ring-gold outline-none"
                  />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key="step2"
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif font-bold text-emerald-900">
                    Shipping Mode
                  </h2>
                  <div className="space-y-4">
                    <label className="flex items-center p-5 border-2 border-gold bg-gold/5 rounded-2xl cursor-pointer">
                      <input
                        type="radio"
                        name="shipping"
                        defaultChecked
                        className="text-gold"
                      />
                      <div className="ml-5 flex-1">
                        <div className="flex justify-between font-bold text-emerald-900">
                          <span>Dhaka Express</span>
                          <span>FREE</span>
                        </div>
                        <p className="text-xs text-gray-400 italic">
                          24h Express Delivery
                        </p>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key="step3"
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-serif font-bold text-emerald-900">
                    Payment Selection
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('mfs')}
                      className={`p-4 rounded-2xl border-2 transition-all ${paymentMethod === 'mfs' ? 'border-gold bg-gold/5' : 'border-gray-100'}`}
                    >
                      <Smartphone
                        className={
                          paymentMethod === 'mfs'
                            ? 'text-gold'
                            : 'text-gray-400'
                        }
                      />
                      <span className="block text-[10px] font-bold mt-2 uppercase tracking-widest">
                        Mobile Bank
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-2xl border-2 transition-all ${paymentMethod === 'card' ? 'border-gold bg-gold/5' : 'border-gray-100'}`}
                    >
                      <CreditCard
                        className={
                          paymentMethod === 'card'
                            ? 'text-gold'
                            : 'text-gray-400'
                        }
                      />
                      <span className="block text-[10px] font-bold mt-2 uppercase tracking-widest">
                        Card Pay
                      </span>
                    </button>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center space-x-2 text-emerald-900/60 mb-4">
                      <ShieldCheck size={16} className="text-green-500" />
                      <span className="text-[10px] font-bold uppercase">
                        Secured SSL Connection
                      </span>
                    </div>
                    {paymentMethod === 'mfs' ? (
                      <input
                        required
                        placeholder="01XXXXXXXXX"
                        className="w-full p-4 border rounded-xl outline-none"
                      />
                    ) : (
                      <div className="space-y-4">
                        <input
                          required
                          placeholder="Card Number"
                          className="w-full p-4 border rounded-xl outline-none"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            placeholder="MM/YY"
                            className="p-4 border rounded-xl outline-none"
                          />
                          <input
                            placeholder="CVC"
                            className="p-4 border rounded-xl outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full py-5 bg-emerald-900 text-white font-bold rounded-2xl hover:bg-black transition-all uppercase tracking-widest text-sm"
            >
              {step === 3 ? 'Finalize Order' : 'Continue'}
            </button>
          </form>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg space-y-6">
            <h3 className="font-serif font-bold text-xl text-emerald-900">
              Order Summary
            </h3>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center text-sm"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center font-bold text-[10px]">
                      {item.quantity}
                    </span>
                    <span className="text-emerald-950 font-medium truncate w-32">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-bold">
                    {formatPrice(
                      item.price * item.quantity,
                      item.priceBDT * item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t space-y-3">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice, totalPriceBDT)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <span>VAT (5%)</span>
                  <span title="Standard jewelry VAT in Bangladesh">
                    <Info size={12} className="cursor-help" />
                  </span>
                </div>
                <span>{formatPrice(vatAmount, vatAmountBDT)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-emerald-900/10">
                <span className="text-xl font-serif font-bold text-emerald-900">
                  Total
                </span>
                <span className="text-xl font-bold text-emerald-900">
                  {formatPrice(total, totalBDT)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
