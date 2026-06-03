import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartContext, CartProvider } from './context/CartContext';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function AppContent() {
  const { toast, showToast, clearToast } = useContext(CartContext);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="p-5 bg-white shadow-md flex justify-between items-center">
          <h1 className="text-2xl font-black text-orange-600">FoodieApp</h1>
          <div className="space-x-4 font-bold">
            <Link to="/">Menu</Link>
            <Link to="/cart" className="bg-orange-500 text-white px-4 py-2 rounded-lg">Cart</Link>
          </div>
        </nav>

        {showToast && (
          <div className="fixed right-5 top-24 z-50 rounded-2xl bg-emerald-600 px-5 py-3 text-white shadow-xl">
            <div className="flex items-center gap-4">
              <span>{toast}</span>
              <button onClick={clearToast} className="font-bold">✕</button>
            </div>
          </div>
        )}

        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;