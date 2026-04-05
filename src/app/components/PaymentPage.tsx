import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CreditCard, Banknote, Smartphone, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import { QRCodeSVG } from 'qrcode.react';

export const PaymentPage: React.FC = () => {
  const { cart, user, billNumber, setCurrentPage } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cash' | 'card'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);

  const upiId = 'crramkumar1976-2@okicici';
  const upiString = `upi://pay?pa=${upiId}&pn=Riky Pharma&am=${total.toFixed(2)}&cu=INR&tn=Bill ${billNumber}`;

  const handlePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setCurrentPage('success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={() => setCurrentPage('bill')}
            variant="ghost"
            className="text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Bill
          </Button>

          <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Payment
          </h1>

          <div className="w-20" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="text-xl text-gray-800 mb-4">Select Payment Method</h2>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPaymentMethod('upi')}
              className={`w-full p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                paymentMethod === 'upi'
                  ? 'border-blue-600 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    paymentMethod === 'upi'
                      ? 'bg-gradient-to-r from-blue-600 to-green-600'
                      : 'bg-gray-100'
                  }`}
                >
                  <Smartphone
                    className={`w-6 h-6 ${paymentMethod === 'upi' ? 'text-white' : 'text-gray-600'}`}
                  />
                </div>
                <div>
                  <h3 className="text-lg text-gray-800">UPI Payment</h3>
                  <p className="text-sm text-gray-500">Pay using UPI apps</p>
                </div>
                {paymentMethod === 'upi' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto"
                  >
                    <Check className="w-6 h-6 text-blue-600" />
                  </motion.div>
                )}
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPaymentMethod('card')}
              className={`w-full p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                paymentMethod === 'card'
                  ? 'border-blue-600 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    paymentMethod === 'card'
                      ? 'bg-gradient-to-r from-blue-600 to-green-600'
                      : 'bg-gray-100'
                  }`}
                >
                  <CreditCard
                    className={`w-6 h-6 ${paymentMethod === 'card' ? 'text-white' : 'text-gray-600'}`}
                  />
                </div>
                <div>
                  <h3 className="text-lg text-gray-800">Card Payment</h3>
                  <p className="text-sm text-gray-500">Debit or Credit Card</p>
                </div>
                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto"
                  >
                    <Check className="w-6 h-6 text-blue-600" />
                  </motion.div>
                )}
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPaymentMethod('cash')}
              className={`w-full p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                paymentMethod === 'cash'
                  ? 'border-blue-600 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    paymentMethod === 'cash'
                      ? 'bg-gradient-to-r from-blue-600 to-green-600'
                      : 'bg-gray-100'
                  }`}
                >
                  <Banknote
                    className={`w-6 h-6 ${paymentMethod === 'cash' ? 'text-white' : 'text-gray-600'}`}
                  />
                </div>
                <div>
                  <h3 className="text-lg text-gray-800">Cash Payment</h3>
                  <p className="text-sm text-gray-500">Pay with cash</p>
                </div>
                {paymentMethod === 'cash' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto"
                  >
                    <Check className="w-6 h-6 text-blue-600" />
                  </motion.div>
                )}
              </div>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl text-gray-800 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Bill Number</span>
                  <span className="text-blue-600">{billNumber}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Customer</span>
                  <span>{user?.name}</span>
                </div>

                <div className="border-t-2 border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-2xl text-gray-800">
                    <span>Total Amount</span>
                    <span className="text-blue-600">₹{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {paymentMethod === 'upi' && (
                <motion.div
                  key="upi"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-xl p-6"
                >
                  <h3 className="text-lg text-gray-800 mb-4 text-center">Scan QR Code to Pay</h3>

                  <div className="flex justify-center mb-4">
                    <div className="bg-white p-4 rounded-2xl shadow-lg border-4 border-blue-600">
                      <QRCodeSVG value={upiString} size={200} level="H" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-4 text-center">
                    <p className="text-sm text-gray-600 mb-1">UPI ID</p>
                    <p className="text-lg text-gray-800">{upiId}</p>
                  </div>
                </motion.div>
              )}

              {paymentMethod === 'card' && (
                <motion.div
                  key="card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-xl p-6 text-center"
                >
                  <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Card payment will be processed at the counter</p>
                </motion.div>
              )}

              {paymentMethod === 'cash' && (
                <motion.div
                  key="cash"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-xl p-6 text-center"
                >
                  <Banknote className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Please pay cash at the counter</p>
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50"
            >
              {isProcessing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>Confirm Payment</>
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
