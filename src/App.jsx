import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/cart/CartSidebar';
import HomePage from './pages/HomePage';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Interceptar clicks en el carrito
  const handleCartClick = (e) => {
    if (e.target.closest('a[href="#cart"]')) {
      e.preventDefault();
      setIsCartOpen(true);
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col" onClick={handleCartClick}>
        <Navbar />
        <main className="flex-grow">
          <HomePage />
        </main>
        <Footer />
        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
}

export default App;
