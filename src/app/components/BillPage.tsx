import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, Printer, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const BillPage: React.FC = () => {
  const { cart, user, billNumber, setCurrentPage } = useApp();
  const billRef = useRef<HTMLDivElement>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const currentTime = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleDownloadPDF = async () => {
    if (billRef.current) {
      const canvas = await html2canvas(billRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Riky_Pharma_Bill_${billNumber}.pdf`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6 print:hidden">
          <Button
            onClick={() => setCurrentPage('cart')}
            variant="ghost"
            className="text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Cart
          </Button>

          <div className="flex gap-2">
            <Button
              onClick={handlePrint}
              variant="outline"
              className="border-gray-300"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button
              onClick={handleDownloadPDF}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          ref={billRef}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
        >
          <div className="border-b-2 border-gray-200 pb-6 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                  Riky Pharma
                </h1>
                <p className="text-sm text-gray-600">Tamil Sangam Road, Maninagaram</p>
                <p className="text-sm text-gray-600">Madurai, Tamil Nadu - 625001</p>
                <p className="text-sm text-gray-600">Phone: 978955188</p>
                <p className="text-sm text-gray-600">Email: rikyfamily1@gmail.com</p>
              </div>

              <div className="text-right">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-lg mb-2">
                  <p className="text-sm">Invoice</p>
                </div>
                <p className="text-sm text-gray-600">Bill No: {billNumber}</p>
                <p className="text-sm text-gray-600">{currentDate}</p>
                <p className="text-sm text-gray-600">{currentTime}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4">
              <h3 className="text-sm text-gray-600 mb-1">Customer Details</h3>
              <p className="text-lg text-gray-800">{user?.name}</p>
              <p className="text-sm text-gray-600">Mobile: {user?.mobile}</p>
            </div>
          </div>

          <div className="mb-6">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 text-sm text-gray-600">#</th>
                  <th className="text-left py-3 text-sm text-gray-600">Product</th>
                  <th className="text-right py-3 text-sm text-gray-600">Price</th>
                  <th className="text-center py-3 text-sm text-gray-600">Qty</th>
                  <th className="text-right py-3 text-sm text-gray-600">Total</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-3 text-gray-600">{index + 1}</td>
                    <td className="py-3">
                      <p className="text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.composition}</p>
                    </td>
                    <td className="py-3 text-right text-gray-800">₹{item.mrp.toFixed(2)}</td>
                    <td className="py-3 text-center text-gray-800">{item.quantity}</td>
                    <td className="py-3 text-right text-gray-800">
                      ₹{(item.mrp * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t-2 border-gray-200 pt-6">
            <div className="flex justify-end">
              <div className="w-64 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items:</span>
                  <span>{totalItems}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="border-t-2 border-gray-300 pt-3">
                  <div className="flex justify-between text-xl text-gray-800">
                    <span>Grand Total:</span>
                    <span className="text-blue-600">₹{subtotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              Thank you for your business!
            </p>
            <p className="text-center text-xs text-gray-400 mt-1">
              Owner: B. Indumathi Ramkumar
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 print:hidden"
        >
          <Button
            onClick={() => setCurrentPage('payment')}
            className="w-full h-14 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <CreditCard className="w-6 h-6 mr-2" />
            Proceed to Payment
          </Button>
        </motion.div>
      </div>
    </div>
  );
};
