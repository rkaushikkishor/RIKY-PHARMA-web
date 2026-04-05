import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { ProductsPage } from './components/ProductsPage';
import { CartPage } from './components/CartPage';
import { BillPage } from './components/BillPage';
import { PaymentPage } from './components/PaymentPage';
import { SuccessPage } from './components/SuccessPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { currentPage } = useApp();

  return (
    <div className="size-full">
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'cart' && <CartPage />}
      {currentPage === 'bill' && <BillPage />}
      {currentPage === 'payment' && <PaymentPage />}
      {currentPage === 'success' && <SuccessPage />}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}