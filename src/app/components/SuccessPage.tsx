import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Home, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import confetti from 'canvas-confetti';

export const SuccessPage: React.FC = () => {
  const { cart, user, billNumber, clearCart, setCurrentPage } = useApp();

  const total = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleNewOrder = () => {
    clearCart();
    setCurrentPage('products');
  };

  const handleGoHome = () => {
    clearCart();
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl">
                <CheckCircle2 className="w-20 h-20 text-white" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 1] }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute inset-0 bg-green-400 rounded-full opacity-20"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl mb-4 text-green-600"
          >
            Payment Successful!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 mb-8"
          >
            Thank you for your order, {user?.name}!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 mb-8"
          >
            <h2 className="text-lg text-gray-700 mb-4">Order Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Bill Number</span>
                <span className="text-blue-600">{billNumber}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="border-t-2 border-gray-200 pt-3">
                <div className="flex justify-between text-xl text-gray-800">
                  <span>Total Paid</span>
                  <span className="text-green-600">₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <Button
              onClick={handleNewOrder}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <ShoppingBag className="w-6 h-6 mr-2" />
              Place Another Order
            </Button>

            <Button
              onClick={handleGoHome}
              variant="outline"
              className="w-full h-14 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg transition-all duration-300"
            >
              <Home className="w-6 h-6 mr-2" />
              Go to Home
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 pt-6 border-t border-gray-200"
          >
            <p className="text-gray-600 mb-2">
              Your order has been confirmed and will be processed shortly.
            </p>
            <p className="text-sm text-gray-500">
              For any queries, contact us at 978955188
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6"
          >
            <p className="text-sm text-gray-400">
              Riky Pharma - Your Trusted Pharmaceutical Partner
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
