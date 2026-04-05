import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingBag, Info, MapPin, Phone, Mail, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';

export const HomePage: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-right mb-8"
        >
          <div className="inline-block bg-white/80 backdrop-blur-lg rounded-2xl px-6 py-3 shadow-lg border border-white/20">
            <p className="text-sm text-gray-600">{formatDate(currentTime)}</p>
            <p className="text-xl text-blue-600">{formatTime(currentTime)}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-white text-5xl">RP</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"
          >
            Riky Pharma
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 mb-2"
          >
            Welcome, {user?.name}!
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 mb-8"
          >
            Your Trusted Pharmaceutical Partner
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            {[1, 2, 3, 4, 5].map((star, index) => (
              <motion.div
                key={star}
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="space-y-4"
          >
            <Button
              onClick={() => setCurrentPage('products')}
              className="w-full max-w-md h-14 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <ShoppingBag className="w-6 h-6 mr-2" />
              View Products
            </Button>

            <Button
              onClick={() => setShowInfo(true)}
              variant="outline"
              className="w-full max-w-md h-14 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg transition-all duration-300"
            >
              <Info className="w-6 h-6 mr-2" />
              About Us
            </Button>
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {showInfo && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                onClick={() => setShowInfo(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-white rounded-3xl shadow-2xl z-50 p-8 overflow-y-auto max-h-[90vh]"
              >
                <button
                  onClick={() => setShowInfo(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <h2 className="text-3xl mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  About Riky Pharma
                </h2>

                <div className="space-y-6">
                  <p className="text-gray-700 leading-relaxed">
                    Riky Pharma is a pharmaceutical wholesaler and distributor located on Tamil Sangam Road, Maninagaram, Madurai, Tamil Nadu (PIN: 625001).
                  </p>

                  <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6">
                    <h3 className="text-xl mb-3 text-gray-800">Our Products</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        Tablets & Capsules
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                        Gels & Topical Medications
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        Herbal Products
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                        Baby Diapers
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        Syrups & Liquid Medications
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl text-gray-800">Contact Information</h3>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-700">Tamil Sangam Road</p>
                        <p className="text-gray-700">Maninagaram, Madurai</p>
                        <p className="text-gray-700">Tamil Nadu - 625001</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-green-600" />
                      <a href="tel:978955188" className="text-gray-700 hover:text-blue-600 transition-colors">
                        978955188
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <a href="mailto:rikyfamily1@gmail.com" className="text-gray-700 hover:text-blue-600 transition-colors">
                        rikyfamily1@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-6 text-white">
                    <p className="text-center text-lg">
                      Owner: B. Indumathi Ramkumar
                    </p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
