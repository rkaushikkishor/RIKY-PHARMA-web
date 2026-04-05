import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const CartPage: React.FC = () => {
  const { cart, addToCart, removeFromCart, updateQuantity, setCurrentPage, generateBillNumber } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProceedToCheckout = () => {
    generateBillNumber();
    setCurrentPage('bill');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="sticky top-0 bg-white/80 backdrop-blur-lg shadow-md z-30 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => setCurrentPage('products')}
              variant="ghost"
              className="text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Continue Shopping
            </Button>

            <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Shopping Cart
            </h1>

            <div className="w-32" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-16 h-16 text-gray-400" />
            </div>
            <p className="text-2xl text-gray-600 mb-4">Your cart is empty</p>
            <p className="text-gray-400 mb-6">Add some products to get started</p>
            <Button
              onClick={() => setCurrentPage('products')}
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white"
            >
              Browse Products
            </Button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg text-gray-800">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.composition}</p>
                          <p className="text-xs text-gray-400 mt-1">{item.category}</p>
                        </div>
                        <Button
                          onClick={() => updateQuantity(item.id, 0)}
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <Button
                            onClick={() => removeFromCart(item.id)}
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 border-gray-300"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>

                          <span className="text-lg text-gray-800 w-12 text-center">
                            {item.quantity}
                          </span>

                          <Button
                            onClick={() => addToCart(item)}
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 border-gray-300"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            ₹{item.mrp.toFixed(2)} × {item.quantity}
                          </p>
                          <p className="text-xl text-blue-600">
                            ₹{(item.mrp * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
              >
                <h2 className="text-2xl mb-6 text-gray-800">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Total Items</span>
                    <span>{totalItems}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-gray-600 mb-2">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border-t-2 border-gray-300 pt-4">
                    <div className="flex justify-between text-xl text-gray-800">
                      <span>Total</span>
                      <span className="text-blue-600">₹{subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleProceedToCheckout}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
