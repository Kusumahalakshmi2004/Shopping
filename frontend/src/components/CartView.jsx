import { useEffect, useState } from 'react';
import api from '../api';

export default function CartView({ onCheckout, onBack }) {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/carts').then(({ data }) => {
      setCart(data || { items: [] });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const items = cart?.items || [];
  const total = items.reduce((sum, i) => sum + (i?.price ?? 0), 0);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center text-slate-500">
        Loading cart...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-800">Your Cart</h2>
        <button
          onClick={onBack}
          className="text-indigo-600 hover:underline text-sm"
        >
          Back to items
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-slate-500 text-center py-8">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item._id}
                className="flex justify-between items-center bg-white rounded-lg border border-slate-200 p-4"
              >
                <div>
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-sm text-indigo-600">${item.price?.toFixed(2)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
            <p className="font-semibold text-slate-800">Total: ${total.toFixed(2)}</p>
            <button
              onClick={onCheckout}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
