import { useState, useEffect, useCallback } from 'react';
import api from './api';
import Login from './components/Login';
import Navbar from './components/Navbar';
import ItemList from './components/ItemList';
import CartView from './components/CartView';
import OrderHistory from './components/OrderHistory';

const VIEWS = { shop: 'shop', cart: 'cart', orders: 'orders' };

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const [view, setView] = useState(VIEWS.shop);
  const [cartCount, setCartCount] = useState(0);
  const [notification, setNotification] = useState(null);

  const refreshCartCount = useCallback(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setCartCount(0);
      return;
    }
    api.get('/carts').then(({ data }) => {
      const items = data?.items || [];
      setCartCount(Array.isArray(items) ? items.length : 0);
    }).catch(() => setCartCount(0));
  }, []);

  useEffect(() => {
    if (loggedIn) refreshCartCount();
  }, [loggedIn, refreshCartCount]);

  const handleLogout = async () => {
    try {
      await api.post('/users/logout');
    } catch (_) {}
    localStorage.removeItem('token');
    setLoggedIn(false);
    setView(VIEWS.shop);
    setCartCount(0);
  };

  const handleAddToCart = async (itemId) => {
    try {
      await api.post('/carts', { itemId });
      refreshCartCount();
    } catch (err) {
      window.alert(err.response?.data?.error || 'Failed to add to cart');
    }
  };

  const handleCheckout = async () => {
    try {
      await api.post('/orders');
      refreshCartCount();
      setView(VIEWS.shop);
      setNotification('Order placed successfully!');
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      window.alert(err.response?.data || 'Failed to place order');
    }
  };

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        onCart={() => setView(VIEWS.cart)}
        onOrders={() => setView(VIEWS.orders)}
        onLogout={handleLogout}
        cartCount={cartCount}
      />
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-20">
          {notification}
        </div>
      )}
      {view === VIEWS.shop && (
        <ItemList onAddToCart={handleAddToCart} />
      )}
      {view === VIEWS.cart && (
        <CartView onCheckout={handleCheckout} onBack={() => setView(VIEWS.shop)} />
      )}
      {view === VIEWS.orders && (
        <OrderHistory onBack={() => setView(VIEWS.shop)} />
      )}
    </div>
  );
}
